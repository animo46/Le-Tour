// The Stage 2 story: train to York, the Way of the Roses west to Settle, the race on the Jubilee Tower climb, and the
// sea at Morecambe. How each part works is in README.md. Lines come from stage-2-lines.js.

import { LINES } from './stage-2-lines.js';

const CAMP_1 = [54.10030, -2.28500], TOWER = [54.00970, -2.69980], CAMP_2 = [54.10680, -2.80600], SEA = [54.07220, -2.87000];
const YORK = [53.95800, -1.09310], LANCASTER = [54.04870, -2.80800];

const EAST_COAST = [ // King's Cross to York, simplified
  [51.5308, -0.1233], [51.6640, -0.1800], [51.9017, -0.2070], [51.9530, -0.2630], [52.0847, -0.2611], [52.1250, -0.2810], [52.3287, -0.1920],
  [52.5750, -0.2500], [52.7400, -0.4900], [52.9065, -0.6425], [53.0818, -0.7998], [53.3151, -0.9479], [53.5222, -1.1398], [53.7100, -1.0950], [53.8850, -1.1600], YORK,
];
const WEST_COAST = [ // Lancaster to Euston, simplified
  LANCASTER, [53.9020, -2.7600], [53.7560, -2.7080], [53.5430, -2.6330], [53.3920, -2.5960], [53.0890, -2.4330], [52.8040, -2.1220], [52.7550, -1.9350],
  [52.6870, -1.8000], [52.6370, -1.6870], [52.5790, -1.5530], [52.5260, -1.4640], [52.3790, -1.2500], [52.2350, -1.0800], [52.0340, -0.7740],
  [51.9160, -0.6770], [51.8000, -0.6220], [51.7420, -0.4910], [51.6635, -0.3960], [51.5520, -0.2970], [51.5282, -0.1337],
];

/** Names the towns the way we want them on the page. */
const RENAME = {
  'Morecambe Eric': 'Morecambe', 'Morecambe jetty': 'Stone Jetty', 'Lancaster station': 'Lancaster', 'Millennium Bridge': 'Lancaster',
  'Morecambe sprint': 'Morecambe', 'Red Bank Farm': 'camp', 'Liver Building': 'Liverpool',
};
const line = (id, more) => ({ ...LINES[id], towns: LINES[id].towns.map(([n, km]) => [RENAME[n] || n, km]), ...more });

