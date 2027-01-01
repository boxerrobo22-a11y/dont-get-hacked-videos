"""Waits for the owner's YouTube time. Prints WAIT (run it again), GO (upload now) or NO (no time fits, do not upload).
Sleeps at most 9 minutes per call."""
import sys,time
from datetime import datetime,timedelta
from zoneinfo import ZoneInfo
Z=ZoneInfo('Europe/Berlin')
# Owner's times (Berlin): Friday 16:00 and 19:00, every other day 18:00 and 21:00
def slots(d):return [d.replace(hour=h,minute=0,second=0,microsecond=0) for h in ((16,19) if d.weekday()==4 else (18,21))]
def decide(now):
    for s in slots(now):
        left=(s-now).total_seconds()
        if -5400<=left<=0:return 'GO',s,0        # up to 90 minutes late is still fine
        if 0<left<=7200:return 'WAIT',s,left
    return 'NO',None,0
if __name__=='__main__':
    r,s,left=decide(datetime.now(Z))
    if r=='WAIT':
        time.sleep(min(left,540));r,s,left=decide(datetime.now(Z))
    print(r,s.isoformat() if s else '')
