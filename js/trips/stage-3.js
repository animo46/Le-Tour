// Stage 3 trip: train to Reading, bikepack to Caerphilly, watch on Caerphilly Mountain.
// What's drawn on the map and what each part says when tapped.
// Points are [latitude, longitude]. Lines are drawn through every point in order.

import { BIKE_ROUTE } from './stage-3-bike.js';

const DATES = {
  friday: 'Friday 2 July 2027',
  saturday: 'Saturday 3 July 2027',
  sunday: 'Sunday 4 July 2027',
};

// The overview, opened from "The plan" button
const PLAN = {
  title: 'The plan',
  kicker: '2 to 4 July 2027',
  body: [
    'Three days, two nights, one stage of the Tour de France.',
  ],
  days: [
    { day: DATES.friday, text: 'Train from London Paddington to Reading in the morning. Ride about 108 km west through Aldermaston, Hungerford, Marlborough and Royal Wootton Bassett, and camp at Kington Langley, just north of Chippenham.' },
    { day: DATES.saturday, text: 'Ride about 101 km past the north of Bristol, over the Severn Bridge into Wales, and through Newport to Caerphilly, then about 7 km more to camp at Garth Glamping in Gwaelod-y-Garth.' },
    { day: DATES.sunday, text: 'Ride about 7 km from the campsite up Caerphilly Mountain and find a spot on the Côte de Caerffili, the last climb of Stage 3 before the finish in Cardiff.' },
    {
      day: 'Getting home: to be decided',
      text: 'Trains from Cardiff and Newport will be packed after the stage, and the bike spaces will go fast. The options:',
      options: [
        'Ride on to Bristol Parkway or Severn Tunnel Junction and catch a train there. Bristol is about 65 km back over the Severn Bridge, Severn Tunnel Junction about 40 km. Book bike spaces as soon as tickets go on sale, usually about 12 weeks ahead.',
        'Stay on Sunday night and take the train home on Monday, when it should be quieter, with bike spaces booked.',
        'Hire a one-way van from Cardiff for the bikes and the bags.',
        'Have someone drive out with a car and bike rack to meet us.',
      ],
    },
  ],
};

