import os, subprocess, sys
procs = [subprocess.Popen([sys.executable, 'agent.py', 'start'], env={**os.environ, 'AGENT_NICHE': n}) for n in ('solar', 'generators', 'realestate')]
for p in procs:
    p.wait()
