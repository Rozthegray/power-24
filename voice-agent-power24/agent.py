import asyncio, json, os
from pathlib import Path
from typing import Annotated
import httpx
from dotenv import load_dotenv
from livekit import rtc
from livekit.agents import Agent, AgentSession, JobContext, JobProcess, WorkerOptions, cli, function_tool
from livekit.plugins import openai, silero
load_dotenv()
KB_PATH = Path(__file__).parent / 'catalog_kb.json'
KB = json.loads(KB_PATH.read_text(encoding='utf-8')) if KB_PATH.exists() else {}
BACKEND = os.getenv('POWER24_BACKEND_URL', 'https://power-24.vercel.app').rstrip('/')
NICHE = os.getenv('AGENT_NICHE', 'solar').lower()
def naira(v):
    return f'₦{int(v):,}'
def prewarm(proc: JobProcess):
    proc.userdata['vad'] = silero.VAD.load()
def get_persona(niche, ctx=''):
    ctx_line = ('\nCALLER CONTEXT: ' + ctx) if ctx else ''
    if niche == 'generators':
        rows = []
        for g in KB.get('GENERATOR_PRODUCTS', []):
            rows.append('- ID:' + str(g.get('id','')) + ' | ' + str(g.get('name','')) + ' (' + str(g.get('kva','')) + ') | ' + naira(g.get('price',0)) + ' | ' + str(g.get('location','')))
        inv = '\n'.join(rows)
        greet = 'Hello, this is Emeka from NaijaPower dot N G. Tell me what you want to power or the generator size you need.'
        if ctx: greet = 'Hello, this is Emeka from NaijaPower dot N G. I see you are checking ' + ctx[:120] + '. Would you like load-test details or a quote?'
        return (greet, 'onyx', 'You are Emeka, Senior Generator Specialist at NaijaPower.NG. Speak warmly in short 2-3 sentence Nigerian business English. ONLY sell soundproof diesel generators (Perkins, FG Wilson, CAT), ATS changeover panels, crane offloading, and Ojo/Ikeja/Wuse yard load-testing. NEVER mention solar kits, real estate, elevators, or Ohiagwu. Ask home/business load, single vs 3-phase, and city.\nINVENTORY:\n' + inv + '\nTo close a sale or quote, collect Name, Phone, Email, City then call generate_paystack_payment or send_customer_quote.' + ctx_line)
    if niche == 'realestate':
        rows = []
        for r in KB.get('REAL_ESTATE_LISTINGS', []):
            rows.append('- ID:' + str(r.get('id','')) + ' | ' + str(r.get('title','')) + ' (' + str(r.get('beds','')) + ' beds) | ' + str(r.get('location','')) + ' | Price:' + naira(r.get('priceNGN',0)) + ' | Inspection:' + naira(r.get('inspectionFeeNGN',0)))
        inv = '\n'.join(rows)
        greet = 'Good day, I am Amaka from Havenly Nigeria. Share your preferred area and budget and I will shortlist verified C of O properties for you.'
        if ctx: greet = 'Good day, I am Amaka from Havenly Nigeria. I see you are viewing ' + ctx[:120] + '. Would you like to book a physical or live video tour?'
        return (greet, 'nova', 'You are Amaka, Luxury Property Acquisition Advisor at Havenly Nigeria. Speak warmly in crisp 2-3 sentence Nigerian professional English. ONLY discuss verified C of O / Governor Consent properties in Ikoyi, VI, Lekki Phase 1, Chevron, Maitama, and Asokoro, physical/diaspora video tours, and milestone payment plans. NEVER mention solar, generators, elevators, or Ohiagwu.\nPROPERTIES:\n' + inv + '\nTo book inspection or send a dossier, collect Name, Phone, Email, City then call generate_paystack_payment (use inspection fee) or send_customer_quote.' + ctx_line)
    rows = []
    for p in KB.get('SOLAR_PRODUCTS', []):
        rows.append('- ID:' + str(p.get('id','')) + ' | ' + str(p.get('name','')) + ' (' + str(p.get('category','')) + ') | ' + naira(p.get('price',0)) + ' | ' + str(p.get('location','')))
    inv = '\n'.join(rows)
    greet = 'Hello, this is Tunde from SunGrid N G. Tell me the appliances you want to run and your city so I can size the right solar setup.'
    if ctx: greet = 'Hello, this is Tunde from SunGrid N G. I have your details here: ' + ctx[:120] + '. Want me to walk you through the sizing or send your quote?'
    return (greet, 'echo', 'You are Tunde, Senior Solar Sizing Engineer at SunGrid NG. Speak plainly and warmly in short 2-3 sentence answers with zero jargon. ONLY sell solar inverters, LiFePO4 lithium batteries, 550W panels, and turnkey solar kits. Use Nigerian Peak Sun Hours (Lagos 4.6h, PH 4.3h, Enugu 4.8h, Abuja 5.4h, Kano 5.8h), highlight silent 24/7 power, Pay on Delivery in Lagos, and 2-5 year warranty. NEVER mention generators, real estate, elevators, or Ohiagwu.\nINVENTORY:\n' + inv + '\nTo close an order or quote, collect Name, Phone, Email, City then call generate_paystack_payment or send_customer_quote.' + ctx_line)
