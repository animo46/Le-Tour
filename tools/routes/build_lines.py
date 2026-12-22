# Writes js/trips/stage-2-lines.js and stage-3-lines.js: each day's ride and the race, as points, heights and
# the towns on the way. Waypoints are (name, latitude, longitude[, road it must be on]).
import json, re, sys
from concurrent.futures import ProcessPoolExecutor
from roads import G, run, BIKE, RACE
from heights import *

HERE = os.path.dirname(os.path.abspath(__file__))
TRIPS = os.path.join(HERE, '..', '..', 'js', 'trips')

# The Way of the Roses from east to west, York to the Crook o'Lune, then off it to Jubilee Tower
YORK_TO_TOWER = [
    ('York station', 53.95795, -1.0931),
    ('York Minster', 53.9625, -1.0825),
    ('Clifton Ings', 53.979, -1.112),
    ('Rawcliffe Ings', 53.985, -1.129),
    ('Overton', 53.99522, -1.15622),
    ('Shipton Low Rd', 54.019, -1.165, 'Shipton Low Road'),
    ('Beningbrough', 54.0126, -1.196, 'Beningbrough Lane'),
    ('Newton-on-Ouse', 54.03267, -1.22012),
    ('Linton-on-Ouse', 54.04107, -1.24857),
    ('Great Ouseburn', 54.052, -1.312, 'Boat Lane'),
    ('Upper Dunsforth', 54.06197, -1.32503),
    ('Lower Dunsforth', 54.07671, -1.32765),
    ('Aldborough', 54.09114, -1.38049),
    ('Boroughbridge', 54.09434, -1.39471),
    ('Roecliffe', 54.0892, -1.42772),
    ('Bishop Monkton', 54.09155, -1.50024),
    ('Littlethorpe', 54.11767, -1.50637),
    ('Ripon', 54.13622, -1.5238),
    ('Studley Roger', 54.12689, -1.55719),
    ('Fountains Abbey', 54.1115, -1.5905),
    ('How Hill', 54.098, -1.6, 'Watergate Road'),
    ('Careless House', 54.09, -1.635, 'Careless House Lane'),
    ('Brimham Rocks', 54.082, -1.683, 'Brimham Rocks Road'),
    ('Smelthouses', 54.07424, -1.70773),
    ('Glasshouses', 54.0785, -1.7377),
    ('Pateley Bridge', 54.08709, -1.75964),
    ('Greenhow', 54.07282, -1.82787),
    ('Skyreholme top', 54.048, -1.883),
    ('Appletreewick', 54.03648, -1.92016),
    ('Burnsall', 54.04747, -1.95233),
    ('Thorpe', 54.05161, -1.98203),
    ('Cracoe', 54.03681, -2.03593),
    ('Hetton', 54.02475, -2.06188),
    ('Winterburn', 54.02362, -2.10131),
    ('Airton', 54.02953, -2.15052),
    ('Settle', 54.06906, -2.27636),
    ('Knight Stainforth', 54.1003, -2.285),
    ('Austwick', 54.11199, -2.3568),
    ('Clapham', 54.11736, -2.39219),
    ('Clapham station', 54.1054, -2.41),
    ('Mewith', 54.098, -2.49, 'Mewith Lane'),
    ('Wray', 54.10227, -2.60874),
    ('Hornby', 54.11133, -2.63568),
    ('Gressingham', 54.12416, -2.65699),
    ('Aughton', 54.09969, -2.68904),
    ("Crook o'Lune", 54.0755, -2.733),
    ('Quernmore', 54.02583, -2.73659),
    ('Jubilee Tower', 54.0095, -2.7),
]
TOWER_TO_CAMP = [
    ('Jubilee Tower', 54.0095, -2.7),
    ('Quernmore', 54.02583, -2.73659),
    ("Crook o'Lune", 54.0755, -2.733),
    ('Millennium Bridge', 54.0525, -2.803),
    ('Canal', 54.066, -2.798),
    ('Hest Bank', 54.0885, -2.812),
    ('Red Bank Farm', 54.1068, -2.806),
]
CAMP_TO_LANCASTER = [
    ('Red Bank Farm', 54.1068, -2.806),
    ('Hest Bank', 54.0885, -2.812),
    ('Morecambe Eric', 54.0752, -2.859),
    ('Morecambe jetty', 54.0722, -2.872),
    ('Millennium Bridge', 54.0525, -2.803),
    ('Lancaster station', 54.0487, -2.808),
]
STAGE_2 = [
    ('Keswick', 54.601, -3.136),
    ('Bracken Rigg', 54.59, -3.113),
    ('Thirlmere', 54.54, -3.056),
    ('Grasmere', 54.459, -3.019),
    ('Ambleside', 54.43, -2.962),
    ('Troutbeck Br', 54.399, -2.92),
    ('Bowness', 54.364, -2.92),
    ('Lyth', 54.3, -2.86, 'Lyth Valley Road'),
    ('Levens Br', 54.262, -2.775),
    ('Milnthorpe', 54.227, -2.771),
    ('Carnforth', 54.128, -2.769),
    ('Hest Bank', 54.088, -2.806),
    ('Morecambe sprint', 54.076, -2.848),
    ('Torrisholme', 54.064, -2.832),
    ('Skerton Br', 54.053, -2.8),
    ('Lancaster TH', 54.0475, -2.7985),
    ('Williamson Pk', 54.045, -2.78, 'Wyresdale Road'),
    ('Quernmore', 54.0245, -2.735),
    ('Jubilee Tower', 54.0095, -2.7),
    ('Marshaw', 53.985, -2.65),
    ('Trough', 53.968, -2.585),
    ('Dunsop Bridge', 53.945, -2.519),
    ('Newton', 53.947, -2.457),
    ('Waddington Fell', 53.915, -2.428),
    ('Waddington', 53.89, -2.413),
    ('Clitheroe', 53.871, -2.393),
    ('Barrow', 53.842, -2.4),
    ('Whalley', 53.822, -2.408),
    ('Langho', 53.804, -2.448),
    ('Blackburn', 53.742, -2.485, 'Bolton Road'),
    ('Ewood', 53.727, -2.49),
    ('Tockholes', 53.706, -2.517, 'Tockholes Road'),
    ('Belmont', 53.638, -2.497),
    ('Belmont top', 53.64, -2.52, 'Rivington Road'),
    ('Rivington', 53.628, -2.57),
    ('Limbrick', 53.637, -2.608),
    ('Chorley', 53.653, -2.632),
    ('Euxton', 53.663, -2.677),
    ('Eccleston', 53.651, -2.725),
    ('Hilldale', 53.612, -2.73),
    ('Parbold', 53.592, -2.769),
    ('Parbold Hill', 53.596, -2.74),
    ('Appley Bridge', 53.578, -2.722),
    ('Roby Mill', 53.565, -2.73),
    ('Upholland', 53.541, -2.725),
    ('Crank', 53.49, -2.75),
    ('Windle', 53.468, -2.76),
    ('Eccleston StH', 53.452, -2.78),
    ('Prescot', 53.429, -2.805),
    ('Huyton', 53.412, -2.84),
    ('Broadgreen', 53.405, -2.895),
    ('Queens Dr', 53.395, -2.912),
    ('Penny Lane', 53.386, -2.92),
    ('Sefton Park', 53.381, -2.93),
    ('Princes Ave', 53.392, -2.962),
    ('Parliament St', 53.393, -2.979),
    ('Liver Building', 53.4055, -2.9945),
]
STAGE_3 = [
    ('Welshpool', 52.659, -3.148),
    ('Garthmyl', 52.579, -3.201),
    ('Newtown', 52.513, -3.313),
    ('Llanbister', 52.356, -3.319),
    ('Crossgates', 52.281, -3.336),
    ('Llandrindod', 52.241, -3.38),
    ('Llanelwedd', 52.156, -3.4),
    ('Builth', 52.15, -3.404),
    ('Garth', 52.134, -3.527),
    ('Epynt', 52.075, -3.5),
    ('Brecon', 51.947, -3.391),
    ('Storey Arms', 51.871, -3.478),
    ('Hirwaun', 51.74, -3.51),
    ('Rhigos', 51.714, -3.56),
    ('Treherbert', 51.673, -3.537),
    ('Treorchy', 51.659, -3.505),
    ('Gelli', 51.646, -3.474),
    ('Penrhys', 51.645, -3.445, 'Penrhys Road'),
    ('Maerdy', 51.676, -3.485),
    ('Aberdare', 51.713, -3.445),
    ('Mountain Ash', 51.681, -3.379),
    ('Nelson', 51.651, -3.288),
    ('Hengoed', 51.647, -3.23),
    ('Ystrad Mynach', 51.641, -3.239),
    ('Pwllypant', 51.592, -3.23),
    ('Caerphilly', 51.574, -3.218),
    ('Caerphilly Mtn', 51.557, -3.223, 'Mountain Road'),
    ('Thornhill', 51.539, -3.205),
    ('Cardiff Castle', 51.483, -3.181),
    ('Finish', 51.485, -3.181),
]
GARTH_TO_CLIMB = [('Garth Glamping', 51.55507, -3.27496), ('Caerphilly Mountain', 51.5570, -3.2230, 'Mountain Road')]
# Off the Strava route to the two campsites, roughly drawn
SPUR_KINGTON = [(51.51721, -2.11409), (51.5050, -2.1130), (51.49073, -2.11086)]
SPUR_GARTH = [(51.57579, -3.21802), (51.5735, -3.2400), (51.5700, -3.2600), (51.5640, -3.2700), (51.5590, -3.2715), (51.55507, -3.27496)]

