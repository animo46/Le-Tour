// The trip: what's drawn on the map and what each part says when tapped.
// Points are [latitude, longitude]. Lines are drawn through every point in order.

export const DATES = {
  friday: 'Friday 2 July 2027',
  saturday: 'Saturday 3 July 2027',
  sunday: 'Sunday 4 July 2027',
};

// The overview, opened from "The plan" button
export const PLAN = {
  title: 'The plan',
  kicker: '2 to 4 July 2027',
  body: [
    'Three days, two nights, one stage of the Tour de France.',
  ],
  days: [
    { day: DATES.friday, text: 'Train from London Paddington to Reading in the morning. Ride about 96 km west along the Kennet valley, through Newbury, Hungerford, Marlborough and Calne, and camp at Lacock, just south of Chippenham.' },
    { day: DATES.saturday, text: 'Ride about 107 km through Bath and Bristol, over the Severn Bridge into Wales, through Chepstow and Newport to Caerphilly. Stay the night in Caerphilly.' },
    { day: DATES.sunday, text: 'Ride up Caerphilly Mountain and find a spot on the Côte de Caerffili, the last climb of Stage 3 before the finish in Cardiff.' },
  ],
};

export const ROUTES = [
  {
    id: 'stage',
    kind: 'stage',
    name: 'Tour de France Stage 3',
    kicker: DATES.sunday,
    legend: 'Stage 3',
    facts: [['Distance', '223 km'], ['Climbing', 'About 3,000 m'], ['Start', 'Welshpool'], ['Finish', 'Cardiff']],
    body: [
      'The last of the three British stages of the 2027 Tour. It heads south through Mid Wales, over Mynydd Epynt and the Brecon Beacons (Bannau Brycheiniog), then through the Valleys over the Rhigos, Penrhys and Maerdy, and finishes in Cardiff.',
      'The Côte de Caerffili (2 km at 8.1%) is the last climb. It tops out 12.5 km from the finish, which makes Caerphilly Mountain a good place to watch.',
      'The line on the map follows the published towns and climbs. The official road-by-road route is on letourgb.com.',
    ],
    links: [['Stage 3 on Visit Wales', 'https://www.visitwales.com/things-do/adventure-and-activities/cycling-and-mountain-biking/tour-de-france-2027-wales-routes']],
    ends: ['Welshpool', 'Cardiff'],
    points: [
      [52.6600, -3.1470], // Welshpool
      [52.6200, -3.1600], [52.5790, -3.2010], // Garthmyl
      [52.5450, -3.2600], [52.5130, -3.3130], // Newtown
      [52.4750, -3.3170], // Dolfor
      [52.4300, -3.3150], [52.3900, -3.3200], // Llanbadarn Fynydd
      [52.3540, -3.3300], // Llanbister
      [52.3110, -3.3270], // Llanddewi Ystradenni
      [52.2840, -3.3480], // Crossgates
      [52.2410, -3.3800], // Llandrindod Wells
      [52.2170, -3.3780], // Howey
      [52.1560, -3.3950], // Llanelwedd
      [52.1500, -3.4040], // Builth Wells
      [52.1400, -3.4700], [52.1340, -3.5300], // Garth
      [52.0900, -3.5000], [52.0480, -3.4580], // Côte d'Epynt, Upper Chapel
      [52.0200, -3.4280], [51.9800, -3.4000], // Lower Chapel, down the Honddu
      [51.9470, -3.3910], // Brecon
      [51.9180, -3.4430], // Libanus
      [51.8710, -3.4730], // Storey Arms
      [51.8300, -3.4900], [51.7900, -3.5100], // Beacons Reservoir and down
      [51.7600, -3.5180], // Penderyn
      [51.7400, -3.5100], // Hirwaun
      [51.7250, -3.5350], [51.7140, -3.5550], // Côte de Rhigos
      [51.6950, -3.5500], [51.6730, -3.5370], // Treherbert
      [51.6590, -3.5050], // Treorchy
      [51.6460, -3.4740], // Gelli
      [51.6350, -3.4580], // Côte de Penrhys
      [51.6500, -3.4500], [51.6650, -3.4550], // Rhondda Fach
      [51.6760, -3.4600], // Maerdy
      [51.6950, -3.4600], [51.7130, -3.4450], // Côte de Maerdy, Aberdare
      [51.6950, -3.4100], [51.6810, -3.3790], // Mountain Ash
      [51.6600, -3.3400], [51.6510, -3.2880], // Nelson
      [51.6640, -3.2550], // Gelligaer
      [51.6470, -3.2270], // Hengoed
      [51.6410, -3.2390], // Ystrad Mynach
      [51.6050, -3.2330], // Llanbradach
      [51.5900, -3.2150], // Pwllypant
      [51.5780, -3.2120], [51.5650, -3.2180], // Côte de Caerffili
      [51.5560, -3.2220], // Caerphilly Mountain
      [51.5390, -3.2050], // Thornhill
      [51.5100, -3.1900], [51.4820, -3.1810], // Cardiff Castle
      [51.4780, -3.1830], // Finish
    ],
  },
  {
    id: 'bike',
    kind: 'bike',
    name: 'Bikepacking route',
    kicker: `${DATES.friday} to ${DATES.saturday}`,
    legend: 'Bike route',
    facts: [['Distance', '203.5 km'], ['Day 1', 'About 96 km'], ['Day 2', 'About 107 km']],
    body: [
      'Day 1: Reading, the Kennet valley, Newbury, Hungerford, Marlborough, Avebury, Calne and Chippenham, to the campsite at Lacock.',
      'Day 2: Corsham, Box, Bath, the Bristol and Bath Railway Path, the Severn Bridge cycle path, Chepstow, Newport and Machen, to Caerphilly.',
      'The line on the map is a sketch of the route through those towns. The real turn-by-turn route is on Strava.',
    ],
    links: [['The route on Strava', 'https://www.strava.com/routes/3570110003863141248']],
    stop: 'campsite',
    points: [
      [51.4588, -0.9719], // Reading station
      [51.4530, -0.9700], [51.4420, -1.0050], // Kennet, Fobney
      [51.4370, -1.0750], // Theale
      [51.4150, -1.1300], [51.3990, -1.1800], // Woolhampton
      [51.4000, -1.2600], // Thatcham
      [51.4010, -1.3230], // Newbury
      [51.3980, -1.4460], // Kintbury
      [51.4150, -1.5150], // Hungerford
      [51.4050, -1.5620], // Froxfield
      [51.3800, -1.6020], // Great Bedwyn
      [51.4000, -1.6700], // Savernake Forest
      [51.4200, -1.7300], // Marlborough
      [51.4280, -1.8540], // Avebury
      [51.4300, -1.9300], [51.4380, -2.0040], // Calne
      [51.4520, -2.0700], [51.4610, -2.1160], // Chippenham
      [51.4400, -2.1250], [51.4200, -2.1200], // Lackham
      [51.4147, -2.1180], // Lacock
      [51.41379, -2.12962], // Campsite
      [51.4250, -2.1600], [51.4330, -2.1850], // Corsham
      [51.4150, -2.2470], // Box
      [51.3990, -2.3070], // Bathford
      [51.3800, -2.3600], // Bath
      [51.4040, -2.4500], // Saltford
      [51.4230, -2.4750], // Bitton
      [51.4600, -2.4750], // Warmley
      [51.4800, -2.5250], // Fishponds
      [51.5000, -2.5300], // Frenchay
      [51.5300, -2.5600], // Bradley Stoke
      [51.5530, -2.5700], // Almondsbury
      [51.5800, -2.5900], [51.6000, -2.6200], // Aust
      [51.6100, -2.6430], // Severn Bridge
      [51.6200, -2.6550], [51.6420, -2.6750], // Chepstow
      [51.6200, -2.7300], [51.6110, -2.7700], // Caerwent
      [51.6050, -2.8400], // Penhow
      [51.5900, -2.9200], // Llanwern
      [51.5880, -2.9980], // Newport
      [51.5770, -3.0500], // Bassaleg
      [51.5800, -3.0800], // Rhiwderin
      [51.5930, -3.1350], // Machen
      [51.5920, -3.1980], // Bedwas
      [51.5763, -3.2205], // Caerphilly
    ],
  },
  {
    id: 'train',
    kind: 'train',
    name: 'Train: Paddington to Reading',
    kicker: `${DATES.friday}, morning`,
    legend: 'Train',
    facts: [['Journey', 'About 25 minutes (fast trains)'], ['From', 'London Paddington'], ['To', 'Reading']],
    body: [
      'Great Western Railway fast trains take about 25 minutes. The Elizabeth line also runs to Reading but is slower and stops everywhere.',
      'Bikes go free, but GWR intercity trains need a bike reservation. Book bike spaces with the tickets, and check the times when bikes are allowed.',
    ],
    links: [['Bikes on GWR trains', 'https://www.gwr.com/travelling-with-us/on-our-trains/bringing-your-bike']],
    ends: ['Paddington', null],
    points: [
      [51.5154, -0.1755], // Paddington
      [51.5193, -0.1880], [51.5225, -0.2350], // Old Oak
      [51.5171, -0.2669], // Acton Main Line
      [51.5148, -0.3017], // Ealing Broadway
      [51.5118, -0.3384], // Hanwell
      [51.5059, -0.3786], // Southall
      [51.5031, -0.4206], // Hayes and Harlington
      [51.5100, -0.4722], // West Drayton
      [51.5080, -0.5418], // Langley
      [51.5119, -0.5915], // Slough
      [51.5235, -0.6461], // Burnham
      [51.5235, -0.6812], // Taplow
      [51.5187, -0.7226], // Maidenhead
      [51.4980, -0.7800], [51.4790, -0.8200], // Ruscombe
      [51.4755, -0.8634], // Twyford
      [51.4640, -0.9200], [51.4588, -0.9719], // Reading
    ],
  },
];

