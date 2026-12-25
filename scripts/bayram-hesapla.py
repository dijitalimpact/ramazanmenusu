# 81 il için 2027 Ramazan ve Kurban Bayramı namazı saatlerini hesaplar.
# Model: güneşin ufkun 5,12° üstüne çıktığı an, yukarı yuvarlanır.
# Kalibrasyon: Diyanet'in 2026 Ramazan (20 Mart) ve Kurban (27 Mayıs) bayramı il saatleri;
# 75 il-saatin 66'sı birebir, en büyük fark 1 dk.
import json, math, datetime as dt
from astral import Observer
from astral.sun import time_at_elevation
from zoneinfo import ZoneInfo
TZ = ZoneInfo('Europe/Istanbul')
iller = json.load(open('data/iller.json'))
imsakiye = json.load(open('data/imsakiye-2027.json'))
slug = {i['ad']: i['slug'] for i in imsakiye['iller']}
GUNLER = {'ramazan': dt.date(2027, 3, 9), 'kurban': dt.date(2027, 5, 16)}
out = {'meta': {'aci': 5.12, 'ramazan': '2027-03-09', 'kurban': '2027-05-16'}, 'iller': []}
for c, ad, la, lo in iller:
    r = {'ad': ad, 'slug': slug[ad]}
    for k, d in GUNLER.items():
        t = time_at_elevation(Observer(la, lo, 0), 5.12, d, tzinfo=TZ)
        m = math.ceil(t.hour * 60 + t.minute + t.second / 60)
        r[k] = f'{m // 60:02d}:{m % 60:02d}'
    out['iller'].append(r)
json.dump(out, open('data/bayram-2027.json', 'w'), ensure_ascii=False)
for i in out['iller']:
    if i['ad'] in ('İstanbul', 'Ankara', 'İzmir', 'Van', 'Edirne', 'Iğdır'): print(i)