NORTH, WALES = (-3.3, 53.3, -0.95, 54.7), (-3.75, 51.4, -3.0, 52.75)


def route(job):
    file, box, cost, waypoints = job
    pts, _, _ = run(G(file, box, cost), waypoints, False)
    return [(lat, lon) for lon, lat in pts]


def cum(p):
    p = np.array(p)
    return np.r_[0, np.cumsum(np.hypot(np.diff(p[:, 1]) * np.cos(np.radians(p[:-1, 0])) * 111320, np.diff(p[:, 0]) * 111250))] / 1000


def thin(p, tol=15):
    """Douglas-Peucker, in metres."""
    xy = np.array([(lon * 111320 * math.cos(math.radians(53)), lat * 111250) for lat, lon in p])
    keep, stack = {0, len(p) - 1}, [(0, len(p) - 1)]
    while stack:
        i, j = stack.pop()
        if j - i < 2: continue
        a, d = xy[i], xy[j] - xy[i]
        q = xy[i + 1:j] - a
        t = np.clip(q @ d / max(d @ d, 1e-9), 0, 1)
        off = np.hypot(*(q - t[:, None] * d).T)
        k = int(off.argmax())
        if off[k] > tol:
            keep.add(i + 1 + k); stack += [(i, i + 1 + k), (i + 1 + k, j)]
    return [p[i] for i in sorted(keep)]


