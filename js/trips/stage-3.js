// The Stage 3 story: train to Reading, two days' ride to Caerphilly, and the race on Caerphilly Mountain.
// How each part works is in README.md. Lines come from stage-3-lines.js.

import { LINES } from './stage-3-lines.js';

const READING = [51.4588, -0.9719], CAMP_1 = [51.49073, -2.11086], CAERPHILLY = [51.5763, -3.2205], CAMP_2 = [51.55507, -3.27496], CLIMB = [51.55894, -3.21948];

const RENAME = { 'Builth': 'Builth Wells', 'Caerphilly Mtn': 'Caerphilly Mountain', 'Cardiff Castle': 'Cardiff', 'Kington Langley': 'camp', 'Gwaelod-y-Garth': 'camp' };
const line = (id, more) => ({ ...LINES[id], towns: LINES[id].towns.map(([n, km]) => [RENAME[n] || n, km]), ...more });

export const TRIP = {
  stage: 3,
  watchKm: 212.8, // the top of Caerphilly Mountain along our line; the guides give km 210.5
  relief: { src: 'images/relief-stage-3.webp', box: [414, 1312, 749, 1579] },
  rides: ['day1', 'day2', 'day3'],
  overview: ['day1', 'day2', 'day3', 'race'],
  lines: {
    race: line('race', {
      kind: 'race', name: 'Tour de France Stage 3', short: 'The race', step: 'stage', lengthNote: '223 km', climbNote: 'about 3,000 m of climbing',
      about: ['Welshpool to Cardiff, Sunday 4 July 2027. The last of the three British stages.'],
      facts: [['Distance', '223 km'], ['Last climb', 'Caerphilly Mountain, km 210.5']],
    }),
    day1: line('day1', { kind: 'bike', name: 'Friday', short: 'Friday', step: 'reading', about: ['Reading to Kington Langley, just north of Chippenham.'], facts: [['Distance', 'About 108 km'], ['Climbing', 'About 700 m']] }),
    day2: line('day2', { kind: 'bike', name: 'Saturday', short: 'Saturday', step: 'bike', about: ['Past Bristol, over the Severn Bridge and through Newport to Caerphilly.'], facts: [['Distance', 'About 108 km'], ['Climbing', 'About 900 m']] }),
    day3: line('day3', { kind: 'bike', name: 'Sunday', short: 'Sunday', step: 'climb', about: ['From the campsite up to the race.'], facts: [['Distance', 'About 8 km'], ['Climbing', 'About 250 m']] }),
    train: {
      kind: 'train', name: 'Train: Paddington to Reading', step: 'train', about: ['About 25 minutes on a fast train.'],
      points: [
        [51.5154, -0.1755], [51.5193, -0.1880], [51.5225, -0.2350], [51.5171, -0.2669], [51.5148, -0.3017], [51.5118, -0.3384], [51.5059, -0.3786], [51.5031, -0.4206],
        [51.5100, -0.4722], [51.5080, -0.5418], [51.5119, -0.5915], [51.5235, -0.6461], [51.5235, -0.6812], [51.5187, -0.7226], [51.4980, -0.7800], [51.4790, -0.8200],
        [51.4755, -0.8634], [51.4640, -0.9200], READING,
      ],
    },
  },
  places: [
    { id: 'start', kind: 'start', label: 'Reading', side: 'below', name: 'Reading', at: READING, about: ['Friday morning, off the train from Paddington.'], step: 'train' },
    { id: 'church-farm', kind: 'camp', label: 'Friday camp', side: 'below', name: 'Church Farm, Kington Langley', at: CAMP_1, about: ['Middle Common, Kington Langley SN15 5NN. A small farm site with tent pitches, showers and a drying room.'], step: 'campsite' },
    { id: 'top', kind: 'finish', label: 'The race', side: 'right', name: 'Caerphilly Mountain', at: CLIMB, about: ['The last climb of Stage 3. We watch from here on Sunday.'], step: 'climb' },
    { id: 'garth-farm', kind: 'camp', label: 'Saturday camp', side: 'left', name: 'Garth Glamping', at: CAMP_2, about: ['Ynysgau Farm, Gwaelod-y-Garth CF15 9HJ. A farm site by the River Taff.'], step: 'garth' },
  ],

  story: [
    {
      type: 'title',
      kicker: 'Stage 3: 2 to 4 July 2027',
      title: 'Ride to Wales, wait for the Tour',
      intro: 'Two days by bike from Reading to Caerphilly, then up a mountain to watch the Tour de France fight over the last climb.',
      stats: [['224 km', 'By bike'], ['1,800 m', 'Climbing'], ['2', 'Nights']],
    },
    {
      id: 'idea', kicker: 'The idea', title: 'The Tour is coming to Wales', colour: 'yellow',
      look: { fit: ['race', READING], pad: 34 }, draw: { race: [0, 1] },
      text: ['On Sunday 4 July 2027 the Tour de France races 223 km from Welshpool to Cardiff, over Mynydd Epynt, the Brecon Beacons (Bannau Brycheiniog) and the Valleys.', 'It\'s the last of the three British stages.'],
    },
    {
      id: 'way', title: 'So let\'s ride there', colour: 'bike',
      look: { fit: ['day1', 'day2'], pad: 34 }, draw: { race: 1, day1: 0, day2: 0, day3: 0 },
      text: ['Two days of riding west with tents on the bikes, one night near Chippenham, and one just outside Caerphilly. On Sunday morning the race comes to us.'],
      links: [['The route on Strava', 'https://www.strava.com/routes/3570110003863141248']],
    },

    { type: 'day', name: 'Friday', date: '2 July 2027', line: 'Reading to the edge of the Cotswolds.', colour: 'green' },
    {
      id: 'train', kicker: 'Morning', title: 'Paddington to Reading', colour: 'green',
      look: { fit: ['train'], pad: 40 }, draw: { train: [0, 1] },
      text: ['About 25 minutes on a fast Great Western Railway train. Bikes go free, but GWR\'s intercity trains need a bike reservation, so we book them with the tickets.', 'The Elizabeth line gets there too, but stops everywhere.'],
      links: [['Bikes on GWR trains', 'https://www.gwr.com/travelling-with-us/on-our-trains/bringing-your-bike']],
    },
    {
      id: 'reading', kicker: 'Km 0', title: 'Out along the Kennet', look: { follow: 'day1', km: 19 }, ride: ['day1', 0, 44],
      text: ['Meet at Reading station and head south-west through Burghfield and Aldermaston. The Kennet valley then leads us west, with barely a hill for the first 40 km.'],
    },
    {
      kicker: 'Km 49', title: 'Hungerford to Marlborough', look: { follow: 'day1', km: 17 }, ride: ['day1', 44, 69], label: { at: [51.41500, -1.51600], text: 'Hungerford', side: 'below' },
      text: ['Lunch in Hungerford, then quiet lanes through Ramsbury to Marlborough.'],
    },
    {
      kicker: 'Km 69', title: 'Over the downs', look: { follow: 'day1', km: 17 }, ride: ['day1', 69, 90], label: { at: [51.42000, -1.72900], text: 'Marlborough', side: 'below' },
      text: ['The one real climb of the day goes up onto the Marlborough Downs, about 265 m up, before a long run down to Royal Wootton Bassett.'],
    },
    {
      kicker: 'Km 90', title: 'The last stretch', look: { follow: 'day1', km: 15 }, ride: ['day1', 90, 108],
      text: ['Great Somerford, then 3 km off the route to the campsite at Kington Langley.'],
    },
    {
      id: 'campsite', kicker: 'Friday night', title: 'Camp at Church Farm', colour: 'camp', look: { at: CAMP_1, km: 9 },
      text: ['A small farm site just north of Chippenham with four tent pitches, showers, a drying room and a laundry. There\'s a pub in the village.', 'It doesn\'t take online bookings, so it needs a call. The back-up is Piccadilly Caravan Park at Lacock, about 11 km off the route, from £26 a night for two.'],
      facts: [['Pitches', 'Four for tents'], ['Address', 'Middle Common, Kington Langley SN15 5NN']],
      links: [['Church Farm', 'https://www.pitchup.com/campsites/England/South_West/Wiltshire/kington-langley/church_farm'], ['Piccadilly Caravan Park', 'https://www.pitchup.com/campsites/England/South_West/Wiltshire/Chippenham/piccadilly-caravan-park/']],
    },
    {
      type: 'arrival', kicker: 'Try it', title: 'When do we get to the pub?', ride: 'day1', leave: 570, sunset: 1288, where: 'At camp by',
      towns: ['Hungerford', 'Marlborough', 'Royal Wootton Bassett'],
      text: ['It\'s about 108 km with 700 m of climbing, carrying bags. Move the sliders to your own pace. The sun sets at about 21:30.'],
    },

    { type: 'day', name: 'Saturday', date: '3 July 2027', line: 'Across the Severn and into Wales.', colour: 'camp' },
    {
      id: 'bike', kicker: 'Km 0', title: 'Round the top of Bristol', look: { follow: 'day2', km: 18 }, ride: ['day2', 0, 46], hide: ['train'], draw: { day1: 1 },
      text: ['Through Grittleton and Pucklechurch, then lanes past the north of Bristol to Olveston. It rolls, but never for long.'],
    },
    {
      kicker: 'Km 50', title: 'The Severn Bridge', look: { follow: 'day2', km: 14 }, ride: ['day2', 46, 64], label: { at: [51.60950, -2.64400], text: 'Severn Bridge', side: 'above' },
      text: ['The best moment of the ride. The old bridge has its own path for bikes, high over the water, with England behind us and Wales ahead.'],
    },
    {
      kicker: 'Km 64', title: 'Along the coast to Newport', look: { follow: 'day2', km: 17 }, ride: ['day2', 64, 88], label: { at: [51.58800, -2.99700], text: 'Newport', side: 'below' },
      text: ['Caldicot and Magor, flat as a table, and then through Newport.'],
    },
    {
      id: 'caerphilly', kicker: 'Km 88', title: 'Up the valley to Caerphilly', look: { follow: 'day2', km: 13 }, ride: ['day2', 88, 108], label: { at: CAERPHILLY, text: 'Caerphilly', side: 'above' },
      text: ['Past Machen to Caerphilly, which has the second-largest castle in Britain. Camp is a few kilometres further, down in the Taff valley.'],
    },
    {
      id: 'garth', kicker: 'Saturday night', title: 'Camp at Garth Glamping', colour: 'camp', look: { at: CAMP_2, km: 9 },
      text: ['A farm site by the River Taff, across the valley from Castell Coch. Grass pitches, a shower block, a kitchen with a barbecue, a drying room and fire pits. There are bell tents for anyone who\'d rather not carry one.', 'Its 2027 dates aren\'t on Pitchup yet, so we book as soon as they open.'],
      facts: [['To the climb', 'About 8 km'], ['Address', 'Ynysgau Farm, Main Road, Gwaelod-y-Garth CF15 9HJ']],
      links: [['Garth Glamping', 'https://www.pitchup.com/campsites/Wales/South-Wales/Glamorgan/Cardiff/garth-glamping/']],
    },

    { type: 'day', name: 'Sunday', date: '4 July 2027', line: 'Race day.', colour: 'yellow' },
    {
      id: 'climb', kicker: 'About 8 km', title: 'Up Caerphilly Mountain', colour: 'bike', look: { follow: 'day3', km: 8 }, ride: ['day3', 0, 8.3], draw: { day2: 1 },
      text: ['A short, steep ride up from the campsite. The roads close well before the race, so we go early, with lunch and something to wave.'],
    },
    {
      kicker: 'Where we watch', title: 'Côte de Caerffili', colour: 'finish', look: { at: CLIMB, km: 6 },
      text: ['The last climb of the stage, 12.5 km from the finish. Anyone who wants to win without a sprint has to go here.'],
      facts: [['Climb', '2 km at 8.1%'], ['In the race', 'Km 210.5 of 223']],
      links: [['Caerphilly and the Tour', 'https://www.visitcaerphilly.com/en/caerphilly-welcomes-2027-tour-de-france/']],
    },
    {
      id: 'stage', kicker: 'Meanwhile, in Welshpool', title: 'They\'re off', colour: 'yellow', look: { fit: ['race'], pad: 34 }, race: [0, 112],
      text: ['South through Newtown and Builth Wells, over Mynydd Epynt, the first big climb, and down to Brecon.', 'Start times aren\'t published yet. At a usual racing speed they\'d reach us about five hours after the start.'],
      links: [['Stage 3 on Visit Wales', 'https://www.visitwales.com/things-do/adventure-and-activities/cycling-and-mountain-biking/tour-de-france-2027-wales-routes']],
    },
    {
      kicker: 'Km 112', title: 'Beacons and Valleys', colour: 'yellow', look: { follow: 'race', km: 28 }, race: [112, 200],
      text: ['Over the Beacons, then the Rhigos, Penrhys and Maerdy, one after another. By Hengoed, at 11%, the group will be a lot smaller.'],
    },
    {
      kicker: 'Km 210', title: 'Here they come', colour: 'finish', look: { follow: 'race', km: 8 }, race: [200, 214],
      text: ['The publicity caravan first, throwing out sweets and hats. Then helicopters. Then motorbikes. Then the Tour de France, flat out, close enough to touch. Please don\'t.'],
    },
    {
      kicker: 'And gone', title: 'Down to Cardiff', colour: 'yellow', look: { follow: 'race', km: 18 }, race: [214, 223],
      text: ['Twelve kilometres, nearly all downhill, to the finish in the middle of Cardiff.'],
    },
    {
      type: 'home', kicker: 'To be decided', title: 'Which way home?', text: ['Trains from Cardiff and Newport will be packed after the stage, and the bike spaces will go fast. Tap one to see the case for it.'],
      options: [
        { name: 'Stay a night', text: 'Camp again on Sunday and take the train on Monday.', good: 'Quieter trains, and time to enjoy the evening.', bad: 'Needs Monday off work, and bike spaces still need reserving.' },
        { name: 'Ride to Bristol', text: 'About 65 km back over the Severn Bridge to Bristol Parkway, or about 40 km to Severn Tunnel Junction.', good: 'Gets us clear of the crowds in Cardiff and Newport.', bad: 'A long ride after a long day. Trains at Severn Tunnel Junction may already be full from Newport.' },
        { name: 'One-way van', text: 'Hire a van in Cardiff for the bikes and the bags.', good: 'No bike reservations at all.', bad: 'Costs more, and someone has to drive.' },
        { name: 'Get collected', text: 'Someone drives out with a car and a bike rack.', good: 'Door to door.', bad: 'Needs a very good friend, and roads near the race will be closed.' },
      ],
    },
    {
      type: 'hills', kicker: 'Try it', title: 'Feel the hills', lines: ['day1', 'day2', 'day3', 'race'],
      text: ['Slide along each ride to see how high you are and where. All of them use the same scale, so a flat day looks flat.'],
    },
    {
      type: 'compare', kicker: 'Two ideas', title: 'Stage 2 or Stage 3?',
      rows: [
        ['Route', 'York to Morecambe', 'Reading to Caerphilly'],
        ['Riding', '216 km', '224 km'],
        ['Climbing', 'About 2,250 m', 'About 1,800 m'],
        ['Hardest day', 'Friday: 122 km, hilly', 'Friday: 108 km'],
        ['The race', 'Saturday', 'Sunday'],
        ['Where we watch', 'First climb, km 88', 'Last climb, km 210'],
        ['Getting home', 'Quiet Sunday train', 'Leaving with the crowds'],
      ],
    },
    {
      type: 'plan', id: 'plan', kicker: '2 to 4 July 2027', title: 'The plan',
      share: 'Two days by bike from Reading to Caerphilly, then the Tour de France on the last climb. Are you in?',
      days: [
        { day: 'Friday', step: 'train', text: 'Train to Reading. Ride about 108 km through Hungerford and Marlborough to camp at Kington Langley, near Chippenham.' },
        { day: 'Saturday', step: 'bike', text: 'Ride about 108 km past Bristol, over the Severn Bridge and through Caerphilly to camp at Gwaelod-y-Garth.' },
        { day: 'Sunday', step: 'climb', text: 'Ride about 8 km up Caerphilly Mountain and watch the last climb of Stage 3. Then home: to be decided.' },
      ],
    },
    {
      type: 'credits',
      text: [
        'Our bike line is the Strava route, plus short links to the two campsites that are roughly drawn. The race line follows the published roads, and its last part through Cardiff isn\'t confirmed. The train line is simplified.',
        'Heights are measured from the map.',
        'Roads © OpenStreetMap contributors and Overture Maps Foundation. Heights from Terrain Tiles by Mapzen, including data © Environment Agency copyright and database right 2015. Counties contain OS data © Crown copyright and database right 2015.',
      ],
      links: [
        ['Race climbs: Cyclingnews', 'https://www.cyclingnews.com/pro-cycling/racing/tour-de-france-2027-route-the-complete-stage-by-stage-guide/'],
        ['Race roads: Hedgehog Cycling', 'https://hedgehogcycling.co.uk/stage-3-tour-de-france-2027.html'],
      ],
    },
  ],
};