export const TRIP = {
  stage: 2,
  watchKm: 89.5, // Jubilee Tower along our line; the guides give km 88
  relief: { src: 'images/relief-stage-2.webp', box: [452, 1002, 723, 1236] },
  rides: ['day1', 'day2', 'day2b', 'day3'],
  overview: ['day1', 'day2', 'day2b', 'day3', 'race'],
  lines: {
    race: line('race', {
      kind: 'race', name: 'Tour de France Stage 2', short: 'The race', step: 'stage', lengthNote: '223 km', climbNote: 'about 3,000 m of climbing',
      about: ['Keswick to Liverpool, Saturday 3 July 2027. It crosses our route at Lancaster.'],
      facts: [['Distance', '223 km'], ['Climbs', 'Five, starting with Jubilee Tower at km 88']],
    }),
    day1: line('day1', { kind: 'bike', name: 'Friday', short: 'Friday', step: 'york', about: ['York to Little Stainforth, near Settle, on the Way of the Roses.'], facts: [['Distance', 'About 122 km'], ['Climbing', 'About 1,450 m']] }),
    day2: line('day2', { kind: 'bike', name: 'Saturday morning', short: 'Sat am', step: 'to-the-race', about: ['Along the Way of the Roses to the Crook o\'Lune, then up to the race at Jubilee Tower.'], facts: [['Distance', 'About 53 km'], ['Climbing', 'About 650 m']] }),
    day2b: line('day2b', { kind: 'bike', name: 'Saturday evening', short: 'Sat pm', step: 'to-the-sea', about: ['Back down to the River Lune, through Lancaster and along the canal to the sea.'], facts: [['Distance', 'About 26 km'], ['Climbing', 'Next to none']] }),
    day3: line('day3', { kind: 'bike', name: 'Sunday', short: 'Sunday', step: 'finish', about: ['Along the bay to the end of the Way of the Roses, then the railway path to Lancaster station.'], facts: [['Distance', 'About 14 km'], ['Climbing', 'None to speak of']] }),
    train: { kind: 'train', name: 'Train: King\'s Cross to York', step: 'train', about: ['LNER from London, about 2 hours. The line is simplified.'], points: EAST_COAST },
    home: { kind: 'train', name: 'Train: Lancaster to Euston', step: 'train-home', about: ['Avanti West Coast, about 2 hours 30 minutes on the fastest trains. The line is simplified.'], points: WEST_COAST },
  },
  places: [
    { id: 'york', kind: 'start', label: 'York', side: 'below', name: 'York', at: YORK, about: ['Friday morning, off the train from King\'s Cross.'], step: 'train' },
    { id: 'stainforth', kind: 'camp', label: 'Friday camp', side: 'above', name: 'Knight Stainforth', at: CAMP_1, about: ['Little Stainforth, Settle BD24 0DP. A riverside site with tent pitches and hot showers.'], step: 'campsite' },
    { id: 'tower', kind: 'finish', label: 'The race', side: 'right', name: 'Jubilee Tower', at: TOWER, about: ['The top of the first climb of Stage 2, 282 m up. We watch from here on Saturday.'], step: 'jubilee-tower' },
    { id: 'red-bank', kind: 'camp', label: 'Saturday camp', side: 'above', name: 'Archers at Red Bank Farm', at: CAMP_2, about: ['The Shore, Bolton-le-Sands LA5 8JR. A farm site right on Morecambe Bay.'], step: 'red-bank' },
    { id: 'morecambe', kind: 'finish', label: 'Morecambe', side: 'left', name: 'Morecambe', at: SEA, about: ['The western end of the Way of the Roses.'], step: 'finish' },
  ],

  story: [
    {
      type: 'title',
      kicker: 'Stage 2: 2 to 4 July 2027',
      title: 'Roses, hills and the yellow jersey',
      intro: 'Three days by bike from York to Morecambe Bay on the Way of the Roses, with the Tour de France crossing our path in the middle.',
      stats: [['216 km', 'By bike'], ['2,250 m', 'Climbing'], ['2', 'Nights']],
    },
    {
      id: 'idea', kicker: 'The idea', title: 'Two routes, one crossing', colour: 'yellow',
      look: { fit: ['race', YORK], pad: 34 }, draw: { race: [0, 1] },
      text: ['On Saturday 3 July 2027 the Tour de France races 223 km from Keswick to Liverpool.', 'It comes out of the Lake District, touches the sea at Morecambe, and turns for the hills at Lancaster.'],
    },
    {
      id: 'way', title: 'The Way of the Roses', colour: 'bike',
      look: { fit: ['day1', 'day2', 'day3'], pad: 34 }, draw: { race: 1, day1: 0, day2: 0, day2b: 0, day3: 0 },
      text: ['The Way of the Roses is a signed cycle route between the two coasts, 170 miles from Bridlington to Morecambe. It is named after the Wars of the Roses: York at one end, Lancaster at the other.', 'We join it at York and ride west. That puts us in Lancashire just as the race comes through.'],
      links: [['About the route', 'https://www.walkwheelcycletrust.org.uk/find-other-routes/way-of-the-roses/']],
    },

    { type: 'day', name: 'Friday', date: '2 July 2027', line: 'York to the Yorkshire Dales. The big one.', colour: 'green' },
    {
      id: 'train', kicker: 'Morning', title: 'King\'s Cross to York', colour: 'green',
      look: { fit: ['train'], pad: 30 }, draw: { train: [0, 1] }, hide: ['race'],
      text: ['An early LNER train, about two hours. Bikes go free, but each one needs a reservation and there are only a few spaces on a train, so we book them with the tickets.'],
      links: [['Bikes on LNER', 'https://www.lner.co.uk/bikes']],
    },
    {
      id: 'york', kicker: 'Km 0', title: 'Out past the Minster',
      look: { follow: 'day1', km: 26 }, ride: ['day1', 0, 24],
      text: ['From the station it\'s a few minutes to York Minster, then a riverside path across the meadows and out of the city without any traffic.', 'The first 50 km are nearly flat. We pay it back later.'],
    },
    {
      kicker: 'Km 24', title: 'A toll bridge that\'s free for bikes', look: { follow: 'day1', km: 20 }, ride: ['day1', 24, 50],
      text: ['The lanes cross the River Ouse at Aldwark Bridge, where cars pay and bikes don\'t. Then Boroughbridge, and on to Ripon for lunch in the market place.'],
    },
    {
      kicker: 'Km 56', title: 'Through Fountains Abbey', look: { follow: 'day1', km: 15 }, ride: ['day1', 50, 68], label: { at: [54.10980, -1.58140], text: 'Fountains Abbey', side: 'above' },
      text: ['The route runs through the Studley Royal deer park and past the ruins of Fountains Abbey, a World Heritage Site. The road starts to climb here.', 'At the top are Brimham Rocks, a moor covered in strange stacks of stone.'],
    },
    {
      id: 'greenhow', kicker: 'Km 75', title: 'Greenhow Hill', look: { follow: 'day1', km: 11 }, ride: ['day1', 68, 81], label: { at: [54.07282, -1.82787], text: 'Greenhow, 403 m', side: 'above' },
      text: ['The hardest climb of the trip, and going west we get the steep side. It leaves Pateley Bridge at 16% and gains nearly 300 m in 5 km.', 'This is the highest point of the Way of the Roses. Nobody has to be a hero: walking is allowed.'],
    },
    {
      kicker: 'Km 89', title: 'Down to the Wharfe', look: { follow: 'day1', km: 16 }, ride: ['day1', 81, 108], label: { at: [54.03648, -1.92016], text: 'Appletreewick', side: 'below' },
      text: ['A long drop to Appletreewick, which has two pubs, then Burnsall and its bridge over the River Wharfe.', 'If legs or daylight run out, this is the place to stop. Masons Campsite is by the river at km 89, but it leaves 33 km more for Saturday morning.'],
    },
    {
      kicker: 'Km 108', title: 'Over the tops to Settle', look: { follow: 'day1', km: 15 }, ride: ['day1', 108, 122.1], label: { at: [54.06906, -2.27636], text: 'Settle', side: 'left' },
      text: ['One more moor, up to about 390 m from Airton, then a very steep drop into Settle. Check your brakes first: the hill is signed at 20%.', 'Camp is 4 km further, up the River Ribble.'],
    },
    {
      id: 'campsite', kicker: 'Friday night', title: 'Camp at Knight Stainforth', colour: 'camp',
      look: { at: CAMP_1, km: 9 },
      text: ['Grass pitches beside the River Ribble at Little Stainforth, with hot showers, a shop and a restaurant on the site. The Craven Heifer pub is about 600 m away.'],
      facts: [['Pitch', '£28 to £35 a night for two'], ['Open in 2027', '26 February to 31 December'], ['Address', 'Little Stainforth, Settle BD24 0DP']],
      links: [['Knight Stainforth', 'https://www.visitsettle.co.uk/knightstainforth.html']],
    },
    {
      type: 'arrival', kicker: 'Try it', title: 'Will we make it before dark?', ride: 'day1', leave: 630, sunset: 1305, where: 'At camp by',
      towns: ['Ripon', 'Pateley Bridge', 'Burnsall', 'Settle'],
      text: ['It\'s about 122 km with 1,450 m of climbing, carrying bags. Move the sliders to your own pace. The sun sets at about 21:45.'],
    },

    { type: 'day', name: 'Saturday', date: '3 July 2027', line: 'Race day.', colour: 'yellow' },
    {
      id: 'to-the-race', kicker: '53 km to go', title: 'An early start', colour: 'bike',
      look: { follow: 'day2', km: 15 }, ride: ['day2', 0, 27], hide: ['train', 'day1'], draw: { day1: 1, race: 1 },
      text: ['Austwick, Clapham and then the quiet lanes along the edge of the Forest of Bowland. It rolls up and down but there\'s nothing like Greenhow.'],
    },
    {
      kicker: 'Km 27', title: 'Into Lancashire', look: { follow: 'day2', km: 15 }, ride: ['day2', 27, 43], label: { at: [54.11133, -2.63568], text: 'Hornby', side: 'above' },
      text: ['Wray, Hornby and Gressingham, then the Crook o\'Lune, where the river bends back on itself.', 'Here we leave the Way of the Roses for a few hours and turn south for the hills.'],
    },
    {
      kicker: 'Km 43', title: 'Up the climb before they do', look: { follow: 'day2', km: 9 }, ride: ['day2', 43, 53.2],
      text: ['At Quernmore we join the race route and ride its first climb ourselves. The roads close well before the race, so the plan is to be at the top by late morning, with lunch.'],
    },
    {
      id: 'jubilee-tower', kicker: 'Where we watch', title: 'Côte de Jubilee Tower', colour: 'finish',
      look: { at: TOWER, km: 7 },
      text: ['The first climb of the stage, and the first real chance for a breakaway to go. A small stone tower marks the top, with a view over Morecambe Bay.', 'Riders go slowly uphill, so we\'ll see faces instead of a blur.'],
      facts: [['Climb', '3.8 km at 6.1%'], ['Steepest', 'About 14%'], ['Height', '282 m'], ['In the race', 'Km 88 of 223']],
    },
    {
      id: 'stage', kicker: 'Meanwhile, in Keswick', title: 'They\'re off', colour: 'yellow',
      look: { fit: [[54.6010, -3.1360], TOWER], pad: 40 }, race: [0, 66],
      text: ['The riders leave Keswick, pass Thirlmere and Grasmere, and follow Windermere south towards the sea.', 'Start times aren\'t published yet. At a usual racing speed they\'d reach us about two hours after the start.'],
      links: [['Stage 2 on the official site', 'https://www.letourgb.com/tdfroutes/stage-2/']],
    },
    {
      kicker: 'Km 76', title: 'Sprint at Morecambe', colour: 'yellow', look: { follow: 'race', km: 17 }, race: [66, 83],
      text: ['First the sprint on Morecambe seafront, where we\'ll be on Sunday. Then through the middle of Lancaster and out under the M6.'],
    },
    {
      kicker: 'Km 88', title: 'Here they come', colour: 'finish', look: { follow: 'race', km: 7 }, race: [83, 91],
      text: ['The publicity caravan first, throwing out sweets and hats. Then helicopters. Then motorbikes. Then the Tour de France, close enough to touch. Please don\'t.'],
    },
    {
      kicker: 'And gone', title: 'On to Liverpool', colour: 'yellow', look: { fit: ['race'], pad: 34 }, race: [91, 223],
      text: ['Four more climbs lie ahead: the Trough of Bowland, Waddington Fell, Belmont and Parbold. The finish is on The Strand in Liverpool.', 'We\'ll watch that part on a phone.'],
    },
    {
      id: 'to-the-sea', kicker: '26 km, mostly down', title: 'Down to the sea', colour: 'bike',
      look: { follow: 'day2b', km: 13 }, ride: ['day2b', 0, 26.3], draw: { race: 1, day2: 1 },
      text: ['Once the roads open again we roll back to the Crook o\'Lune and pick up the riverside path into Lancaster. Then it\'s the canal towpath, flat all the way to the bay.'],
    },
    {
      id: 'red-bank', kicker: 'Saturday night', title: 'Camp on Morecambe Bay', colour: 'camp',
      look: { at: CAMP_2, km: 9 },
      text: ['Archers at Red Bank Farm is right on the shore and looks out over the bay. The sun sets at about 21:45. It has a café, hot showers and a drying room.', 'More than three pitches counts as a group and has to be booked by phone. Its 2027 dates aren\'t out yet: in 2025 it was open from March to October.'],
      facts: [['Tents', 'From £22 a night'], ['Address', 'The Shore, Bolton-le-Sands LA5 8JR'], ['Phone', '01524 823196']],
      links: [['Archers at Red Bank Farm', 'https://www.archers-redbankfarm.co.uk/camping/tents/']],
    },

    { type: 'day', name: 'Sunday', date: '4 July 2027', line: 'Coast. Breakfast. Home.', colour: 'camp' },
    {
      id: 'finish', kicker: '8 km', title: 'The end of the road', colour: 'finish',
      look: { follow: 'day3', km: 9 }, ride: ['day3', 0, 8], draw: { day2b: 1 },
      text: ['An easy ride along the front into Morecambe, where the Way of the Roses finishes at the sea.', 'Photo at the sign, photo with the Eric Morecambe statue, then the biggest breakfast we can find.'],
    },
    {
      kicker: '6 km more', title: 'One last railway path', colour: 'bike', look: { follow: 'day3', km: 9 }, ride: ['day3', 8, 14.4],
      text: ['An old railway line, now a cycle path, runs straight from Morecambe to Lancaster and over the Millennium Bridge to the station.'],
    },
    {
      id: 'train-home', kicker: 'Home', title: 'Lancaster to Euston', colour: 'green',
      look: { fit: ['home'], pad: 30 }, draw: { home: [0, 1] },
      text: ['Avanti West Coast trains take about 2 hours 30 minutes at their fastest. The race has moved on to Wales by now, so this should be an ordinary Sunday.'],
      links: [['Bikes on Avanti trains', 'https://www.avantiwestcoast.co.uk/onboard/travel-advice/bikes']],
    },
    {
      type: 'home', kicker: 'To be decided', title: 'Which way home?', text: ['Tap one to see the case for it.'],
      options: [
        { name: 'Sunday train', text: 'Lancaster to Euston on Sunday afternoon.', good: 'Home the same day, and the station is on our route.', bad: 'Bike spaces need reserving and there are only a few on each train. Book as soon as tickets go on sale.' },
        { name: 'Stay a night', text: 'Another night by the bay, and the train on Monday.', good: 'More choice of trains, and a proper day at the seaside.', bad: 'Needs Monday off work.' },
        { name: 'One-way van', text: 'Hire a van in Lancaster for the bikes and the bags.', good: 'No bike reservations at all.', bad: 'Costs more, someone has to drive, and one-way hire needs checking.' },
      ],
    },
    {
      type: 'hills', kicker: 'Try it', title: 'Feel the hills', lines: ['day1', 'day2', 'day2b', 'day3', 'race'],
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
      share: 'Three days by bike from York to Morecambe Bay, with the Tour de France in the middle. Are you in?',
      days: [
        { day: 'Friday', step: 'train', text: 'Train to York. Ride about 122 km over Greenhow Hill to camp at Little Stainforth, near Settle.' },
        { day: 'Saturday', step: 'to-the-race', text: 'Ride about 53 km to Jubilee Tower and watch Stage 2. Then about 26 km down to camp on Morecambe Bay.' },
        { day: 'Sunday', step: 'finish', text: 'Ride 8 km along the bay to the finish at Morecambe, then 6 km to Lancaster for the train.' },
      ],
    },
    {
      type: 'credits',
      text: [
        'Our bike line follows the villages and roads in the published Way of the Roses guides, from York to the Crook o\'Lune. It isn\'t the official GPX, so follow the signs on the day. The race line follows the published roads. Train lines are simplified.',
        'Distances and heights for our rides are measured from the map. Campsite prices and dates were checked in December 2026.',
        'Roads © OpenStreetMap contributors and Overture Maps Foundation. Heights from Terrain Tiles by Mapzen, including data © Environment Agency copyright and database right 2015. Counties contain OS data © Crown copyright and database right 2015.',
      ],
      links: [
        ['Race climbs: Cyclingnews', 'https://www.cyclingnews.com/pro-cycling/racing/tour-de-france-2027-route-the-complete-stage-by-stage-guide/'],
        ['Race roads: Hedgehog Cycling', 'https://hedgehogcycling.co.uk/stage-2-tour-de-france-2027.html'],
        ['Our route: Hedgehog Cycling', 'https://hedgehogcycling.co.uk/way-of-the-roses-route-stage-two.html'],
        ['The climb: Climbfinder', 'https://climbfinder.com/en/climbs/jubilee-tower-quernmore'],
      ],
    },
  ],
};
