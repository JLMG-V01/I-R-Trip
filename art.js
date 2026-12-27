/* The painted pictures live in img/. Body map and tree are drawn here. */
const SK='#e2a27c', SK2='#c98560';
const G=(t,s)=>`<g transform="${t}">${s}</g>`;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const E=(x,y,rx,ry,f,z='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${z}/>`;
const R=(x,y,w,h,f,r=0,z='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" ${z}/>`;

const sun=(x,y,r,c='#ffd34d')=>E(x,y,r*1.55,r*1.55,c,'opacity=".25"')+E(x,y,r,r,c);
const sky=(a,b,id)=>`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${R(-200,0,800,300,`url(#${id})`)}`;
const wide=(y,h,f)=>R(-200,y,800,h,f);


const im=(f,c='',x='')=>`<img src="img/${f}.webp" alt="" class="${c}" ${x} decoding="async">`;
const pic=(f,x,y,z)=>`<image href="img/${f}.webp" x="${x-z}" y="${y-z}" width="${2*z}" height="${z}" preserveAspectRatio="xMidYMax meet"/>`;
const scene=(i,y=30)=>im('scene/'+(i+1),'cover',`style="object-position:50% ${y}%"`);
const partySvg=()=>im('scene/11','cover','style="object-position:50% 40%"');
const portrait=k=>im('face/'+k,'cover');
const animal=k=>im('animal/'+k,'fit');
const polaroid=n=>im('selfie/'+(n+1),'photo');
const poseSvg=k=>im('pose/'+k,'fit');

/* Body map: front and back */
function bodySvg(){const f=(x,b)=>G(`translate(${x} 0)`,L('M-22 86L-39 128L-51 166M22 86L39 128L51 166','#e2a27c',15)+L('M-13 176V268M13 176V268','#e2a27c',19)+E(-14,280,10,6,'#d6936d')+E(14,280,10,6,'#d6936d')+P('M-24 78Q0 72 24 78Q32 82 29 96L22 140L25 178H-25L-22 140L-29 96Q-32 82-24 78Z','#e2a27c')+P('M-24 152H24L27 206H3L0 186L-3 206H-27Z','var(--p)')+R(-7,60,14,20,'#d6936d',5)+E(0,42,18,22,'#e2a27c')+(b?P('M-19 46C-24 12 24 12 19 46Q20 60 14 66H-14Q-20 60-19 46Z','#cbb88c')+L('M0 84V150','#c98560',2,'stroke-dasharray="1 7"')+L('M-14 94Q-8 108-14 116M14 94Q8 108 14 116','#c98560',1.500):P('M-19 40C-24 12 24 12 19 40Q10 26 0 26Q-10 26-19 40Z','#cbb88c')+E(-7,42,2,2.500,'#3a261b')+E(7,42,2,2.500,'#3a261b')+L('M-6 52q6 5 12 0','#a8453f',2)));
 return `<svg id="body" viewBox="0 0 300 312" role="img" aria-label="A body from the front and from the back">${f(75)}${f(225,1)}<g fill="currentColor" font-size="13" text-anchor="middle"><text x="75" y="306">front</text><text x="225" y="306">back</text></g><g id="hits"></g></svg>`}

/* The banyan: grows with every finished lesson (0..60), animals move in */
function banyan(n,animals=[]){let s=sky('#bfe9f5','#f6fbe4','sb')+sun(330,48,18)+wide(236,70,'#8cc665')+wide(236,5,'#74b152');
 const t=Math.min(1,n/60),w=30+150*t,cx=195,top=190-112*t;
 const cl=[[0,0,1],[-.5,.14,.75],[.5,.14,.75],[-.88,.34,.55],[.88,.34,.55],[-.25,-.2,.7],[.28,-.18,.7]];
 for(const[a,b,c]of cl)s+=E(cx+a*w,top+b*70+6,w*.46*c+12,26*c+16*t+8,'#2c7a45');
 s+=P(`M${cx-6-12*t} 244Q${cx-4-6*t} ${214-40*t} ${cx-6-8*t} ${top+14}H${cx+6+8*t}Q${cx+4+6*t} ${214-40*t} ${cx+6+12*t} 244Z`,'#8a6242');
 const roots=Math.floor(n/3);for(let i=0;i<roots;i++){const side=i%2?1:-1,k=Math.floor(i/2)+1,x=cx+side*(14*t+k*(w*.95)/11),len=i<roots-3?242:210+((i*17)%20);s+=L(`M${x} ${top+22}Q${x+side*3} ${(top+len)/2} ${x} ${len}`,i%3?'#9a7250':'#83593a',2+((i*7)%3)+(i<8?2*t:0))}
 for(const[a,b,c]of cl)s+=E(cx+a*w-4,top+b*70-2,w*.42*c+10,22*c+12*t+6,b<0?'#5cb35e':'#469f55');
 for(let i=0;i<n;i++){const a=(i*137.500)%360*Math.PI/180,r=Math.sqrt((i+.5)/60);s+=E(cx+Math.cos(a)*r*w*.98,top+4+Math.sin(a)*r*(18+16*t),3.200,2,i%7===3?'#ffb31a':'#8fd07a')}
 if(n>=6)s+=pic('pose/wave',cx-w*.6-6,264,64)+pic('pose/rudi',cx+w*.62+14,266,75);
 const spots=[[.35,-34],[-.2,-66],[0,250],[-.75,-8],[.72,26],[.86,240],[-.9,240],[-.42,24],[.1,-40],[-.3,236]];
 animals.forEach(k=>{const i=CH.findIndex(c=>c.animal[1]===k),[a,b]=spots[i],g=b>100,z=g?(k==='elephant'?56:44):30;s+=pic('animal/'+k,cx+a*w,g?b+24:top+b+16,z)});
 return `<svg viewBox="0 0 390 290" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Your banyan tree with ${n} leaves">${s}</svg>`}

