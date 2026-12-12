// RELAX v0.2 analytical screening; Node.js, no dependencies. All new dimensions TEST_ONLY.
function run(){
 const D=Math.PI/180, round=n=>+n.toFixed(3);
 const range=(a,b,s)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>a+i*s);
 const angles=range(100,160,.1), eyeSamples=[550,650,750], reach=[], trayRaw=[], mechRaw=[];
 const config={eyeOffset:100,screenDistance:650,downGazeDeg:15,vesaOffset:50,screenWidth:620,screenHeight:360,screenThickness:60,postOld:[215,-430],postNew:[480,-400],postRadius:30,trayPivotY:-330,trayLength:600,trayWidth:225,elbowRadius:250,elbowToTrayRear:150,structuralGapTarget:15,armReachTarget:900,baseWidth:650,baseLength:1400,backLength:700};
 for(const a of angles)for(const e of eyeSamples){const t=a*D,gx=Math.sin((a-15)*D),gz=-Math.cos((a-15)*D),ex=e*Math.cos(t)+100*Math.sin(t),ez=e*Math.sin(t)-100*Math.cos(t),cx=ex+650*gx,cz=ez+650*gz,vx=cx+50*gx,vz=cz+50*gz;
  reach.push({a,e,ex,ez,cx,cz,vx,vz,oldReach:Math.hypot(vx-215,430),newReach:Math.hypot(vx-480,400),tilt:a-105});}
 const stat=(arr,k)=>[round(Math.min(...arr.map(x=>x[k]))),round(Math.max(...arr.map(x=>x[k])))];
 const selected=reach.filter(o=>o.e===650&&Math.round(o.a)%10===0&&Math.abs(o.a-Math.round(o.a))<1e-8).map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,round(v)])));
 const monitor={samples:reach.length,centerX:stat(reach,"cx"),centerZ:stat(reach,"cz"),vesaX:stat(reach,"vx"),vesaZ:stat(reach,"vz"),oldReach:stat(reach,"oldReach"),newReach:stat(reach,"newReach"),newReachWork:stat(reach.filter(o=>o.a<=120),"newReach"),tilt:stat(reach,"tilt"),yaw350:round(Math.atan2(350,650)/D),yaw450:round(Math.atan2(450,650)/D),selected};
 monitor.minScreenNormalDistance=round(100+650*Math.cos(15*D)-180*Math.sin(15*D)-30*Math.cos(15*D));
 const tray={};for(const [id,p] of [["old",config.postOld],["new",config.postNew]]){let min=Infinity,at=null,collisions=0,n=0;for(const a of range(100,160,1)){const px=250*Math.cos(a*D)-150,py=-330;for(const w of range(0,90,1)){const t=-w*D,dx=p[0]-px,dy=p[1]-py,xx=dx*Math.cos(t)+dy*Math.sin(t),yy=-dx*Math.sin(t)+dy*Math.cos(t);const qx=Math.max(0,-xx,xx-600),qy=Math.max(0,Math.abs(yy)-112.5),gap=Math.hypot(qx,qy)-30;if(gap<min){min=gap;at=[a,w];}if(gap<0)collisions++;n++;trayRaw.push({id,a,w,gap});}}tray[id]={samples:n,collisionSamples:collisions,minGap:round(min),at};}
 tray.continuousNewXGap=round(480-30-(250*Math.cos(100*D)-150+Math.hypot(600,112.5)));
 const elbow={fullX:round(250*(Math.cos(100*D)-Math.cos(160*D))),fullZ:round(250*(Math.sin(100*D)-Math.sin(160*D))),workX:round(250*(Math.cos(100*D)-Math.cos(120*D))),workZ:round(250*(Math.sin(100*D)-Math.sin(120*D)))};
 const mechanisms={};for(const [id,A,r,floor] of [["G",[-350,-220],250,-300],["E0",[550,-80],-220,-300],["E1",[725,-90],-305,-350]]){const data=[];for(const a of angles){const t=a*D,bx=r*Math.cos(t),bz=r*Math.sin(t),dx=bx-A[0],dz=bz-A[1],L=Math.hypot(dx,dz),p=-(bx*dz-bz*dx)/L,M=-9.81*25.3*Math.cos(t),F=M/(p/1000);data.push({a,L,p,F,floorGap:Math.min(A[1],bz)-floor-25,upperGap:id==="G"?null:-70-Math.max(A[1],bz)});}const L=stat(data,"L"),F=stat(data,"F");mechanisms[id]={A,r,floor,samples:data.length,L,F,minP:stat(data,"p")[0],stroke:round(L[1]-L[0]),forceWithIllustrativeFactor:round(F[1]*1.5),minFloorGap:stat(data,"floorGap")[0],minUpperGap:id==="G"?null:stat(data,"upperGap")[0],LA10Stroke300Reserve:id==="E1"?[round(L[0]-428),round(728-L[1])]:null};mechRaw.push(...data.map(x=>({id,...x})));}
 const stability=[];for(const occupied of [false,true])for(const y of [0,800])for(const a of [100,130,160]){const t=a*D,m=[[30,550,0],[8,350*Math.cos(t),0],[10,215,y],...(occupied?[[75,300*Math.cos(t),0],[45,400,0]]:[])],mass=m.reduce((s,p)=>s+p[0],0),x=m.reduce((s,p)=>s+p[0]*p[1],0)/mass,yy=m.reduce((s,p)=>s+p[0]*p[2],0)/mass;stability.push({occupied,y,a,x:round(x),yy:round(yy),sideMoment:round(mass*9.81*(350-Math.abs(yy))/1000),rearMoment:round(mass*9.81*(x+150)/1000)});}
 const summary={status:"TEST_ONLY",config,monitor,tray,elbow,mechanisms,stability,emptyParkExternalMoment:150,screenAndArmMassExample:10,monitorMomentAt900mm:88.29,limitations:["No native CAD; no measured body; no real monitor arm geometry; no dynamics or fatigue.","Tray is a conservative rectangle, rear center pivot assumed; no arm joint, screen, joystick or body swept solid checks.","Stability uses hypothetical masses, contacts and parked monitor center, not new design dimensions.","E1 capsule radius 25 mm excludes motor housing and mounting clevis."]};
 return {summary,reach,trayRaw,mechRaw};
}
const r=run();
const fs=require("node:fs");
const dir=process.argv[2]||"relax-v02-output"; fs.mkdirSync(dir,{recursive:true});
const csv=(rows)=>{const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(x=>keys.map(k=>x[k]===null?"":typeof x[k]==="number"?x[k].toFixed(6):x[k]).join(",")).join("\n")+"\n";};
fs.writeFileSync(dir+"/summary.json",JSON.stringify(r.summary,null,2)+"\n");
for(const key of ["reach","trayRaw","mechRaw"])fs.writeFileSync(dir+"/"+key+".csv",csv(r[key]));
console.log(JSON.stringify(r.summary,null,2));
