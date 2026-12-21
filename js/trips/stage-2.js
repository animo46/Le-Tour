// Stage 2 trip: train to Preston, ride over the Bowland climbs to camp at Clitheroe, watch on Waddington Fell,
// then ride the end of the stage route to Liverpool. What's drawn on the map and what each part says when tapped.
// Points are [latitude, longitude]. Lines are drawn through every point in order.

const DATES = {
  friday: 'Friday 2 July 2027',
  saturday: 'Saturday 3 July 2027',
  sunday: 'Sunday 4 July 2027',
};

const PLAN = {
  title: 'The plan',
  kicker: '2 to 4 July 2027',
  body: [
    'Three days, two nights, one stage of the Tour de France, in the Forest of Bowland.',
  ],
  days: [
    { day: DATES.friday, text: 'Train from London Euston to Preston in the morning. Ride about 75 km north through Garstang, then over the stage\'s own climbs: Jubilee Tower, the Trough of Bowland and Waddington Fell. Camp by the River Ribble at Clitheroe.' },
    { day: DATES.saturday, text: 'Ride about 6 km up Waddington Fell, the steepest climb of Stage 2, and watch the race come over the top. Back to the same campsite for a second night, with Clitheroe\'s pubs a short walk away.' },
    { day: DATES.sunday, text: 'Ride about 105 km along the end of the stage route: Whalley, Blackburn, Belmont, Rivington, Chorley, Parbold and into Liverpool, finishing at the Royal Liver Building.' },
    {
      day: 'Getting home: to be decided',
      text: 'Sunday is the day after the stage, so the trains should be much quieter than on race day. The options:',
      options: [
        'Train from Liverpool Lime Street to London Euston, with bike spaces booked as soon as tickets go on sale, usually about 12 weeks ahead.',
        'If Liverpool is too long a ride, train home from Wigan North Western or Preston instead.',
      ],
    },
  ],
};

