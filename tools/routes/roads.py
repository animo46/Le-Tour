# A road network from the fetched segments, and the shortest sensible way along it through a list of waypoints
import os
import pyarrow.parquet as pq, numpy as np, heapq, math, json, sys
from collections import defaultdict
BIKE=dict(motorway=99,trunk=4,primary=1.8,secondary=1.15,tertiary=1,unclassified=1,residential=1.05,living_street=1.1,service=1.4,track=1.8,cycleway=.85,path=1.6,footway=1.8,bridleway=1.8,pedestrian=1.6,unknown=1.8)
RACE=dict(motorway=99,trunk=1,primary=1,secondary=1.02,tertiary=1.05,unclassified=1.1,residential=1.2,living_street=2,service=4,unknown=4)
class G:
    def __init__(s,file,box,cost):
        T=pq.read_table(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cache',file))
        g=T['geometry'].to_pylist(); cl=T['class'].to_pylist(); con=T['connectors'].to_pylist(); nm=T['names'].to_pylist()
        x0,y0,x1,y1=box; s.pos={}; s.adj=defaultdict(list); s.names=defaultdict(list)
        for b,c,k,n in zip(g,cl,con,nm):
            f=cost.get(c)
            if f is None: continue
            p=np.frombuffer(b,'<f8',offset=9).reshape(-1,2)
            if p[0,0]<x0 or p[0,0]>x1 or p[0,1]<y0 or p[0,1]>y1: continue
            kx=math.cos(math.radians(p[0,1]))*111320
            d=np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0])*kx,np.diff(p[:,1])*111200))]; L=d[-1] or 1e-9
            nn=(n or {}).get('primary')
            for a,z in zip(k,k[1:]):
                da,dz=a['at']*L,z['at']*L
                mid=(d>da+.01)&(d<dz-.01)
                q=[(np.interp(da,d,p[:,0]),np.interp(da,d,p[:,1]))]+[tuple(v) for v in p[mid]]+[(np.interp(dz,d,p[:,0]),np.interp(dz,d,p[:,1]))]
                A,Z=a['connector_id'],z['connector_id']; s.pos[A]=q[0]; s.pos[Z]=q[-1]
                e=(q,dz-da,nn,c); s.adj[A].append((Z,(dz-da)*f,e,0)); s.adj[Z].append((A,(dz-da)*f,e,1))
        seen={};best=[]
        for a in s.adj:
            if a in seen: continue
            st=[a];seen[a]=1;comp=[a]
            while st:
                for e in s.adj[st.pop()]:
                    if e[0] not in seen: seen[e[0]]=1;st.append(e[0]);comp.append(e[0])
            if len(comp)>len(best): best=comp
        s.ids=best; s.xy=np.array([s.pos[i] for i in s.ids])
    def near(s,lat,lon,name=None):
        d=np.hypot((s.xy[:,0]-lon)*.59,s.xy[:,1]-lat); o=np.argsort(d)[:4000]
        for i in o:
            if s.adj[s.ids[i]] and (name is None or any(e[2][2]==name for e in s.adj[s.ids[i]])): return s.ids[i],d[i]*111.2
        raise Exception(('none',lat,lon,name))
    def path(s,a,b):
        bx,by=s.pos[b]; h=lambda n:.85*111200*math.hypot((s.pos[n][0]-bx)*.58,s.pos[n][1]-by)
        D={a:0};P={};Q=[(h(a),a)];done=set()
        while Q:
            _,u=heapq.heappop(Q)
            if u==b: break
            if u in done: continue
            done.add(u)
            for v,w,e,r in s.adj[u]:
                nd=D[u]+w
                if nd<D.get(v,1e18): D[v]=nd;P[v]=(u,e,r);heapq.heappush(Q,(nd+h(v),v))
        else: raise Exception('no path')
        out=[];u=b
        while u!=a:
            p,e,r=P[u];out.append((e[0][::-1] if r else e[0],e[1],e[2],e[3]));u=p
        return out[::-1]
def run(g,wps,verbose=True):
    pts=[];km=0;marks=[];prev=None
    for w in wps:
        n,off=g.near(w[1],w[2],w[3] if len(w)>3 else None)
        if prev:
            leg=g.path(prev,n);names=[];l=0
            for q,d,nm,c in leg:
                l+=d
                if not names or names[-1][0]!=(nm or c): names.append([nm or c,0])
                names[-1][1]+=d
                pts+=q[1:] if pts else q
            km+=l/1000
            sl=math.dist((g.pos[prev][0]*.587,g.pos[prev][1]),(g.pos[n][0]*.587,g.pos[n][1]))*111.2
            if verbose: print(f"-> {w[0]:18} +{l/1000:5.1f} ({sl:.1f}) = {km:6.1f} off {off*1000:.0f}m | "+', '.join(f'{a} {b/1000:.1f}' for a,b in names if b>250))
        prev=n;marks.append([w[0],round(km,2)])
    out=[]
    for p in pts:
        if out and p==out[-1]: continue
        if len(out)>1 and p==out[-2]: out.pop(); continue
        out.append(p)
    return out,marks,km
