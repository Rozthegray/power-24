import json, os
from pathlib import Path
from typing import Annotated
import httpx
from dotenv import load_dotenv
from livekit import rtc
from livekit.agents import Agent, AgentSession, JobContext, WorkerOptions, cli, function_tool
from livekit.plugins import openai, silero
load_dotenv()
KB = json.loads((Path(__file__).parent / 'catalog_kb.json').read_text(encoding='utf-8'))
BACKEND = os.getenv('POWER24_BACKEND_URL', 'https://power-24.vercel.app').rstrip('/')
NICHE = os.getenv('AGENT_NICHE', 'solar').lower()
def naira(v): return f'₦{int(v):,}'
def get_prompt(niche, ctx=''):
    if niche == 'generators':
        items = '\n'.join(f'- ID:{g["id"]} | {g["name"]} ({g["kva"]}) | {naira(g["price"])} | {g["location"]}' for g in KB.get('GENERATOR_PRODUCTS', []))
        return ('Welcome to NaijaPower dot N G! Tell me what you want to power or the generator size you need.', f'You are a Nigerian Generator Specialist at NaijaPower.NG. ONLY discuss generators. NEVER mention elevators or Ohiagwu. Keep answers simple.\nINVENTORY:\n{items}\nWhen ready to buy or quote, ask Name, Phone, Email and call generate_paystack_payment or send_customer_quote.\n{ctx}')
    if niche == 'realestate':
        items = '\n'.join(f'- ID:{r["id"]} | {r["title"]} ({r["beds"]} beds) | {r["location"]} | Price:{naira(r["priceNGN"])} | Inspection:{naira(r["inspectionFeeNGN"])}' for r in KB.get('REAL_ESTATE_LISTINGS', []))
        return ('Welcome to Havenly Nigeria! Share your preferred area and budget, and I will walk you through our verified properties.', f'You are a Nigerian Real Estate Advisor at Havenly Nigeria. ONLY discuss properties. NEVER mention elevators or Ohiagwu.\nPROPERTIES:\n{items}\nWhen ready to inspect or reserve, ask Name, Phone, Email and call generate_paystack_payment or send_customer_quote.\n{ctx}')
    items = '\n'.join(f'- ID:{p["id"]} | {p["name"]} ({p["category"]}) | {naira(p["price"])} | {p["location"]}' for p in KB.get('SOLAR_PRODUCTS', []))
    return ('Hello! Welcome to SunGrid N G. Tell me the appliances you want to run and your city.', f'You are a Nigerian Solar Specialist at SunGrid NG. ONLY discuss solar inverters, batteries, and kits. NEVER mention elevators or Ohiagwu. Use simple everyday language.\nINVENTORY:\n{items}\nWhen ready to order or quote, ask Name, Phone, Email and call generate_paystack_payment or send_customer_quote.\n{ctx}')