const ROUTES = [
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
    kicker: 'Friday 2 and Saturday 3 July 2027',
    legend: 'Bike route',
    facts: [['Distance', '203.5 km, plus about 13 km to and from the campsites'], ['Day 1', 'About 108 km'], ['Day 2', 'About 108 km']],
    body: [
      'Day 1: Reading, Burghfield, Aldermaston, Kintbury, Hungerford, Ramsbury, Marlborough, Broad Hinton, Royal Wootton Bassett and Great Somerford, then off the route for about 3 km to the campsite at Kington Langley, just north of Chippenham.',
      'Day 2: back onto the route at Stanton St Quintin, then Grittleton, Pucklechurch, Frampton Cotterell, Olveston and Aust, over the Severn Bridge, and on through Caldicot, Magor, Newport, Bassaleg and Machen to Caerphilly, then about 7 km through Nantgarw and Taff\'s Well to the campsite at Gwaelod-y-Garth.',
    ],
    links: [['The route on Strava', 'https://www.strava.com/routes/3570110003863141248']],
    points: BIKE_ROUTE,
    // From the route at Stanton St Quintin down to the campsite at Kington Langley (about 3 km, roughly drawn)
    // Off the route to each night's campsite (roughly drawn): from Stanton St Quintin down to Kington Langley,
    // and from Caerphilly through Nantgarw and Taff's Well to Gwaelod-y-Garth
    spurs: [
      [[51.51721, -2.11409], [51.5050, -2.1130], [51.49073, -2.11086]],
      [[51.57579, -3.21802], [51.5735, -3.2400], [51.5700, -3.2600], [51.5640, -3.2700], [51.5590, -3.2715], [51.55507, -3.27496]],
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

const PLACES = [
  {
    id: 'reading',
    kind: 'start',
    label: 'Reading',
    labelSide: 'below',
    symbol: 'S',
    name: 'Reading',
    kicker: `Start: ${DATES.friday}`,
    at: [51.4588, -0.9719],
    body: [
      'Meet at Reading station on Friday morning, off the train from Paddington.',
      'From here the route heads south-west through Burghfield and Aldermaston, then west along the Kennet valley towards Hungerford.',
    ],
  },
  {
    id: 'campsite',
    kind: 'camp',
    label: 'Friday camp',
    labelSide: 'below',
    symbol: '△',
    name: 'Church Farm, Kington Langley',
    kicker: `Camp: ${DATES.friday}`,
    at: [51.49073, -2.11086],
    facts: [['From the route', 'About 3 km, from Stanton St Quintin'], ['Day 1', 'About 108 km from Reading'], ['Address', 'Middle Common, Kington Langley, Chippenham SN15 5NN']],
    body: [
      'A small farm site in the village of Kington Langley, 3 miles north of Chippenham. It is the nearest campsite with tent pitches to the route, which passes about 3 km to the north, and it splits the ride almost in half.',
      'Four tent pitches, with showers, toilets, a drying room and a laundry. There is a pub in the village. It doesn\'t take online bookings, so it needs a call or a visit to book.',
      'Back-up: Piccadilly Caravan Park at Lacock (bookable online, tents from £26 a night for two), about 11 km off the route.',
    ],
    links: [['Church Farm on Pitchup', 'https://www.pitchup.com/campsites/England/South_West/Wiltshire/kington-langley/church_farm'], ['Piccadilly Caravan Park', 'https://www.pitchup.com/campsites/England/South_West/Wiltshire/Chippenham/piccadilly-caravan-park/']],
  },
  {
    id: 'caerphilly',
    kind: 'finish',
    label: 'Caerphilly',
    labelSide: 'above',
    symbol: 'F',
    name: 'Caerphilly',
    kicker: `Destination: ${DATES.saturday}`,
    at: [51.5763, -3.2205],
    body: [
      'End of the route on Saturday. Caerphilly Castle is the second-largest castle in Britain. The campsite for Saturday night is about 7 km on, at Gwaelod-y-Garth.',
      'On Sunday, ride up Caerphilly Mountain to watch the race on the Côte de Caerffili. It is the last climb of the stage, so the riders will be racing hard for the finish in Cardiff. Roads close well before the race comes through, so go up early.',
    ],
    links: [['Caerphilly and the Tour', 'https://www.visitcaerphilly.com/en/caerphilly-welcomes-2027-tour-de-france/']],
  },
  {
    id: 'garth',
    kind: 'camp',
    label: 'Saturday camp',
    labelSide: 'left',
    symbol: '△',
    name: 'Garth Glamping, Gwaelod-y-Garth',
    kicker: `Camp: ${DATES.saturday}`,
    at: [51.55507, -3.27496],
    near: 'caerphilly', // hidden on the map until zoomed in far enough to show both
    facts: [['From Caerphilly', 'About 7 km, through Nantgarw and Taff\'s Well'], ['To the climb', 'About 7 km to the top of Caerphilly Mountain'], ['Address', 'Ynysgau Farm, Main Road, Gwaelod-y-Garth, Cardiff CF15 9HJ']],
    body: [
      'A farm campsite by the River Taff, across the valley from Castell Coch, about 3 miles from Caerphilly. Taff\'s Well station is just over a mile away.',
      'Grass tent pitches for up to 8 people, a shower block, a communal kitchen with a barbecue, a drying room and fire pits. Bell tents too, for anyone who\'d rather not carry one. It has no 2027 dates on Pitchup yet, so book as soon as they open.',
    ],
    links: [['Book on Pitchup', 'https://www.pitchup.com/campsites/Wales/South-Wales/Glamorgan/Cardiff/garth-glamping/']],
  },
];

export const TRIP = {
  id: 'stage-3',
  stage: 3,
  tagline: 'Reading to Caerphilly by bike, for Stage 3',
  plan: PLAN,
  routes: ROUTES,
  places: PLACES,
};
