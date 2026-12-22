# Route and relief tools

These make the generated files the story uses: `js/trips/stage-2-lines.js`, `js/trips/stage-3-lines.js`,
`js/water-data.js`, `images/relief-stage-2.webp`, `images/relief-stage-3.webp`. The site itself never runs them.

```
pip install pyarrow numpy pillow
python3 tools/routes/fetch_roads.py      # about 1.5 million road segments, into tools/routes/cache (not committed)
python3 tools/routes/build_lines.py      # joins the waypoints below along real roads, and adds heights
python3 tools/routes/build_water.py      # the main rivers and lakes
python3 tools/routes/build_relief.py     # the hill shading, in the map's projection
```

- Roads: Overture Maps transportation theme, which is OpenStreetMap data (ODbL). The release name is in
  `fetch_roads.py`; old releases are deleted after a while, so use the newest one.
- Heights: Terrain Tiles on AWS (Mapzen terrarium tiles, zoom 12 for profiles and 11 for shading).
- The Way of the Roses waypoints in `build_lines.py` follow the villages and roads in Hedgehog Cycling's route
  guide, ridden the other way. It isn't the official GPX. To use one, turn it into points for each day there.
- The race waypoints follow Hedgehog Cycling's road list for each stage.
- Stage 3's bike route is the Strava route in `js/trips/stage-3-bike.js`.
