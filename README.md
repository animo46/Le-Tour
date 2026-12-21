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
js/trip.js            The trip: the three lines (stage, bike, train) and the four places, with their text
js/bike-route.js      The bike route's points (generated from the Strava GPX by tools/gpx-to-route.mjs)
js/map-data.js        The map of southern England and Wales (generated, don't edit by hand)
tools/build-map.mjs   Cuts js/map-data.js from Triv-ia's UK map: npm run build-map, with the quiz repo
                      checked out next to this one
fonts/                Figtree (see LICENCES.txt)
CNAME                 tour.triv-ia.app
```

## Change the trip

Everything on the map is in `js/trip.js`. Points are `[latitude, longitude]`, and each line is drawn
through its points in order. Each part has a `kicker` (the small line above the title), `facts`
(a two-column table), `body` (paragraphs) and `links`.

The bike route comes from the Strava route's GPX export. To update it, export the GPX again and run
`node tools/gpx-to-route.mjs path/to/route.gpx`, which writes the thinned-out points to `js/bike-route.js`
(coordinates only: keep the GPX itself out of the repo, as it carries the athlete's name). The short `spurs`
on the bike route are the detours to the two campsites, drawn by hand.

A link to `#campsite`, `#garth`, `#caerphilly`, `#reading`, `#stage`, `#bike`, `#train` or `#plan` opens the page with
that part shown.

## Hosting

GitHub Pages, from the root of `main`. The custom domain needs a DNS record at the triv-ia.app DNS provider:
`CNAME  tour  animo46.github.io`. Then, in the repository's Settings > Pages, set the custom domain to
`tour.triv-ia.app` and tick "Enforce HTTPS" once the certificate is ready.