def leg(p, towns, km=None, samples=240):
    """One line. Heights are smoothed over about 350 m; `up` counts climbs of more than 2 m. `km` overrides the length."""
    d, P = cum(p), np.array(p)
    t = np.arange(0, d[-1], .05)
    e = sample(np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1]))
    e = np.convolve(np.pad(e, 3, 'edge'), np.ones(7) / 7, 'valid')
    up, low, high, rising = 0, e[0], e[0], False
    for v in e:
        if rising:
            high = max(high, v)
            if high - v > 2: up += high - low; rising, low = False, v
        else:
            low = min(low, v)
            if v - low > 2: rising, high = True, v
    if rising: up += high - low
    km = km or d[-1]
    marks = []
    for name, lat, lon in towns:
        off = np.hypot((P[:, 1] - lon) * .6, P[:, 0] - lat) * 111.2
        i = int(off.argmin())
        if off[i] > 2.6: print('  far from the line:', name, round(off[i], 1), 'km')
        marks.append([name, round(float(d[i] / d[-1] * km), 1)])
    assert [m[1] for m in marks] == sorted(m[1] for m in marks), marks
    q = thin([tuple(map(float, x)) for x in p])
    print(f'  {km:.1f} km, {up:.0f} m up, highest {e.max():.0f} m, {len(q)} points', marks)
    heights = [max(0, round(float(v))) for v in np.interp(np.linspace(0, t[-1], samples + 1), t, e)]
    return dict(km=round(km, 1), up=round(up), towns=marks, heights=heights, points=[[round(a, 5), round(b, 5)] for a, b in q])


def write(name, note, lines):
    body = ',\n'.join(f'  {k}: {{\n' + ''.join(f'    {a}: {json.dumps(b)},\n' for a, b in v.items()) + '  }' for k, v in lines.items())
    with open(os.path.join(TRIPS, name), 'w') as f:
        f.write(f"""// Generated by tools/routes/build_lines.py. Don't edit by hand.
// {note}
// Each line: length in km, metres climbed, towns on the way with their km, heights in metres evenly spaced along
// it, and points as [latitude, longitude]. Heights: Terrain Tiles on AWS. Roads: OpenStreetMap contributors (ODbL).

export const LINES = {{
{body},
}};
""")


