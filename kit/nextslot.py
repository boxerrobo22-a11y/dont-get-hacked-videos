"""Prints the next free TikTok posting time set by the owner. Pass the times that are already taken (unix seconds or ISO).
usage: python3 nextslot.py [taken ...]"""
import sys
from datetime import datetime,timedelta
from zoneinfo import ZoneInfo
Z=ZoneInfo('Europe/Berlin')
# Owner's windows: Mon 9-10, Tue 6-7, Wed 6-7, Thu 6-7, Fri 22-23, Sat 17-18, Sun 9-10 (Berlin time)
SLOTS={0:9,1:6,2:6,3:6,4:22,5:17,6:9};MINUTE=20
def read(x):
    return datetime.fromtimestamp(float(x),Z) if x.replace('.','').isdigit() else datetime.fromisoformat(x.replace('Z','+00:00')).astimezone(Z)
taken={(t.date(),t.hour) for t in map(read,sys.argv[1:])}
now=datetime.now(Z)
for d in range(30):
    t=(now+timedelta(days=d)).replace(minute=MINUTE,second=0,microsecond=0)
    if t.weekday() not in SLOTS:continue
    t=t.replace(hour=SLOTS[t.weekday()])
    if t>now+timedelta(minutes=30) and (t.date(),t.hour) not in taken:print(t.isoformat());break