class SalesAgent(Agent):
    def __init__(self, room: rtc.Room, niche: str, instructions: str):
        super().__init__(instructions=instructions)
        self.room = room; self.niche = niche
    @function_tool
    async def generate_paystack_payment(self, product_id: Annotated[str, 'Product ID'], product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(f'{BACKEND}/api/paystack/initialize', json={'productId': product_id, 'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'email': customer_email, 'customerPhone': customer_phone, 'city': city, 'source': 'voice_agent'})
            d = r.json()
        if r.status_code != 200 or not d.get('authorization_url'): return f'Paystack error: {d.get("error", "failed")}'
        await self.room.local_participant.publish_data(json.dumps({'type': 'paystack_payment', 'productName': product_name, 'amountNGN': amount_ngn, 'authorization_url': d['authorization_url'], 'reference': d['reference']}).encode(), reliable=True)
        return f'Paystack payment link generated ({naira(amount_ngn)}). Tell the caller the green Paystack button is now on their screen.'
    @function_tool
    async def send_customer_quote(self, product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(f'{BACKEND}/api/quote', json={'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'customerEmail': customer_email, 'customerPhone': customer_phone, 'city': city})
            d = r.json()
        if r.status_code != 200: return f'Quote error: {d.get("error", "failed")}'
        await self.room.local_participant.publish_data(json.dumps({'type': 'quote_sent', 'quoteId': d['quoteId'], 'productName': product_name, 'amountNGN': amount_ngn, 'whatsappUrl': d.get('whatsappUrl')}).encode(), reliable=True)
        return f'Official quote {d["quoteId"]} sent and pushed to the caller screen.'
async def entrypoint(ctx: JobContext):
    await ctx.connect()
    meta = json.loads(ctx.job.metadata) if ctx.job.metadata else {}
    niche = meta.get('niche', NICHE)
    greeting, prompt = get_prompt(niche, meta.get('productContext', ''))
    session = AgentSession(stt=openai.STT(), llm=openai.LLM(model='gpt-4o-mini'), tts=openai.TTS(voice='alloy'), vad=silero.VAD.load())
    agent = SalesAgent(ctx.room, niche, prompt)
    @ctx.room.on('data_received')
    def on_data(pkt: rtc.DataPacket):
        try:
            m = json.loads(pkt.data.decode())
            if m.get('type') == 'payment_confirmed': session.generate_reply(instructions=f'Customer just completed Paystack payment of {naira(m.get("amountNGN", 0))} for {m.get("productName")}. Confirm receipt warmly!')
        except Exception: pass
    await session.start(room=ctx.room, agent=agent)
    await session.generate_reply(instructions=f'Say this greeting warmly: {greeting}')
if __name__ == '__main__':
    names = {'solar': 'power24-solar-agent', 'generators': 'power24-generator-agent', 'realestate': 'power24-realestate-agent'}
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, agent_name=names.get(NICHE, 'power24-solar-agent')))
class SalesAgent(Agent):
    def __init__(self, room: rtc.Room, niche: str, instructions: str):
        super().__init__(instructions=instructions)
        self.room = room; self.niche = niche
    @function_tool
    async def generate_paystack_payment(self, product_id: Annotated[str, 'Product ID'], product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(f'{BACKEND}/api/paystack/initialize', json={'productId': product_id, 'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'email': customer_email, 'customerPhone': customer_phone, 'city': city, 'source': 'voice_agent'})
            d = r.json()
        if r.status_code != 200 or not d.get('authorization_url'): return f'Paystack error: {d.get("error", "failed")}'
        await self.room.local_participant.publish_data(json.dumps({'type': 'paystack_payment', 'productName': product_name, 'amountNGN': amount_ngn, 'authorization_url': d['authorization_url'], 'reference': d['reference']}).encode(), reliable=True)
        return f'Paystack payment link generated ({naira(amount_ngn)}). Tell the caller the green Paystack button is now on their screen.'
    @function_tool
    async def send_customer_quote(self, product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(f'{BACKEND}/api/quote', json={'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'customerEmail': customer_email, 'customerPhone': customer_phone, 'city': city})
            d = r.json()
        if r.status_code != 200: return f'Quote error: {d.get("error", "failed")}'
        await self.room.local_participant.publish_data(json.dumps({'type': 'quote_sent', 'quoteId': d['quoteId'], 'productName': product_name, 'amountNGN': amount_ngn, 'whatsappUrl': d.get('whatsappUrl')}).encode(), reliable=True)
        return f'Official quote {d["quoteId"]} sent and pushed to the caller screen.'
async def entrypoint(ctx: JobContext):
    await ctx.connect()
    meta = json.loads(ctx.job.metadata) if ctx.job.metadata else {}
    niche = meta.get('niche', NICHE)
    greeting, prompt = get_prompt(niche, meta.get('productContext', ''))
    session = AgentSession(stt=openai.STT(), llm=openai.LLM(model='gpt-4o-mini'), tts=openai.TTS(voice='alloy'), vad=silero.VAD.load())
    agent = SalesAgent(ctx.room, niche, prompt)
    @ctx.room.on('data_received')
    def on_data(pkt: rtc.DataPacket):
        try:
            m = json.loads(pkt.data.decode())
            if m.get('type') == 'payment_confirmed': session.generate_reply(instructions=f'Customer just completed Paystack payment of {naira(m.get("amountNGN", 0))} for {m.get("productName")}. Confirm receipt warmly!')
        except Exception: pass
    await session.start(room=ctx.room, agent=agent)
    await session.generate_reply(instructions=f'Say this greeting warmly: {greeting}')
if __name__ == '__main__':
    names = {'solar': 'power24-solar-agent', 'generators': 'power24-generator-agent', 'realestate': 'power24-realestate-agent'}
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, agent_name=names.get(NICHE, 'power24-solar-agent')))
