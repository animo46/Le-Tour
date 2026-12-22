# Hill shading for the map: a grey picture where 128 is flat, darker is shade and lighter is sunlit slope.
# js/map.js turns it into see-through black and white. It uses the map's projection (js/map-data.js).
from heights import *
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
R=math.pi/180;LON0,LAT0=-3,55;SC=9137.150449521234;MX=-0.05567304012980502;MY=-0.10564823305096206
def proj(lat,lon):
    l=(lon-LON0)*R;p=lat*R;s0,c0=math.sin(LAT0*R),math.cos(LAT0*R)
    k=np.sqrt(2/(1+s0*np.sin(p)+c0*np.cos(p)*np.cos(l)))
    return (k*np.cos(p)*np.sin(l)-MX)*SC,(-k*(c0*np.sin(p)-s0*np.cos(p)*np.cos(l))-MY)*SC
def inv(X,Y):
    x=X/SC+MX;y=-(Y/SC+MY);r=np.hypot(x,y);c=2*np.arcsin(r/2);s0,c0=math.sin(LAT0*R),math.cos(LAT0*R)
    lat=np.arcsin(np.cos(c)*s0+y*np.sin(c)*c0/np.where(r==0,1,r));lon=LON0*R+np.arctan2(x*np.sin(c),r*c0*np.cos(c)-y*s0*np.sin(c))
    return lat/R,lon/R
def relief(name,la0,la1,lo0,lo1,ppu=11,z=11):
    c=[proj(np.array(a),np.array(o)) for a in(la0,la1) for o in(lo0,lo1,-3)]
    x0,x1=min(v[0] for v in c),max(v[0] for v in c);y0,y1=min(v[1] for v in c),max(v[1] for v in c)
    x0,y0,x1,y1=[int(round(v)) for v in(x0,y0,x1,y1)]
    X,Y=np.meshgrid(np.arange((x1-x0)*ppu)/ppu+x0+.5/ppu,np.arange((y1-y0)*ppu)/ppu+y0+.5/ppu)
    la,lo=inv(X,Y);e=sample(la,lo,z)
    m=697/ppu; gy,gx=np.gradient(np.maximum(e,0)*3.2/m)
    n=np.sqrt(gx**2+gy**2+1);az,al=math.radians(315),math.radians(45)
    # light from the north-west: x east, y south
    s=((gx*math.cos(al)*.7071+gy*math.cos(al)*.7071)+math.sin(al))/n - math.sin(al)
    a=np.where(s<0,np.minimum(-s*.62,.5),np.minimum(s*.8,.55))
    # fade out at the edges
    H,W=a.shape;f=np.minimum.reduce([np.arange(W)[None,:].repeat(H,0),np.arange(W)[::-1][None,:].repeat(H,0),np.arange(H)[:,None].repeat(W,1),np.arange(H)[::-1][:,None].repeat(W,1)])/(12*ppu)
    a=a*np.clip(f,0,1)
    im=np.clip(128+np.where(s<0,-a,a)*200,0,255).astype(np.uint8)
    Image.fromarray(im).save(f'{ROOT}/images/relief-{name}.webp',quality=34,method=6)
    print(name,[x0,y0,x1,y1],W,H,os.path.getsize(f'{ROOT}/images/relief-{name}.webp')//1024,'KB')
if __name__=='__main__':
    relief('stage-2',53.3,54.75,-3.6,-0.75); relief('stage-3',51.15,52.8,-3.95,-0.6)
