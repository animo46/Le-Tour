# Heights in metres from the Terrain Tiles on AWS, downloaded once into cache/tiles
import numpy as np, io, math, os, urllib.request, concurrent.futures as cf
from PIL import Image
TILES = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cache', 'tiles')
os.makedirs(TILES, exist_ok=True)
def tile(z,x,y):
    f=f'{TILES}/{z}_{x}_{y}.png'
    if not os.path.exists(f):
        for k in range(4):
            try: b=urllib.request.urlopen(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png',timeout=30).read();break
            except Exception as e: err=e
        else: raise err
        open(f,'wb').write(b)
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    return a[...,0]*256+a[...,1]+a[...,2]/256-32768
def merc(lat,lon,z):
    n=256*2**z; lat=np.radians(lat)
    return (np.asarray(lon)+180)/360*n,(1-np.log(np.tan(lat)+1/np.cos(lat))/np.pi)/2*n
def sample(lat,lon,z=12):
    x,y=merc(np.asarray(lat),np.asarray(lon),z); x-=.5;y-=.5
    xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi
    need={((a+i)//256,(b+j)//256) for i in(0,1) for j in(0,1) for a,b in set(zip(xi.ravel()//8*8,yi.ravel()//8*8))}
    need|={((a+i)//256,(b+j)//256) for i in(0,1) for j in(0,1) for a,b in zip(xi.ravel(),yi.ravel())} if xi.size<200000 else set()
    if xi.size>=200000:
        need={(i,j) for i in range(xi.min()//256,(xi.max()+1)//256+1) for j in range(yi.min()//256,(yi.max()+1)//256+1)}
    with cf.ThreadPoolExecutor(16) as ex: T=dict(zip(need,ex.map(lambda k:tile(z,*k),need)))
    if xi.size>=200000:
        x0,y0=min(k[0] for k in need),min(k[1] for k in need);x1,y1=max(k[0] for k in need),max(k[1] for k in need)
        M=np.block([[T[(i,j)] for i in range(x0,x1+1)] for j in range(y0,y1+1)])
        g=lambda a,b:M[b-y0*256,a-x0*256]
    else: g=np.vectorize(lambda a,b:T[(a//256,b//256)][b%256,a%256])
    return (g(xi,yi)*(1-fx)+g(xi+1,yi)*fx)*(1-fy)+(g(xi,yi+1)*(1-fx)+g(xi+1,yi+1)*fx)*fy