const ROUTES = [
  {
    id: 'stage',
    kind: 'stage',
    name: 'Tour de France Stage 2',
    kicker: DATES.saturday,
    facts: [['Distance', '223 km'], ['Climbing', 'About 3,000 m'], ['Start', 'Keswick'], ['Finish', 'Liverpool']],
    body: [
      'From Keswick through the Lake District past Thirlmere, Grasmere and Windermere, down to Morecambe Bay and Lancaster, then over the Forest of Bowland and the West Pennine Moors to the finish by the Royal Liver Building in Liverpool.',
      'Five categorised climbs: Jubilee Tower (3.8 km at 6.1%), the Trough of Bowland (1.9 km at 5.2%), Waddington Fell (3.4 km at 6.4%, at km 112), Belmont (2 km at 4%) and Parbold (1.8 km at 5.6%, 40 km from the finish).',
      'The line on the map follows the published towns and climbs. The official road-by-road route is on letourgb.com.',
    ],
    links: [['Stage-by-stage guide on Cyclingnews', 'https://www.cyclingnews.com/pro-cycling/racing/tour-de-france-2027-route-the-complete-stage-by-stage-guide/']],
    ends: ['Keswick', 'Liverpool'],
    points: [
      [54.6000, -3.1340], // Keswick
      [54.5800, -3.0900], [54.5400, -3.0600], // Thirlmere
      [54.4590, -3.0240], // Grasmere
      [54.4470, -2.9800], // Rydal
      [54.4320, -2.9620], // Ambleside
      [54.3910, -2.9300], // Troutbeck Bridge
      [54.3630, -2.9180], // Bowness-on-Windermere
      [54.3300, -2.8700], // Winster
      [54.2690, -2.7760], // Levens Bridge
      [54.2380, -2.7740], // Heversham
      [54.2260, -2.7630], // Milnthorpe
      [54.2090, -2.7750], // Beetham
      [54.1230, -2.7660], // Carnforth
      [54.0980, -2.7960], // Bolton-le-Sands
      [54.0850, -2.8070], // Hest Bank
      [54.0720, -2.8600], // Morecambe (sprint)
      [54.0550, -2.8000], // Lancaster
      [54.0460, -2.7870], // Williamson Park
      [54.0300, -2.7400], // Quernmore
      [54.0160, -2.7100], // Côte de Jubilee Tower
      [53.9950, -2.6600], [53.9850, -2.6300], // Lee, Marshaw
      [53.9680, -2.5850], // Côte de Trough of Bowland
      [53.9550, -2.5500], [53.9450, -2.5190], // Dunsop Bridge
      [53.9460, -2.4570], // Newton-in-Bowland
      [53.9300, -2.4350], [53.9150, -2.4280], // Côte de Waddington Fell
      [53.8900, -2.4130], // Waddington
      [53.8710, -2.3930], // Clitheroe
      [53.8350, -2.3900], // Barrow
      [53.8220, -2.4080], // Whalley
      [53.8000, -2.4500], // Langho
      [53.7800, -2.4700], // Wilpshire
      [53.7480, -2.4830], // Blackburn
      [53.7290, -2.4900], // Ewood Park
      [53.7000, -2.5200], // Tockholes
      [53.6380, -2.4970], // Côte de Belmont
      [53.6250, -2.5550], // Rivington
      [53.6530, -2.6320], // Chorley
      [53.6630, -2.6770], // Euxton
      [53.6510, -2.7150], // Eccleston
      [53.5920, -2.7690], // Côte de Parbold
      [53.5780, -2.7220], // Appley Bridge
      [53.5410, -2.7250], // Upholland
      [53.4900, -2.7400], // Crank
      [53.4600, -2.7600], // Windle
      [53.4280, -2.8000], // Prescot
      [53.4100, -2.8400], // Huyton
      [53.4000, -2.8900], // Queens Drive
      [53.3850, -2.9200], // Penny Lane
      [53.3830, -2.9400], // Sefton Park
      [53.3940, -2.9750], // Parliament Street
      [53.4058, -2.9958], // Finish, Royal Liver Building
    ],
  },
  {
    id: 'bike',
    kind: 'bike',
    name: 'Bikepacking route',
    kicker: 'Friday 2 and Sunday 4 July 2027',
    facts: [['Day 1', 'About 75 km, Preston to Clitheroe'], ['Day 2', 'About 6 km each way to Waddington Fell'], ['Day 3', 'About 105 km, Clitheroe to Liverpool']],
    body: [
      'Day 1: Preston, Broughton, Garstang, Scorton and Quernmore, then the stage\'s climbs in the same order as the race: Jubilee Tower, the Trough of Bowland, Dunsop Bridge, Newton and Waddington Fell, down to Clitheroe.',
      'Day 3: the end of the stage route, through Whalley, Blackburn, Belmont, Rivington, Chorley and Parbold, and on through Upholland, Prescot and Penny Lane to the finish at the Royal Liver Building, then Lime Street station.',
      'The line on the map is a sketch through those towns, not a planned route yet.',
    ],
    points: [
      [53.7560, -2.7080], // Preston station
      [53.8000, -2.7200], // Broughton
      [53.8250, -2.7330], // Barton
      [53.8530, -2.7450], // Bilsborrow
      [53.9020, -2.7750], // Garstang
      [53.9280, -2.7600], // Scorton
      [53.9770, -2.7350], // Dolphinholme
      [54.0300, -2.7400], // Quernmore
      [54.0160, -2.7100], // Jubilee Tower
      [53.9950, -2.6600], [53.9850, -2.6300], // Lee, Marshaw
      [53.9680, -2.5850], // Trough of Bowland
      [53.9550, -2.5500], [53.9450, -2.5190], // Dunsop Bridge
      [53.9460, -2.4570], // Newton-in-Bowland
      [53.9300, -2.4350], [53.9150, -2.4280], // Waddington Fell
      [53.8900, -2.4130], // Waddington
      [53.86811, -2.41593], // Campsite
      [53.8710, -2.3930], // Clitheroe
      [53.8350, -2.3900], // Barrow
      [53.8220, -2.4080], // Whalley
      [53.8000, -2.4500], // Langho
      [53.7800, -2.4700], // Wilpshire
      [53.7480, -2.4830], // Blackburn
      [53.7000, -2.5200], // Tockholes
      [53.6380, -2.4970], // Belmont
      [53.6250, -2.5550], // Rivington
      [53.6530, -2.6320], // Chorley
      [53.6510, -2.7150], // Eccleston
      [53.5920, -2.7690], // Parbold
      [53.5780, -2.7220], // Appley Bridge
      [53.5410, -2.7250], // Upholland
      [53.4900, -2.7400], // Crank
      [53.4280, -2.8000], // Prescot
      [53.4100, -2.8400], // Huyton
      [53.3850, -2.9200], // Penny Lane
      [53.3940, -2.9750], // Parliament Street
      [53.4058, -2.9958], // Royal Liver Building
      [53.4074, -2.9776], // Lime Street
    ],
  },
  {
    id: 'train',
    kind: 'train',
    name: 'Train: Euston to Preston',
    kicker: `${DATES.friday}, morning`,
    facts: [['Journey', 'About 2 hours 10 minutes (direct)'], ['From', 'London Euston'], ['To', 'Preston']],
    body: [
      'Avanti West Coast runs direct trains from Euston to Preston, about 2 hours 10 minutes.',
      'Bikes go free, but Avanti trains need a bike reservation. Book the bike spaces with the tickets, as each train only has a few.',
    ],
    links: [['Bikes on Avanti trains', 'https://avantiwestcoast.co.uk/onboard/travel-advice/bikes']],
    ends: ['Euston', null],
    points: [
      [51.5282, -0.1337], // Euston
      [51.5520, -0.2970], // Wembley
      [51.6635, -0.3960], // Watford Junction
      [51.7420, -0.4910], // Hemel Hempstead
      [51.8000, -0.6220], // Tring
      [51.9160, -0.6770], // Leighton Buzzard
      [52.0340, -0.7740], // Milton Keynes
      [52.0660, -0.8080], // Wolverton
      [52.2350, -1.0800], // Weedon
      [52.3790, -1.2500], // Rugby
      [52.5260, -1.4640], // Nuneaton
      [52.5790, -1.5530], // Atherstone
      [52.6370, -1.6870], // Tamworth
      [52.6870, -1.8000], // Lichfield Trent Valley
      [52.7550, -1.9350], // Rugeley Trent Valley
      [52.8040, -2.1220], // Stafford
      [53.0890, -2.4330], // Crewe
      [53.3920, -2.5960], // Warrington Bank Quay
      [53.5430, -2.6330], // Wigan North Western
      [53.7560, -2.7080], // Preston
    ],
  },
];

