"""Fetches official prayer times from Diyanet's Awqat Salah service.
What to fetch is in request.json. Login comes from repository secrets and is never printed or saved."""
import json, os, sys, time, urllib.request, urllib.error
BASE = os.environ.get('DIYANET_BASE', 'https://awqatsalah.diyanet.gov.tr').rstrip('/')
OUT = os.environ.get('OUT', 'data')
PAUSE = float(os.environ.get('PAUSE', '0.6'))
user, pw = os.environ.get('DIYANET_USER', '').strip(), os.environ.get('DIYANET_PASSWORD', '').strip()
token = None

def http(method, path, body=None, auth=True):
    h = {'Accept': 'application/json', 'User-Agent': 'EzanClock/1.0 (+https://www.ezanclock.com)'}
    if body is not None: h['Content-Type'] = 'application/json'
    if auth: h['Authorization'] = 'Bearer ' + token
    r = urllib.request.Request(BASE + path, json.dumps(body).encode() if body is not None else None, h, method=method)
    with urllib.request.urlopen(r, timeout=60) as x: j = json.load(x)
    if not j.get('success', True): raise RuntimeError('service said no: ' + str(j.get('message'))[:200])
    return j.get('data', j)

def login():
    global token
    d = http('POST', '/Auth/Login', {'email': user, 'password': pw}, auth=False)
    token = d['accessToken']
    print('::add-mask::' + token)

def get(method, path, body=None):
    for n in range(3):
        try: return http(method, path, body)
        except urllib.error.HTTPError as e:
            if e.code == 401 and n == 0: login(); continue
            if e.code < 500 or n == 2: raise
        except urllib.error.URLError:
            if n == 2: raise
        time.sleep(PAUSE * 5 * (n + 1))

def save(name, data):
    p = os.path.join(OUT, name); os.makedirs(os.path.dirname(p), exist_ok=True)
    json.dump(data, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

def pack(rows):
    # one line per day: date, six times, Hijri date
    o = []
    for r in rows:
        d, m, y = r['gregorianDateShort'].split('.')
        o.append(f"{y}-{m}-{d} " + ' '.join(r[k] for k in ('fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha')) + ' ' + r['hijriDateShort'])
    if not o: raise ValueError('empty')
    return o

def main():
    if not user or not pw:
        print('::warning::DIYANET_USER and DIYANET_PASSWORD are not set yet, nothing fetched'); return 0
    q = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'request.json')))
    try: login()
    except Exception as e: print('::error::Login failed:', type(e).__name__, getattr(e, 'code', '')); return 1
    print('Login OK')
    bad = 0
    def one(name, *a):
        nonlocal bad
        if os.path.exists(os.path.join(OUT, name)): return
        try: save(name, pack(get(*a)) if name.startswith('y') else get(*a)); bad = 0; print('saved', name)
        except Exception as e:
            bad += 1; print('::warning::' + name, type(e).__name__, getattr(e, 'code', ''))
        time.sleep(PAUSE)
    if q.get('places'): one('cities.json', 'GET', '/api/v2/Place/Cities')
    for i in q.get('ids', []):
        if bad >= 3: print('::error::Three failures in a row, stopped to spare the quota'); break
        one(f"y{q['start'][:4]}/{int(i)}.json", 'POST', '/api/PrayerTime/DateRange',
            {'cityId': int(i), 'startDate': q['start'] + 'T00:00:00.000Z', 'endDate': q['end'] + 'T00:00:00.000Z'})
    try: save('quota.json', get('GET', '/api/Quota/My'))
    except Exception as e: print('::warning::quota', type(e).__name__)
    return 1 if bad >= 3 else 0
sys.exit(main())
