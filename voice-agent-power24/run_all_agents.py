import os, subprocess, sys
from dotenv import load_dotenv
load_dotenv()
req = ['LIVEKIT_URL', 'LIVEKIT_API_KEY', 'LIVEKIT_API_SECRET', 'OPENAI_API_KEY']
miss = [k for k in req if not os.getenv(k)]
if miss:
    print('Missing in voice-agent-power24/.env:', ', '.join(miss)); sys.exit(1)
workers = [('solar', 8081, 'Tunde'), ('generators', 8082, 'Emeka'), ('realestate', 8083, 'Amaka')]
procs = []
for n, port, who in workers:
    print(f'Starting {who} ({n}) on port {port}...')
    procs.append(subprocess.Popen([sys.executable, 'agent.py', 'start'], env={**os.environ, 'AGENT_NICHE': n, 'WORKER_PORT': str(port)}))
try:
    for p in procs: p.wait()
except KeyboardInterrupt:
    for p in procs: p.terminate()
