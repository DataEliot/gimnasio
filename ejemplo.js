// Datos de ejemplo inventados: unos 14 meses de empuje, tirón y pierna que terminan siempre hace dos días.
// Se generan al vuelo, no se guardan y no salen de nadie real.
const EJEMPLO=()=>{
 let z=20261;const rnd=()=>{z=z+0x6D2B79F5|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=l=>l[rnd()*l.length|0];
 const M={'m-ej1':['w129','Technogym','Asiento 4'],'m-ej2':['w129','Hammer Strength','Asiento 3'],'m-ej3':['w1773','Hammer Strength',''],'m-ej4':['w1725','Technogym','Pecho en 2'],'m-ej5':['w371','Gym80','Respaldo 3'],'m-ej6':['w369','Technogym',''],'m-ej7':['w543','Matrix','Asiento 5']};
 // ejercicio, máquinas, peso inicial, escalón, repeticiones
 const P={E:[['w129',['m-ej1','m-ej2'],35,2.5,10],['w1773',['m-ej3'],25,2.5,9],['w543',['m-ej7'],20,2.5,9],['w1654',[null],20,2.5,12],['w926',[null],30,2.5,11],['e955',[null],15,1.25,11]],
  T:[['w1725',['m-ej4'],40,2.5,10],['jalon-pecho',[null],40,2.5,9],['w1117',[null],35,2.5,10],['e962',[null],15,1.25,10],['w2020',[null],15,2.5,9],['e966',[null],12.5,1.25,11]],
  P:[['w371',['m-ej5'],90,5,10],['w369',['m-ej6'],35,2.5,11],['e468',[null],25,2.5,10],['e477',[null],15,2.5,10],['w1748',[null],40,2.5,13],['w2015',[null],30,2.5,13]]},N={E:'Empuje',T:'Tirón',P:'Pierna'};
 const D={settings:{goal:3}};for(const k in M)D[k]={ex:M[k][0],n:M[k][1],note:M[k][2],gym:'',u:'kg'};
 const day=864e5,now=new Date;now.setHours(0,0,0,0);const T=[];for(let d=2;d<425;d+=pick([1,2,2,3,3,3,4])){if(d>130&&d<146)d=146;T.push(d)}T.reverse();
 T.forEach((d,n)=>{const k='ETP'[n%3],s=new Date(now-d*day),we=s.getDay()%6===0;s.setHours(we?10+rnd()*3:17+rnd()*4,rnd()*60);const f=1-Math.exp(-n/70),off=rnd()<.12?-.06:0,L=P[k].filter((_,i)=>i<4||rnd()<.75);
  const i=L.map(([e,ms,b,st,r0],x)=>{const m=ms[ms.length>1&&(n/3|0)%4===3?1:0],kg=Math.max(st,Math.round(b*(m==='m-ej2'?.85:1)*(1+.62*f+off+(rnd()-.5)*.05)/st)*st),sets=x<2?4:3;return{e,m,s:Array.from({length:sets},(_,j)=>({t:x===0&&j===0?'w':'n',kg:x===0&&j===0?Math.round(kg*.55/st)*st:kg,r:Math.max(5,r0-(j>1?j-1:0)+(rnd()*3|0)-1),p:x===0&&j===0?null:Math.min(10,7.5+j*.5+(rnd()<.4?.5:0)),ok:true}))}});
  D['w-ej'+n]={n:N[k],s:+s,f:+s+(52+rnd()*28)*6e4,no:'',i}});
 for(let j=0;j<14;j++)D['b-ej'+j]={d:+now-(4+j*30)*day,kg:Math.round((74.5+j*.28+(rnd()-.5)*.6)*10)/10,ci:Math.round(82+j*.3)};
 return D};