export const PLACES = [
  {
    id: 'reading',
    kind: 'start',
    symbol: 'S',
    name: 'Reading',
    kicker: `Start: ${DATES.friday}`,
    at: [51.4588, -0.9719],
    body: [
      'Meet at Reading station on Friday morning, off the train from Paddington.',
      'From here the route picks up the Kennet and Avon Canal towpath and the Kennet valley west towards Newbury.',
    ],
  },
  {
    id: 'campsite',
    kind: 'camp',
    symbol: '△',
    name: 'Piccadilly Caravan Park, Lacock',
    kicker: `Camp: ${DATES.friday}`,
    at: [51.41379, -2.12962],
    facts: [['Tent pitch', 'From £26 a night for 2 adults'], ['Open', '22 March to 1 November 2027'], ['Address', 'Folly Lane West, Lacock, Chippenham SN15 2LP']],
    body: [
      'A small, well-reviewed park 3 miles south of Chippenham and about 96 km from Reading, so it splits the ride almost in half.',
      'Grass tent pitches, showers, a drying room and a laundry. Lacock village, with its pubs and the abbey, is a 10 minute walk.',
    ],
    links: [['Book on Pitchup', 'https://www.pitchup.com/campsites/England/South_West/Wiltshire/Chippenham/piccadilly-caravan-park/']],
  },
  {
    id: 'caerphilly',
    kind: 'finish',
    symbol: 'F',
    name: 'Caerphilly',
    kicker: `Destination: ${DATES.saturday}`,
    at: [51.5763, -3.2205],
    body: [
      'End of the ride on Saturday, and the place to stay on Saturday night. Caerphilly Castle is the second-largest castle in Britain.',
      'On Sunday, ride about 3 km up Caerphilly Mountain to watch the race on the Côte de Caerffili. It is the last climb of the stage, so the riders will be racing hard for the finish in Cardiff. Roads close well before the race comes through, so go up early.',
    ],
    links: [['Caerphilly and the Tour', 'https://www.visitcaerphilly.com/en/caerphilly-welcomes-2027-tour-de-france/']],
  },
];