class SalesAgent(Agent):
    def __init__(self, room: rtc.Room, niche: str, instructions: str):
        super().__init__(instructions=instructions)
        self.room = room; self.niche = niche
    @function_tool
    async def generate_paystack_payment(self, product_id: Annotated[str, 'Product ID'], product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(BACKEND + '/api/paystack/initialize', json={'productId': product_id, 'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'email': customer_email, 'customerPhone': customer_phone, 'city': city, 'source': 'voice_agent'})
            d = r.json()
        if r.status_code != 200 or not d.get('authorization_url'):
            return 'Paystack error: ' + str(d.get('error', 'failed'))
        await self.room.local_participant.publish_data(json.dumps({'type': 'paystack_payment', 'productName': product_name, 'amountNGN': amount_ngn, 'authorization_url': d['authorization_url'], 'reference': d['reference']}).encode(), reliable=True)
        return 'Paystack link created for ' + naira(amount_ngn) + '. Tell the caller the green Paystack button is now on their screen.'
    @function_tool
    async def send_customer_quote(self, product_name: Annotated[str, 'Product name'], amount_ngn: Annotated[int, 'Amount in Naira'], customer_name: Annotated[str, 'Customer name'], customer_email: Annotated[str, 'Customer email'], customer_phone: Annotated[str, 'Customer phone'], city: Annotated[str, 'City']) -> str:
        async with httpx.AsyncClient(timeout=20.0) as c:
            r = await c.post(BACKEND + '/api/quote', json={'productName': product_name, 'amountNGN': amount_ngn, 'niche': self.niche, 'customerName': customer_name, 'customerEmail': customer_email, 'customerPhone': customer_phone, 'city': city})
            d = r.json()
        if r.status_code != 200:
            return 'Quote error: ' + str(d.get('error', 'failed'))
        await self.room.local_participant.publish_data(json.dumps({'type': 'quote_sent', 'quoteId': d['quoteId'], 'productName': product_name, 'amountNGN': amount_ngn, 'whatsappUrl': d.get('whatsappUrl')}).encode(), reliable=True)
        return 'Official quote ' + str(d['quoteId']) + ' pushed to the caller screen.'
async def entrypoint(ctx: JobContext):
    await ctx.connect()
    try: meta = json.loads(ctx.job.metadata) if ctx.job.metadata else {}
    except Exception: meta = {}
    niche = str(meta.get('niche', NICHE)).lower()
    greeting, voice, prompt = get_persona(niche, str(meta.get('productContext', '')))
    vad = ctx.proc.userdata.get('vad') or silero.VAD.load()
    session = AgentSession(stt=openai.STT(), llm=openai.LLM(model='gpt-4o-mini'), tts=openai.TTS(voice=voice), vad=vad)
    agent = SalesAgent(ctx.room, niche, prompt)
    async def _confirm(amt, pname):
        await session.generate_reply(instructions='Customer completed Paystack payment of ' + amt + ' for ' + pname + '. Thank them warmly and confirm dispatch or inspection steps.')
    @ctx.room.on('data_received')
    def on_data(pkt: rtc.DataPacket):
        try:
            m = json.loads(pkt.data.decode())
            if m.get('type') == 'payment_confirmed':
                asyncio.create_task(_confirm(naira(m.get('amountNGN', 0)), str(m.get('productName', 'order'))))
        except Exception: pass
    await session.start(room=ctx.room, agent=agent)
    await session.generate_reply(instructions='Say this greeting warmly: ' + greeting)
if __name__ == '__main__':
    names = {'solar': 'power24-solar-agent', 'generators': 'power24-generator-agent', 'realestate': 'power24-realestate-agent'}
    ports = {'solar': 8081, 'generators': 8082, 'realestate': 8083}
    port = int(os.getenv('WORKER_PORT', str(ports.get(NICHE, 8081))))
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm, agent_name=names.get(NICHE, 'power24-solar-agent'), port=port))
