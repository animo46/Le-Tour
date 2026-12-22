# Downloads the roads the two trips need from Overture Maps (OpenStreetMap data) into cache/
import os
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as fs, pyarrow.parquet as pq

RELEASE = '2026-12-16.0'
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cache')
os.makedirs(CACHE, exist_ok=True)

if __name__ == '__main__':
    data = ds.dataset(f'overturemaps-us-west-2/release/{RELEASE}/theme=transportation/type=segment/',
                      filesystem=fs.S3FileSystem(anonymous=True, region='us-west-2'), format='parquet')
    for name, (x0, y0, x1, y1) in {'north': (-3.3, 53.3, -0.95, 54.7), 'wales': (-3.75, 51.4, -3.0, 52.75)}.items():
        box = (pc.field('bbox', 'xmin') < x1) & (pc.field('bbox', 'xmax') > x0) & (pc.field('bbox', 'ymin') < y1) & (pc.field('bbox', 'ymax') > y0)
        roads = data.to_table(columns=['id', 'geometry', 'connectors', 'class', 'names'],
                              filter=box & (pc.field('subtype') == 'road') & (pc.field('class') != 'steps'))
        pq.write_table(roads, f'{CACHE}/{name}.parquet')
        print(name, roads.num_rows)
