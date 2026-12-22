# Le Tour 2027: notes for Claude

A scrolling story for friends about two trips to see the Tour, on GitHub Pages at tour.triv-ia.app. Plain HTML, CSS and ES modules, with no
build step and no dependencies, like Triv-ia (github.com/animo46/quiz). Don't add a framework, bundler, map
library or npm package. `README.md` describes the structure; keep it up to date.

- Run the site with `npm run serve` (http://localhost:8000) and check it on a phone-sized viewport, in light
  and dark mode. Most people will open it on an iPhone from a link in a group chat.
- Each version of the trip lives in `js/trips/` (Stage 2 and Stage 3, switched with `?stage=`). The format is like a
  BBC long read: cards slide over a map that moves as you swipe, with a few things to play with between them. Keep it
  interesting but not busy. The permanent markers are only the start, the campsites, where we watch, and the finish;
  any other place name shows only while its card is on the screen.
- Stage 2 follows the Way of the Roses from east to west, from York.
- Look and feel follow Triv-ia: `css/base.css` tokens (black ink, 3px borders, square corners, Figtree),
  bold but clean. Write "and", never "&". Facts (prices, dates, distances) need a source; say where a line on
  the map is approximate.
- One feature or fix per branch and pull request, with a plain-English summary of what changed.