const PLACES = [
  {
    id: 'preston',
    kind: 'start',
    symbol: 'S',
    label: 'Preston',
    labelSide: 'left',
    name: 'Preston',
    kicker: `Start: ${DATES.friday}`,
    at: [53.7560, -2.7080],
    body: [
      'Meet at Preston station on Friday morning, off the train from Euston.',
      'From here the route heads north to Garstang and into the Forest of Bowland.',
    ],
  },
  {
    id: 'clitheroe-camp',
    kind: 'camp',
    symbol: '△',
    label: 'Campsite',
    labelSide: 'right',
    name: 'Clitheroe Camping and Caravanning Club Site',
    kicker: `Camp: ${DATES.friday} and ${DATES.saturday}`,
    at: [53.86811, -2.41593],
    near: 'waddington-fell', // hidden on the map until zoomed in far enough to show both
    facts: [['Tent pitch', 'From about £11 a night per adult (members), more for non-members'], ['Open', '12 February to 23 October 2027'], ['Address', 'Edisford Road, Clitheroe BB7 3LA']],
    body: [
      'A big, well-equipped club site by the River Ribble, about 3 km from the top of the Waddington Fell descent and a 30 minute walk from Clitheroe town and its castle.',
      'Grass tent pitches, toilets, showers, washing machines and a shop. A pub is within a mile. Non-members can stay but pay more, so it may be worth one person joining the club.',
    ],
    links: [['Clitheroe club site', 'https://www.campingandcaravanningclub.co.uk/campsites/uk/lancashire/clitheroe/clitheroe-camping-and-caravanning-club-site/']],
  },
  {
    id: 'waddington-fell',
    kind: 'finish',
    symbol: '★',
    label: 'Waddington Fell',
    labelSide: 'above',
    name: 'Waddington Fell',
    kicker: `Watch: ${DATES.saturday}`,
    at: [53.9150, -2.4280],
    facts: [['Climb', '3.4 km at 6.4%, with steeper ramps'], ['In the race', 'Km 112 of 223'], ['From the campsite', 'About 6 km uphill']],
    body: [
      'The steepest climb of Stage 2, with several steep ramps up to a cattle grid at the top, 352 m up. The riders come up from Newton-in-Bowland and descend to Waddington on a road signed at 13%.',
      'Find a spot near the top on Saturday morning. Roads close well before the race comes through, so ride up early.',
    ],
  },
];

export const TRIP = {
  id: 'stage-2',
  stage: 2,
  tagline: 'Preston to the Forest of Bowland by bike, for Stage 2',
  fitWithout: ['train'], // the whole train line would shrink the rest: it runs off the bottom of the first view
  plan: PLAN,
  routes: ROUTES,
  places: PLACES,
};
