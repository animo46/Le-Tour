# Le Tour 2027

A one-page trip map for Stage 3 of the 2027 Tour de France (Welshpool to Cardiff, Sunday 4 July 2027):
train from Paddington to Reading, bikepack to Caerphilly, camping near Chippenham and Caerphilly, and watch
the race from Caerphilly Mountain. Hosted at https://tour.triv-ia.app (GitHub Pages, `CNAME`).

Static site, the same approach as Triv-ia (https://github.com/animo46/quiz): plain HTML, CSS and ES modules,
no build step, no dependencies.

## Run locally

```
npm run serve
```

Then open http://localhost:8000. ES modules don't load over `file://`.

## Structure

```
index.html            The page: header, map, and the sheet that shows what was tapped
css/base.css          Design tokens and shared components, copied from Triv-ia
css/site.css          This page's layout, map colours and the sheet
js/app.js             Draws the map, pans and zooms it, and fills the sheet
js/trips/stage-3.js   The Stage 3 trip (Reading to Caerphilly): its lines, places and text
js/trips/stage-3-bike.js  Its bike route's points (generated from the Strava GPX by tools/gpx-to-route.mjs)
js/trips/stage-2.js   The Stage 2 trip (Preston to the Forest of Bowland), with sketched lines
js/map-data.js        The map of England and Wales (generated, don't edit by hand)
tools/build-map.mjs   Cuts js/map-data.js from Triv-ia's UK map: npm run build-map, with the quiz repo
                      checked out next to this one
fonts/                Figtree (see LICENCES.txt)
CNAME                 tour.triv-ia.app
```

## Change the trip

There are two versions of the trip, one for each stage, in `js/trips/`. The switch under the title links
to `?stage=2` or `?stage=3` (the default), and `js/app.js` picks the trip from that. Everything on the map
for one trip is in its file. Points are `[latitude, longitude]`, and each line is drawn
through its points in order. Each part has a `kicker` (the small line above the title), `facts`
(a two-column table), `body` (paragraphs) and `links`.

The bike route comes from the Strava route's GPX export. To update it, export the GPX again and run
`node tools/gpx-to-route.mjs path/to/route.gpx js/trips/stage-3-bike.js`, which writes the thinned-out points
(coordinates only: keep the GPX itself out of the repo, as it carries the athlete's name). The short `spurs`
on the bike route are the detours to the two campsites, drawn by hand.

A link to `#` and a part's id (for example `#campsite`, `#stage` or `#plan`) opens the page with that part shown;
add `?stage=2` before it for the Stage 2 trip (ids `#preston`, `#clitheroe-camp`, `#waddington-fell`).

## Hosting

GitHub Pages, from the root of `main`. The custom domain needs a DNS record at the triv-ia.app DNS provider:
`CNAME  tour  animo46.github.io`. Then, in the repository's Settings > Pages, set the custom domain to
`tour.triv-ia.app` and tick "Enforce HTTPS" once the certificate is ready.