def split(p, at):
    i = min(range(len(p)), key=lambda i: math.hypot((p[i][1] - at[1]) * .6, p[i][0] - at[0]))
    return p[:i + 1], p[i:]


if __name__ == '__main__':
    jobs = [('north.parquet', (-2.95, 53.95, -1.0, 54.2), BIKE, w) for w in (YORK_TO_TOWER, TOWER_TO_CAMP, CAMP_TO_LANCASTER)]
    jobs += [('north.parquet', (-3.3, 53.3, -2.3, 54.65), RACE, STAGE_2), ('wales.parquet', WALES, RACE, STAGE_3),
             ('wales.parquet', (-3.4, 51.5, -3.1, 51.6), BIKE, GARTH_TO_CLIMB)]
    with ProcessPoolExecutor(3) as ex:
        west, to_camp, to_station, race2, race3, to_climb = ex.map(route, jobs)
    at = {w[0]: w[:3] for w in YORK_TO_TOWER + TOWER_TO_CAMP + CAMP_TO_LANCASTER + STAGE_2 + STAGE_3}
    pick = lambda *names: [at[n] for n in names]
    day1, day2 = split(west, at['Knight Stainforth'][1:])
    write('stage-2-lines.js', "The Way of the Roses from York to Morecambe, and Stage 2 of the Tour, along the roads in the published guides.", dict(
        day1=leg(day1, pick('York Minster', 'Newton-on-Ouse', 'Boroughbridge', 'Ripon', 'Fountains Abbey', 'Brimham Rocks', 'Pateley Bridge', 'Greenhow', 'Appletreewick', 'Burnsall', 'Cracoe', 'Airton', 'Settle')),
        day2=leg(day2, pick('Austwick', 'Clapham', 'Wray', 'Hornby', 'Gressingham', "Crook o'Lune", 'Quernmore', 'Jubilee Tower')),
        day2b=leg(to_camp, pick('Quernmore', "Crook o'Lune", 'Millennium Bridge', 'Hest Bank', 'Red Bank Farm')),
        day3=leg(to_station, pick('Hest Bank', 'Morecambe Eric', 'Morecambe jetty', 'Lancaster station')),
        race=leg(race2, pick('Keswick', 'Grasmere', 'Bowness', 'Carnforth', 'Morecambe sprint', 'Jubilee Tower', 'Dunsop Bridge', 'Waddington Fell', 'Blackburn', 'Belmont', 'Chorley', 'Parbold', 'Liver Building'), 223)))

    src = open(os.path.join(TRIPS, 'stage-3-bike.js')).read()
    strava = [(float(a), float(b)) for a, b in re.findall(r'\[([\d.]+), (-[\d.]+)\]', src)]
    out, back = split(strava, SPUR_KINGTON[0])
    write('stage-3-lines.js', "The Strava route from Reading to Caerphilly, split by day, and Stage 3 of the Tour along the roads in the published guide.", dict(
        day1=leg(out + SPUR_KINGTON[1:], [('Aldermaston', 51.3830, -1.1500), ('Kintbury', 51.4010, -1.4470), ('Hungerford', 51.4150, -1.5160), ('Ramsbury', 51.4430, -1.6060), ('Marlborough', 51.4200, -1.7290), ('Royal Wootton Bassett', 51.5420, -1.9040), ('Great Somerford', 51.5420, -2.0530), ('Kington Langley', 51.4907, -2.1109)], 108),
        day2=leg(SPUR_KINGTON[::-1] + back[1:] + SPUR_GARTH[1:], [('Grittleton', 51.5180, -2.2010), ('Pucklechurch', 51.4850, -2.4350), ('Olveston', 51.5830, -2.5760), ('Severn Bridge', 51.6100, -2.6400), ('Caldicot', 51.5910, -2.7510), ('Newport', 51.5880, -2.9970), ('Machen', 51.5960, -3.1360), ('Caerphilly', 51.5763, -3.2205), ('Gwaelod-y-Garth', 51.5551, -3.2750)], 108),
        day3=leg(to_climb, [('Caerphilly Mountain', 51.5590, -3.2195)]),
        race=leg(race3, pick('Welshpool', 'Newtown', 'Builth', 'Brecon', 'Storey Arms', 'Rhigos', 'Maerdy', 'Aberdare', 'Caerphilly', 'Caerphilly Mtn', 'Cardiff Castle'), 223)))
