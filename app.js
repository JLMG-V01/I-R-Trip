/* Saved on this phone only, under this key. Keep the key and the ids when changing the app. */
const KEY='isa-kolkata-v1';
const FRESH={done:{},srs:{},star:{},own:[],diary:{},miss:{},chk:{},my:{},rudi:{},draft:{},days:[],ch:0,start:null,voice:'',sound:true,hello:false,party:false};
let S={...FRESH},saveOK=true;
try{S={...FRESH,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){saveOK=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saveOK=true}catch(e){saveOK=false}};
const $=(q,e=document)=>e.querySelector(q), $$=(q,e=document)=>[...e.querySelectorAll(q)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const one=a=>a[Math.random()*a.length|0];

/* dates */
const D=(y,m,d)=>new Date(y,m,d), T0=D(...TRIP.start), TV=D(...TRIP.village), TE=D(...TRIP.end), BD=D(2027,2,6);
const mid=(d=new Date)=>D(d.getFullYear(),d.getMonth(),d.getDate());
const diff=(a,b)=>Math.round((a-b)/864e5), dayNo=()=>diff(mid(),D(2026,0,1));
const nice=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
const iso=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
if(!S.start){S.start=dayNo();save()}

/* Recorded clips (voice.js: "voice|text" -> file). The phone's own voice is only the backup, for own phrases. */
const RV={doc:'C',driver:'D',cook:'C',aunt:'C',patient1:'C',patient2:'D',patient3:'C',trainee:'D',girl:'C',fisher:'D'};
const clip=(t,v='A')=>typeof CLIP==='object'&&(CLIP[v+'|'+t]||CLIP['A|'+t]);
const au=new Audio();au.preload='auto';let auN=0;
function hush(){auN++;au.pause();if(syn)try{syn.cancel()}catch(e){}}
const packs={};const pack=i=>packs[i]??=fetch('audio/'+(i+1)+'.mp3').then(r=>{if(!r.ok)throw Error('sound');return r.arrayBuffer()}).catch(e=>{packs[i]=null;throw e});
const warm=c=>{[c,10].forEach(i=>pack(i).catch(()=>{}))};
/* Phones only play sound after a touch: the first touch unlocks the one player that everything uses. */
const SILENT='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';let open1=false,urlN='';
document.addEventListener('click',()=>{if(open1)return;open1=true;au.src=SILENT;const p=au.play();if(p)p.catch(()=>{open1=false})},true);
/* voice: the phone's own voices, Indian English first */
const syn=window.speechSynthesis;let voices=[];
const loadV=()=>{voices=syn?syn.getVoices():[];const s=$('#voice');if(s)s.innerHTML=voiceOpts()};
if(syn){loadV();try{syn.addEventListener('voiceschanged',loadV)}catch(e){syn.onvoiceschanged=loadV}}
const lang=v=>v.lang.replace('_','-');
const enV=()=>voices.filter(v=>/^en/i.test(v.lang)).sort((a,b)=>rank(a)-rank(b));
const rank=v=>({'en-IN':0,'en-GB':1,'en-IE':2,'en-AU':3,'en-US':4}[lang(v)]??5);
const voiceOpts=()=>`<option value="">Automatic (Indian English first)</option>`+enV().slice(0,30).map(v=>`<option value="${esc(v.voiceURI)}" ${S.voice===v.voiceURI?'selected':''}>${esc(v.name)} (${esc(lang(v))})</option>`).join('');
const bnV=()=>voices.find(v=>/^bn/i.test(v.lang));
const clean=t=>t.replace(/\([^)]*\)/g,'').replace(/…/g,'.').replace(/“|”/g,'').trim();
let keep=null;
/* Single vocabulary words use the phone's voice; their recordings are only used if the phone cannot speak. */
const isWord=t=>CH.some(c=>c.words.some(w=>w[0]===t));
function speak(t,o={}){const f=o.lang||(syn&&isWord(t))?0:clip(t,o.v);hush();if(!f)return sayPhone(t,o.slow?.55:.88,o.lang);const n=auN;
 pack(f[0]).then(b=>{if(n!==auN)return;if(urlN)URL.revokeObjectURL(urlN);urlN=URL.createObjectURL(new Blob([b.slice(f[1],f[1]+f[2])],{type:'audio/mpeg'}));au.src=urlN;au.defaultPlaybackRate=au.playbackRate=o.slow?.7:1;au.preservesPitch=au.webkitPreservesPitch=true;return au.play()})
 .catch(e=>{if(n!==auN||e.name==='AbortError')return;if(e.name==='NotAllowedError'){if(o.tap)toast('Tap once more to listen.')}else if(syn)sayPhone(t,o.slow?.55:.88);else if(o.tap)toast('No sound right now. Are you online?')})}
function sayPhone(t,rate,l){if(!syn)return;try{syn.cancel();const u=new SpeechSynthesisUtterance(clean(t));const v=l==='bn'?bnV():voices.find(v=>v.voiceURI===S.voice)||enV()[0];if(v)u.voice=v;u.lang=v?lang(v):l==='bn'?'bn-IN':'en-IN';u.rate=rate;keep=u;syn.speak(u)}catch(e){}}
let ac;function ding(ok){if(!S.sound)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();(ok?[660,880]:[300,250]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.24)})}catch(e){}}

/* icons */
const ic=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const I={mute:ic('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/>'),play:ic('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'),slow:ic('<path d="M4 16c0-6 3-9 7-9s7 3 7 9z" fill="currentColor"/><path d="M18 13h2.500a1.500 1.500 0 0 1 0 3H3M7 16v3M15 16v3"/>'),
 star:ic('<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>'),x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),ok:ic('<path d="M5 13l4.500 4.500L19 7"/>','stroke-width="3"'),gear:ic('<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'),
 words:ic('<path d="M3 18l4.500-12L12 18M4.500 14h6"/><path d="M20 11v7M20 14.500a3 3 0 1 1-6 0a3 3 0 0 1 6 0z"/>'),say:ic('<path d="M4 5h16v11H11l-5 4v-4H4z"/>'),say2:ic('<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12.500h5"/>'),eye:ic('<path d="M2.500 12S6 5.500 12 5.500S21.500 12 21.500 12S18 18.500 12 18.500S2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),two:ic('<path d="M3 4h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3H9v-2"/>'),
 path:ic('<path d="M6 21c0-5 12-4 12-9S6 9 6 3"/><circle cx="6" cy="3" r="1.500" fill="currentColor"/><circle cx="6" cy="21" r="1.500" fill="currentColor"/>'),book:ic('<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1c3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'),bag:ic('<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V4h6v4M4 13h16"/>'),
 gift:ic('<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7.500 4S11 3 12 7c1-4 4-5 4.500-3S15 7 12 7z"/>'),plane:ic('<path d="M3 13l18-8-5 15-4-6z"/><path d="M12 14l4-4"/>'),phone:ic('<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>'),next:ic('<path d="M9 5l7 7-7 7"/>'),plus:ic('<path d="M12 5v14M5 12h14"/>'),wind:ic('<path d="M3 9h11a3 3 0 1 0-3-3M3 13h16a3 3 0 1 1-3 3M3 17h8"/>')};
const KIND={message:['Write to Rudi','say'],call:['Call Rudi','phone'],talk:['Talk to Rudi','two']};

const STOPS=[['Words','10 new words','words'],['Phrases 1','7 phrases to keep','say'],['Phrases 2','7 more phrases','say2'],['Good to know','Culture, traps, Bengali','eye'],['Role-play','','two'],['Chapter check','Unlock an animal and a photo','star']];
const nStops=CH.length*6;
const doneIn=c=>[0,1,2,3,4,5].filter(i=>S.done[c+'.'+i]).length;
const leaves=()=>Object.keys(S.done).length;
const animals=()=>CH.filter((c,i)=>S.done[i+'.5']).map(c=>c.animal[1]);
const nextStop=c=>[0,1,2,3,4,5].find(i=>!S.done[c+'.'+i]);
const dueBy=i=>{const s=S.start,e=diff(T0,D(2026,0,1))-5,t=Math.max(e-s,10);const d=D(2026,0,1);d.setDate(d.getDate()+Math.round(s+t*(i+1)/CH.length));return d};
const learned=()=>Object.keys(S.srs), due=()=>learned().filter(k=>S.srs[k][1]<=dayNo());
const item=k=>{const[c,r]=k.split('.'),n=+r.slice(1),C=CH[c];return C&&(r[0]==='w'?C.words[n]:C.phrases[n])};

let tab='path',seg='prep',filt='mine',cat=-1,find='';
function theme(c){const r=document.documentElement.style,C=CH[c];r.setProperty('--p',C.p);r.setProperty('--soft',C.soft);r.setProperty('--line',C.line);r.setProperty('--acc',C.acc)}

function board(){const n=new Date,dT=diff(T0,mid(n));
 if(dT>0){const ms=T0-n,h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60,p=x=>String(x).padStart(2,'0');return `<b>${Math.floor(ms/864e5)}</b><span>days to Kolkata<br><i>${p(h)} h ${p(m)} min ${p(s)} s</i></span>`}
 if(diff(mid(n),TE)>0)return `<b>✓</b><span>You did it!<br><i>Ashi, Kolkata</i></span>`;
 return `<span>Day</span><b>${1-dT}</b><span>of your trip<br><i>${mid(n)>=D(2027,2,27)?'by the sea':mid(n)>=TV?'in the village':'in Kolkata'}</i></span>`}

/* The 3D pro round lives in pro.html and keeps its own list of found parts. */
const PRO='isa-pro-v1',proN=()=>{try{return Object.keys(JSON.parse(localStorage.getItem(PRO)||'{}').found||{}).length}catch(e){return 0}};
function viewPath(){const c=S.ch,C=CH[c],n=nextStop(c),off=[0,16,24,16,2,12],d=due().length,all=doneIn(c)===6;
 const last=c===CH.length-1, gift=mid()>=BD;
 return `<section class="hero">${scene(c)}<div class="board" id="board" aria-live="off">${board()}</div>${(s=>`<button class="stb ${s.today?'':'off'} ${c===5?'in':''}" data-a="streak" aria-label="Streak: ${inRow(s.n)}">${FLAME}<b>${s.n}</b></button>`)(streak())}</section>
 <nav class="trail" aria-label="Chapters">${CH.map((x,i)=>`<button data-a="ch" data-v="${i}" class="${i===c?'on':''} ${doneIn(i)===6?'full':''}" aria-label="Chapter ${i+1}: ${x.title}" ${i===c?'aria-current="true"':''}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.500" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="18" cy="18" r="15.500" fill="none" stroke="var(--p)" stroke-width="3" stroke-dasharray="${doneIn(i)/6*97.400} 98" transform="rotate(-90 18 18)" stroke-linecap="butt"/></svg><em>${i+1}</em></button>`).join('')}</nav>
 <div class="pad">
 ${gift?`<button class="card gift" data-a="party">${I.gift}<span><b>There is a present for you, Isa!</b>Tap to open it.</span></button>`:''}
 <h1>${C.title}</h1><p class="sub">${C.sub}. ${all?'Finished. Well done!':diff(T0,mid())>0?`Good pace: done by ${nice(dueBy(c))}.`:''}</p>
 <button class="go" data-a="${all?(last?'tree':'ch'):'stop'}" data-v="${all?c+1:n}">${all?(last?'Visit your tree':'Next chapter'):n===0?'Start':'Continue'}<small>${all?(last?'Everything is green':CH[c+1].title):STOPS[n][0]}</small></button>
 ${!S.chk['0.0']?`<div class="card fly">${I.plane}<span><b>Flights to Kolkata</b>Not booked yet? Do it with Rudi soon.</span><button class="mini" data-a="chk" data-v="0.0">Booked!</button></div>`:''}
 ${c===4?`<a class="card pro" href="pro.html">${I.eye}<span><b>Pro round: the body in 3D</b>${(n=>n?n+' of 222 parts found. Keep looking!':'Skin, muscles, nerves, bones. In Latin!')(proN())}</span>${I.next}</a>`:''}
 ${d>=5?`<button class="card mixc" data-a="mix">${I.star}<span><b>Daily mix</b>${d} words and phrases want to see you again.</span>${I.next}</button>`:''}
 <ol class="stops">${STOPS.map((s,i)=>{const ok=S.done[c+'.'+i];return `<li style="margin-left:${off[i]}%"><button data-a="stop" data-v="${i}" class="${ok?'ok':i===n?'now':''}"><span class="dot">${ok?I.ok:I[s[2]]}</span><span><b>${i===4?'Role-play: '+C.talk.who:s[0]}</b>${i===4?C.talk.intro.split('.')[0]+'.':s[1]}</span></button></li>`}).join('')}</ol>
 <h2>Rudi tasks</h2><p class="sub">One after every lesson. Always in English.</p>
 <div class="rows">${C.rudi.map((r,i)=>`<button data-a="rudi" data-v="${c}.${i}" class="${S.rudi[c+'.'+i]?'ok':''}"><span class="dot s">${S.rudi[c+'.'+i]?I.ok:I[KIND[r[0]][1]]}</span><span><b>${r[1]}</b>${KIND[r[0]][0]}</span>${I.next}</button>`).join('')}</div>
 <button class="card calm" data-a="breathe">${I.wind}<span><b>Nervous about the trip?</b>Breathe with me for one minute.</span></button>
 ${gift?'':`<button class="card gift" data-a="nope">${I.gift}<span><b>A small present</b>Do not open before 6 March!</span></button>`}
 </div>`}

const unlocked=(c,i)=>S.done[c+'.'+(i<7?1:2)];
function phraseRow(k,p,extra=''){return `<button class="ph" data-a="show" data-v="${k}"><span><b>${esc(p[0])}</b>${esc(p[1]||'')}${p[4]?`<i>${esc(p[4])}</i>`:''}</span>${S.star[k]?`<span class="st">${I.star}</span>`:''}</button><button class="pl" data-a="say" data-t="${esc(p[0])}" aria-label="Listen">${I.play}</button>`}
function phraseList(){const f=find.trim().toLowerCase(),hit=p=>!f||(p[0]+' '+(p[1]||'')+' '+(p[4]||'')).toLowerCase().includes(f);let h='',n=0;
 if(cat<0&&filt!=='star'){const r=SOS.map((x,i)=>['s.'+i,[x[0],x[1],0,x[2],x[3]]]).filter(x=>hit(x[1]));if(r.length){n+=r.length;h+=`<h2>Always with you</h2><div class="list">${r.map(x=>`<div>${phraseRow(...x)}</div>`).join('')}</div>`}}
 if(cat<0){const r=S.own.map((x,i)=>['o.'+x.id,[x.en,x.de]]).filter(x=>hit(x[1])&&(filt!=='star'||S.star[x[0]]));if(r.length){n+=r.length;h+=`<h2>My own phrases</h2><div class="list">${r.map(x=>`<div>${phraseRow(...x)}</div>`).join('')}</div>`}}
 CH.forEach((C,c)=>{if(cat>=0&&cat!==c)return;const r=C.phrases.map((p,i)=>[c+'.p'+i,p,i]).filter(([k,p,i])=>hit(p)&&(filt==='all'||(filt==='star'?S.star[k]:unlocked(c,i))));if(!r.length)return;n+=r.length;h+=`<h2>${C.title}</h2><div class="list">${r.map(x=>`<div>${phraseRow(x[0],x[1])}</div>`).join('')}</div>`});
 if(!n)h=`<div class="empty">${portraitBox('rudi')}<p>${filt==='star'?'No favourites yet. Open a phrase and tap the star.':f?'Nothing found. Try another word, or tap “All”.':'Your phrases from this chapter come here after the lesson. Or tap “All”.'}</p></div>`;return h}
const portraitBox=k=>`<span class="face">${portrait(k)}</span>`;
function viewBook(){return `<div class="pad top"><h1>Phrasebook</h1><p class="sub">Every lesson adds new phrases. Tap one to show it to somebody.</p>
 <button class="card pain" data-a="pain">${I.eye}<span><b>Pain card</b>Five faces for patients who don’t speak English.</span>${I.next}</button>
 <input id="find" type="search" placeholder="Search in English or German" value="${esc(find)}" aria-label="Search phrases">
 <div class="seg">${[['mine','Mine'],['star','Favourites'],['all','All']].map(x=>`<button data-a="filt" data-v="${x[0]}" class="${filt===x[0]?'on':''}">${x[1]}</button>`).join('')}</div>
 <div class="chips">${[-1,...CH.keys()].map(i=>`<button data-a="cat" data-v="${i}" class="${cat===i?'on':''}">${i<0?'Everything':CH[i].title}</button>`).join('')}</div>
 <div id="plist">${phraseList()}</div>
 <h2>Add your own</h2><div class="form"><input id="own-en" placeholder="English" value="${esc(S.draft.en||'')}" aria-label="English phrase"><input id="own-de" placeholder="Deutsch" value="${esc(S.draft.de||'')}" aria-label="German meaning"><button class="mini" data-a="own">Add</button></div>
 <p class="note">The Bengali was written by an AI and is not checked by a native speaker yet. Ask a colleague there: “Is this right?” It is also a good way to make friends.</p></div>`}

function viewTrip(){const segs=[['prep','Prepare'],['tree','My tree'],['diary','Diary'],['help','Help']];
 return `<div class="pad top trip"><h1>The trip</h1><button class="gear" data-a="set" aria-label="Settings">${I.gear}</button><div class="route"><i style="flex:14">City<small>5–18 March</small></i><i style="flex:8">Village<small>19–26 March</small></i><i style="flex:4">Sea<small>to 29 March</small></i></div><p class="note">These dates are a first plan. Your team has the final word.</p>
 <div class="seg">${segs.map(x=>`<button data-a="seg" data-v="${x[0]}" class="${seg===x[0]?'on':''}">${x[1]}</button>`).join('')}</div>${({prep:vPrep,tree:vTree,diary:vDiary,help:vHelp})[seg]()}</div>`}
const chkRow=(k,t,s,d)=>`<label class="chk"><input type="checkbox" id="c${k}" data-a="chk" data-v="${k}" ${S.chk[k]?'checked':''}><span><b>${t}</b>${s?s+' ':''}<em>${d}</em></span></label>`;
function vPrep(){return PREP.map((g,i)=>`<h2>${g[0]}</h2><div class="list pl0">${g[1].map((x,j)=>chkRow(i+'.'+j,x[0],x[1],x[2])).join('')}</div>`).join('')+
 `<h2>Quiet places for you</h2><p class="sub">For the days when the work is done.</p><div class="places">${PLACES.map(p=>`<article><h3>${p[0]}</h3><small>${p[1]}</small><p>${p[2]}</p><em>${p[3]}</em></article>`).join('')}</div>
 <p class="note">Ask on site before you go: ferries, tides and camps change. Currents can be strong, so ask local people before you swim.</p>
 <h2>While you are there</h2><div class="list pl0 dates"><p><b>6 March</b>Your birthday!</p><p><b>8 March</b>International Women’s Day</p><p><b>around 10 March</b>Eid, the end of Ramadan. The moon decides the day. Until then, some colleagues fast during the day.</p><p><b>22 March</b>Dol, the Bengali festival of colours. Holi is on 22 or 23 March.</p><p><b>28 March</b>The clocks change in Austria. From now on Kolkata is only 3.5 hours ahead.</p></div>`}
function vTree(){const n=leaves(),a=animals();return `<div class="tree" id="tree">${banyan(n)}</div>${a.length?'<p class="note tap">Tap an animal to say hello.</p>':''}<p class="big">${n} of ${nStops} leaves</p><p class="sub">Every lesson is a leaf. ${n<6?'After six lessons, Isa and Rudi come to visit.':n<nStops?'The roots are growing down. Keep going!':'A whole forest, and it is only one tree.'}</p>
 <h2>Animal friends</h2><div class="cards">${CH.map((c,i)=>S.done[i+'.5']?`<article>${animal(c.animal[1])}<b>${c.animal[0]}</b><p>${c.animal[2]}</p></article>`:`<article class="off"><span class="q">?</span><b>Chapter ${i+1}</b><p>Finish the chapter check.</p></article>`).join('')}</div>
 <h2>Rudi’s photo album</h2><p class="sub">He is 1.97 m. You are 1.65 m. He is still learning.${CH.some((c,i)=>S.done[i+'.5'])?' Tap a photo to see it big.':''}</p><div class="cards pol">${CH.map((c,i)=>S.done[i+'.5']?`<article>${photoBtn(i)}<p>${c.photo[0]}</p></article>`:`<article class="off"><span class="q">?</span><p>Photo ${i+1}</p></article>`).join('')}</div>`}
/* Rudi's photos, big. This lies above everything, so the winning screen underneath stays as it is. */
const photoBtn=i=>`<button class="pho" data-a="photo" data-v="${i}" aria-label="See the photo big">${polaroid(i)}</button>`;
let phoB=null;
function photo(i,b){unphoto();phoB=b;document.body.insertAdjacentHTML('beforeend',`<div id="big" data-a="unphoto" role="dialog" aria-modal="true" aria-label="Photo"><button class="cx" data-a="unphoto" aria-label="Close">${I.x}</button><figure data-a="keep">${polaroid(+i)}<figcaption>${CH[i].photo[0]}</figcaption></figure></div>`);$('#big .cx').focus({preventScroll:true})}
function unphoto(){const e=$('#big');if(!e)return;e.remove();if(phoB?.isConnected)phoB.focus({preventScroll:true});phoB=null}
/* The living tree: unlocked animals fly, hop and walk. Each entry: height, 1 = the picture looks right, -1 = left. */
const PETS={myna:[32,1],kite:[50,1],dog:[46,1],squirrel:[30,-1],bat:[40,1],elephant:[66,1],egret:[44,1],weaver:[40,1],kingfisher:[32,-1],tiger:[56,-1]};
const WALK={egret:[268,13,1.5,3],dog:[277,42,5,0],elephant:[282,11,1,2.5],tiger:[287,20,2,1.5]};
let LT=null;
function liveTree(){const svg=$('#tree svg'),got=animals();LT=null;if(!svg||!got.length)return;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(p,q)=>p+Math.random()*(q-p),lim=(v,p,q)=>Math.max(p,Math.min(q,v));
 const t=Math.min(1,leaves()/60),w=30+150*t,cx=195,top=190-112*t;
 const per=[[0,0,1],[-.5,.14,.75],[.5,.14,.75],[-.88,.34,.55],[.88,.34,.55]].map(([p,q,c])=>[lim(cx+p*w,22,368),Math.max(40,top+q*70+12-(26*c+16*t+8))]);
 const hang=(p,q)=>[cx+p*w,top+q*70+12+18*t],P={};
 const order=['kite','weaver','bat','squirrel','myna','kingfisher','egret','dog','elephant','tiger'].filter(k=>got.includes(k));
 svg.insertAdjacentHTML('beforeend',order.map(k=>{const z=PETS[k][0],hg=k==='bat'||k==='weaver',y=hg?0:-z;
  return `<g class="pet" data-a="pet" data-v="${k}"><g class="pp"><image href="img/animal/${k}.webp" x="${-z}" y="${y}" width="${2*z}" height="${z}" preserveAspectRatio="xMidY${hg?'Min':'Max'} meet"/>${k==='bat'?`<g class="fb0" visibility="hidden"><g class="wl0"><path d="M-2 0Q-12-13-26-7Q-22-3-22 4Q-17 0-13 5Q-9 1-2 5Z" fill="#5b3a2e"/></g><g class="wr0"><path d="M2 0Q12-13 26-7Q22-3 22 4Q17 0 13 5Q9 1 2 5Z" fill="#5b3a2e"/></g><ellipse cy="2" rx="4" ry="7" fill="#7a4a30"/><circle cy="-6" r="4" fill="#b5673a"/><path d="M-4-8l0-5 3 3zM4-8l0-5-3 3z" fill="#5b3a2e"/></g>`:''}</g><circle cy="${hg?z/2:-z/2}" r="${Math.max(20,z*.46)}" fill="transparent"/></g>`}).join('')+'<g id="hey" visibility="hidden"><rect rx="9" height="23" fill="#fff"/><text y="16" text-anchor="middle" font-size="13.500" font-weight="600" fill="#23302a"></text></g>');
 const hey=$('#hey',svg);let heyK='',heyT=0;
 order.forEach((k,i)=>{const o=P[k]={k,z:PETS[k][0],f:PETS[k][1],d:1,x:0,y:0,r:0,sy:1,sx:1,el:$(`[data-v="${k}"]`,svg),wait:rnd(.3,2.5),jump:-9,ph:rnd(0,6)};o.in=$('.pp',o.el);
  if(k==='kite'){o.x=cx+95;o.y=46}else if(k==='bat')[o.x,o.y]=o.home=hang(-.52,.3);else if(k==='weaver')[o.x,o.y]=hang(.62,.3);
  else if(k==='myna')[o.x,o.y]=per[1];else if(k==='kingfisher')[o.x,o.y]=per[2];else if(k==='squirrel'){o.x=cx+34;o.y=262;o.at=0}
  else{o.y=WALK[k][0];o.x={egret:52,dog:120,elephant:250,tiger:335}[k]}});
 const go=(o,x,y,dur,arc,hops)=>{o.m={x0:o.x,y0:o.y,x,y,dur,arc,hops,s:0};if(Math.abs(x-o.x)>2)o.d=x>o.x?1:-1};
 const think=o=>{const k=o.k;
  if(WALK[k]){const v=WALK[k],s=o.x<120?1:o.x>270?-1:Math.random()<.5?1:-1,x=lim(o.x+s*rnd(50,170),34,356),n=Math.abs(x-o.x);go(o,x,v[0],n/v[1],k==='dog'?9:k==='tiger'?3:1.5,Math.max(1,Math.round(n/(k==='dog'?24:k==='elephant'?15:16))));o.next=rnd(1.5,k==='tiger'?6:4)}
  else if(k==='squirrel'){const up=[cx,top+34],R=[[cx+rnd(30,90)*(Math.random()<.5?-1:1),262],[cx,246],up,per[Math.random()*5|0]],S=[0,1,2,3,2,1];o.at=(o.at+1)%6;const p=R[S[o.at]],n=Math.hypot(p[0]-o.x,p[1]-o.y);go(o,p[0],p[1],Math.max(.3,n/75),5,Math.max(1,Math.round(n/13)));o.next=S[o.at]===0||S[o.at]===3?rnd(1.5,3.5):.05}
  else if(k==='myna'||k==='kingfisher'){const L=[...per,...(k==='myna'?[[rnd(30,360),274]]:[])].filter(p=>Math.hypot(p[0]-o.x,p[1]-o.y)>12&&!Object.values(P).some(q=>q!==o&&(q.k==='myna'||q.k==='kingfisher')&&Math.hypot((q.m?q.m.x:q.x)-p[0],(q.m?q.m.y:q.y)-p[1])<26)),p=one(L);if(p){const n=Math.hypot(p[0]-o.x,p[1]-o.y);go(o,p[0],p[1],.7+n/(k==='myna'?110:170),18+n*.12,0)}o.next=rnd(2,5)}
  else if(k==='bat'){o.fly=0;o.next=rnd(5,9)}};
 const step=(o,T,dt)=>{o.r=0;o.sy=1;o.sx=1;const k=o.k;
  if(k==='kite'){const q=T*.42+o.ph,rx=140,s=Math.sin(q);o.x=cx+rx*Math.cos(q);o.y=62+13*s+3*Math.sin(T*1.7);o.d=s>0?-1:1;o.sx=Math.max(.3,Math.min(1,Math.abs(s)*2.2))*(.84+.16*s);o.sy=(.84+.16*s)*(Math.sin(T*.9)>.6?1-.13*Math.abs(Math.sin(T*9)):1);o.r=-8*s*o.d*Math.sign(s||1);return}
  if(k==='weaver'){o.r=5*Math.sin(T*1.3+o.ph);return}
  if(o.fly!=null){o.fly+=dt/6.5;const u=o.fly;if(u>=1){o.fly=null;[o.x,o.y]=o.home;o.wait=o.next}else{const e=u*Math.PI*2,x=o.x;o.x=lim(o.home[0]+(cx-o.home[0]+60)*(1-Math.cos(e))*.75,30,360);o.y=o.home[1]+(Math.max(34,top-30)-o.home[1])*Math.sin(u*Math.PI)+16*Math.sin(e*2);o.r=lim((o.x-x)*8,-16,16)}return}
  if(o.m){const m=o.m;m.s+=dt/m.dur;const u=Math.min(1,m.s),e=WALK[k]||m.hops>3?u:u*u*(3-2*u);o.x=m.x0+(m.x-m.x0)*e;o.y=m.y0+(m.y-m.y0)*e;
   if(m.hops){const b=u*m.hops*Math.PI;o.y-=m.arc*Math.abs(Math.sin(b));o.r=(k==='elephant'||k==='egret'?2.2:4)*Math.sin(b*(k==='elephant'?1:2))}else{o.y=Math.max(37,o.y-m.arc*Math.sin(u*Math.PI));o.sy=1-.17*Math.abs(Math.sin(T*22));o.r=-o.d*14*Math.cos(u*Math.PI)}
   if(u>=1){o.x=m.x;o.y=m.y;o.m=null;o.wait=o.next}return}
  if(k==='bat')o.r=6*Math.sin(T*1.6);else o.sy=1+.018*Math.sin(T*2.4+o.ph);
  if((o.wait-=dt)<=0)think(o)};
 const draw=(o,T)=>{const j=T-o.jump,jy=j>=0&&j<.7?Math.abs(Math.sin(j/.35*Math.PI))*(j<.35?15:7):0,b=o.fly!=null;
  o.el.setAttribute('transform',`translate(${o.x.toFixed(1)} ${(o.y-jy).toFixed(1)})`);o.in.setAttribute('transform',`rotate(${o.r.toFixed(1)}) scale(${(b?1:o.d*o.f*o.sx).toFixed(3)} ${o.sy.toFixed(3)})`);
  if(o.k==='bat'){if(b!==o.was){o.was=b;$('image',o.el).setAttribute('visibility',b?'hidden':'visible');$('.fb0',o.el).setAttribute('visibility',b?'visible':'hidden')}if(b){const s=(.74+.26*Math.sin(T*15)).toFixed(3);$('.wl0',o.el).setAttribute('transform',`scale(${s} 1)`);$('.wr0',o.el).setAttribute('transform',`scale(${s} 1)`)}}};
 const say=T=>{if(!heyK)return;if(T>heyT){heyK='';hey.setAttribute('visibility','hidden');return}const o=P[heyK],wd=+hey.dataset.w,hg=o.k==='bat'||o.k==='weaver',y=hg&&o.fly==null?o.y-26:o.y-(o.fly!=null?20:o.z)-29;hey.setAttribute('transform',`translate(${lim(o.x,wd/2+5,385-wd/2).toFixed(1)} ${Math.max(4,y).toFixed(1)})`)};
 let T=0,last=0;const me=LT={P,pet(k){const o=P[k];if(!o)return;if(!still)o.jump=T;const n=CH.find(c=>c.animal[1]===k).animal[0],x=$('text',hey);x.textContent=n;const wd=x.getComputedTextLength()+20;hey.dataset.w=wd;const b=$('rect',hey);b.setAttribute('width',wd);b.setAttribute('x',-wd/2);hey.setAttribute('visibility','visible');heyK=k;heyT=T+2.2;say(T);if(still)setTimeout(()=>{hey.setAttribute('visibility','hidden')},2200)}};
 order.forEach(k=>draw(P[k],0));if(still)return;
 const loop=ms=>{if(LT!==me||!svg.isConnected)return;const dt=Math.min(.05,last?(ms-last)/1e3:0);last=ms;if(ov.hidden){T+=dt;for(const k of order){step(P[k],T,dt);draw(P[k],T)}say(T)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function vDiary(){const t=mid(),d=diff(t,T0),N=MISSIONS.length;let h='';if(d<0)h=`<div class="empty">${portraitBox('isa')}<p>The diary opens on 5 March. Every day has one small mission. Here is the first one: <b>${MISSIONS[0]}</b></p></div>`;
 const upto=Math.min(d,N-1);for(let i=upto;i>=0;i--){const x=D(2027,2,5+i),k=iso(x);h+=`<article class="day"><h3>Day ${i+1} <small>${nice(x)}</small></h3><label class="chk"><input type="checkbox" id="m${i}" data-a="miss" data-v="${i}" ${S.miss[i]?'checked':''}><span><b>${MISSIONS[i]}</b></span></label><textarea id="d-${k}" data-d="${k}" rows="2" placeholder="Three English sentences about today" aria-label="Diary for ${nice(x)}">${esc(S.diary[k]||'')}</textarea></article>`}
 return h+`<p class="note">Your diary stays on this phone. Please don’t write names of patients.</p>`}
function vHelp(){const my=[['hotel','My hotel or guest house: name and address'],['clinic','Clinic: name and address'],['contact','My contact person: name and phone'],['hosp','Nearest hospital: name and phone'],['ins','Travel insurance: emergency number']];
 return `<div class="sos"><b>112</b><span>Emergency, all of India</span></div><div class="list pl0 nums">${NUMBERS.slice(1).map(n=>`<p><a href="tel:${n[0].split(' /')[0].replace(/[^+\d]/g,'')}">${n[0]}</a><span>${n[1]}<em>${n[2]}</em></span></p>`).join('')}</div>
 <h2>My important places</h2><p class="sub">Fill this in before you fly. It stays on this phone.</p><div class="form col">${my.map(m=>`<label for="my-${m[0]}">${m[1]}</label><input id="my-${m[0]}" data-my="${m[0]}" value="${esc(S.my[m[0]]||'')}">`).join('')}</div>
 <h2>Three things to remember</h2><div class="places"><article><h3>Bite or scratch from an animal</h3><p>Wash it at once with soap and running water for 15 minutes. See a doctor the same day, also if you had the rabies vaccine.</p><em>Sofort 15 Minuten mit Seife waschen, noch am selben Tag zum Arzt. Auch mit Impfung.</em></article><article><h3>Snake bite</h3><p>Stay still. Take off rings. Go to hospital at once. Don’t cut, don’t suck, don’t tie it off.</p><em>Ruhig bleiben, Ringe ab, sofort ins Krankenhaus. Nicht schneiden, saugen oder abbinden.</em></article><article><h3>Fever or bad diarrhoea</h3><p>Drink ORS. Fever, blood, or no better after two days: see a doctor. Fever after the trip counts too: tell your doctor that you were in India.</p><em>Elektrolyte trinken. Bei Fieber, Blut oder nach zwei Tagen ohne Besserung zum Arzt. Auch nach der Reise!</em></article></div>
 <button class="card calm" data-a="breathe">${I.wind}<span><b>Too much right now?</b>Breathe with me for one minute.</span></button>`}

function render(top){theme(S.ch);if(tab==='path')warm(S.ch);$('#main').innerHTML=({path:viewPath,book:viewBook,trip:viewTrip})[tab]();$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));if(tab==='trip'&&seg==='tree')liveTree();if(top)$('#main').scrollTop=0}

/* overlay */
const ov=$('#over');let onClose=null;
function open(h,cls=''){ov.className=cls;ov.innerHTML=h;ov.hidden=false;ov.scrollTop=0;$('#shell').inert=true}
function close(){$('video',ov)?.pause();ov.hidden=true;ov.innerHTML='';$('#shell').inert=false;hush();clearInterval(breT);L0=null;render()}

/* ---------- lessons ---------- */
let L0=null;
const strip=w=>w.replace(/[.,!?:…“”]/g,'').trim();
const others=(arr,not,n,f=x=>x)=>mix(arr.filter(x=>f(x)!==not)).map(f).filter((x,i,a)=>a.indexOf(x)===i).slice(0,n);
const O=(task,head,right,wrong,o={})=>{const opts=mix([right,...wrong]);return{t:'opt',task,head,opts,good:opts.indexOf(right),...o}};
const aft=(p,k)=>({en:p[0],de:p[1],note:p[5]||'',key:k});
const X={
 mean:(p,k,C)=>O('What does it mean?',`<p class="q1">${esc(p[0])}</p>`,p[1],others(C.phrases,p[1],2,x=>x[1]),{...aft(p,k),say:p[0]}),
 rev:(p,k,C)=>O('How do you say it in English?',`<p class="q1 de">${esc(p[1])}</p>`,p[0],others(C.phrases,p[0],2,x=>x[0]),aft(p,k)),
 listen:(p,k,C)=>O('Listen. What do you hear?','',p[0],others(C.phrases,p[0],2,x=>x[0]),{...aft(p,k),say:p[0],ear:1}),
 gap:(p,k)=>{const g=p[2],re=new RegExp(`(^|[^\\w’])${g[0].replace(/[.*+?]/g,'\\$&')}(?![\\w’])`);return O('Which word is missing?',`<p class="q1">${esc(p[0]).replace(re,'$1<u></u>')}</p><p class="qs">${esc(p[1])}</p>`,g[0],g.slice(1),aft(p,k))},
 build:(p,k,C)=>{const w=p[0].split(/\s+/).map(strip).filter(Boolean),ex=mix(C.phrases.filter(x=>x!==p).flatMap(x=>x[0].split(/\s+/).map(strip)).filter(x=>x&&!w.some(y=>y.toLowerCase()===x.toLowerCase()))).slice(0,w.length>8?1:2);return{t:'build',task:'Build the sentence',words:w,tiles:mix([...w,...ex]),...aft(p,k)}},
 wEn:(w,k,C)=>O('What does it mean?',`<p class="q1">${esc(w[0])}</p>`,w[1],others(C.words,w[1],3,x=>x[1]),{en:w[0],de:w[1],key:k,say:w[0]}),
 wDe:(w,k,C)=>O('How do you say it in English?',`<p class="q1 de">${esc(w[1])}</p>`,w[0],others(C.words,w[0],3,x=>x[0]),{en:w[0],de:w[1],key:k}),
 wEar:(w,k,C)=>O('Listen. Which word is it?','',w[0],others(C.words,w[0],3,x=>x[0]),{en:w[0],de:w[1],key:k,say:w[0],ear:1}),
 ff:f=>O('False friend! Choose the English word.',`<p class="q1 de">${esc(f[0])}</p>`,f[1],[f[2]],{en:`${f[0]} = ${f[1]}`,de:f[3][0]==='('?`“${f[2]}” ${f[3].slice(1,-1)}.`:`“${f[2]}” heißt: ${f[3]}`,trap:1}),
 tf:f=>({t:'opt',task:'True or not true?',head:`<p class="q1 sm">${esc(f[0])}</p>`,opts:['True','Not true'],good:f[1]?0:1,en:f[2],de:f[3],plain:1}),
 bn:(p,k,C)=>O('How do you say it in Bengali?',`<p class="q1">${esc(p[0])}</p>`,p[4],others(C.phrases.filter(x=>x[4]),p[4],2,x=>x[4]),{en:p[4],bn:p[3],de:p[1],plain:1}),
 pose:p=>{const o=mix(POSES.filter(x=>x!==p)).slice(0,3),all=mix([p,...o]);return Math.random()<.5?{t:'opt',task:'Which picture is it?',head:`<p class="q1">${p[1]}</p>`,opts:all.map(x=>poseSvg(x[0])),good:all.indexOf(p),html:1,grid:1,en:p[1],de:'',say:p[1]}:{t:'opt',task:'What do you say?',head:`<div class="pose">${poseSvg(p[0])}</div>`,opts:all.map(x=>x[1]),good:all.indexOf(p),en:p[1],de:''}},
 body:w=>({t:'body',task:`Tap the <b>${w[0]}</b>`,word:w[0],en:w[0],de:w[1],say:w[0]}),
};
const chunk=(a,n)=>a.length?[a.slice(0,n),...chunk(a.slice(n),n)]:[];
function lesson(c,s){const C=CH[c],W=C.words.map((w,i)=>[w,`${c}.w${i}`]),PH=C.phrases.map((p,i)=>[p,`${c}.p${i}`]);let q=[];
 if(s===0){for(const half of [W.slice(0,5),W.slice(5)]){q.push({t:'wlist',ws:half.map(x=>x[0])},{t:'match',ps:half});mix(half).slice(0,4).forEach(([w,k],i)=>q.push(X[['wEar','wDe','wEn','wEar'][i]](w,k,C)))}
  if(c===4)mix(W).slice(0,6).forEach(([w])=>q.push(X.body(w)));if(c===6)mix(POSES).slice(0,4).forEach(p=>q.push(X.pose(p)))}
 if(s===1||s===2){const set=PH.slice(s===1?0:7,s===1?7:14);let r=0;for(const g of [set.slice(0,2),set.slice(2,4),set.slice(4)]){g.forEach(([p])=>q.push({t:'teach',p}));mix(g).forEach(([p,k])=>q.push(X[['mean','gap','listen','rev'][r++%4]](p,k,C)))}
  const m=mix(set);m.slice(0,3).forEach(([p,k])=>q.push(X.build(p,k,C)));m.slice(3,5).forEach(([p,k])=>q.push(X.gap(p,k)));q.push(X.listen(...m[5],C));q.push({t:'say',p:m[6][0]})}
 if(s===3){const b=mix(PH.filter(x=>x[0][4])).slice(0,3);C.facts.forEach((f,i)=>{q.push(X.tf(f));if(C.ff[i])q.push(X.ff(C.ff[i]))});b.forEach(([p])=>q.push({t:'teach',p,bn:1}));b.forEach(([p,k])=>q.push(X.bn(p,k,C)))}
 if(s===5){const m=mix(PH);q=[...m.slice(0,3).map(x=>X.build(...x,C)),...m.slice(3,5).map(x=>X.listen(...x,C)),...m.slice(5,8).map(x=>X.gap(...x)),...mix(W).slice(0,3).map(x=>X.wDe(...x,C)),X.ff(one(C.ff)),X.tf(one(C.facts))];if(c===4)mix(W).slice(0,2).forEach(([w])=>q.push(X.body(w)));if(c===6)mix(POSES).slice(0,2).forEach(p=>q.push(X.pose(p)));q=mix(q)}
 return q}
function mixLesson(){const ks=mix(due()).slice(0,12);return ks.map(k=>{const[c,r]=k.split('.'),C=CH[c],it=item(k);return it&&X[r[0]==='w'?one(['wEn','wDe','wEar']):one(['build','gap','listen','rev'])](it,k,C)}).filter(Boolean)}

function start(c,s){L0={c,s,q:s==='mix'?mixLesson():lesson(c,s),i:0,wrong:0,noEar:false};if(s!=='mix'){theme(c);warm(c)}if(s===4)return startTalk(c);if(s===5)getClip(c+1);step()}
function step(){const l=L0;if(l.i>=l.q.length)return finish();let x=l.q[l.i];l.x=x;l.sel=[];l.locked=false;
 if(x.ear&&l.noEar){x.head=`<p class="qs">${esc(x.de)}</p>`;x.task='How do you say it in English?';x.ear=0;x.say=''}
 let b='';
 if(x.t==='teach'){const p=x.p;b=`<p class="task">${x.bn?'A little Bengali':'New phrase'}</p><div class="tcard">${x.bn?`<p class="bn">${p[3]}</p><p class="q1">${esc(p[4])}</p><p class="qs">${esc(p[0])}</p>${bnV()?`<div class="snd"><button data-a="bn" data-t="${esc(p[3])}" aria-label="Listen in Bengali">${I.play}</button></div>`:''}`:`<p class="q1">${esc(p[0])}</p>${sound(p[0])}<p class="qs">${esc(p[1])}</p>`}${p[5]?`<p class="tip">${portraitBox(one(['isa','rudi']))}<span>${esc(p[5])}</span></p>`:''}</div>`}
 if(x.t==='wlist')b=`<p class="task">New words. Tap to listen.</p><div class="wl">${x.ws.map(w=>`<button data-a="say" data-t="${esc(w[0])}">${I.play}<span><b>${esc(w[0])}</b>${esc(w[1])}</span></button>`).join('')}</div>`;
 if(x.t==='match'){l.left=x.ps.length;l.m=null;const A=mix(x.ps),B=mix(x.ps);b=`<p class="task">Find the pairs</p><div class="mt">${A.map((a,i)=>`<button data-a="m" data-s="e" data-k="${a[1]}">${esc(a[0][0])}</button><button data-a="m" data-s="d" data-k="${B[i][1]}">${esc(B[i][0][1])}</button>`).join('')}</div>`}
 if(x.t==='opt')b=`<p class="task">${x.task}</p>${x.ear?`<div class="ear"><button data-a="say" data-t="${esc(x.say)}" aria-label="Listen">${I.play}</button><button data-a="slow" data-t="${esc(x.say)}" aria-label="Listen slowly">${I.slow}</button></div><button class="txt" data-a="noear">I can’t listen now</button>`:x.head}<div class="opts ${x.grid?'grid':''}">${x.opts.map((o,i)=>`<button data-a="o" data-v="${i}">${x.html?o:esc(o)}</button>`).join('')}</div>`;
 if(x.t==='build')b=`<p class="task">${x.task}</p><p class="q1 de">${esc(x.de)}</p><div class="slot" id="slot"></div><div class="tiles" id="tiles">${x.tiles.map((w,i)=>`<button data-a="tile" data-v="${i}">${esc(w)}</button>`).join('')}</div>`;
 if(x.t==='body')b=`<p class="task q1 sm">${x.task}</p>${bodySvg()}`;
 if(x.t==='say')b=`<p class="task">Your voice! Listen, then say it out loud.</p><div class="tcard"><p class="q1">${esc(x.p[0])}</p>${sound(x.p[0])}<p class="qs">${esc(x.p[1])}</p><p class="tip">${portraitBox('rudi')}<span>Say it three times: slowly, normally, and like a queen.</span></p></div>`;
 const need=x.t==='build',pass=['teach','wlist','say'].includes(x.t);
 open(`<div class="les"><header><button data-a="quit" aria-label="Close">${I.x}</button><div class="bar"><i style="width:${l.i/l.q.length*100}%"></i></div></header><div class="ex">${b}</div><footer id="foot">${pass?`<button class="go" data-a="next">${x.t==='say'?'I said it!':'Continue'}</button>`:need?`<button class="go" data-a="check" disabled>Check</button>`:''}</footer></div>`,'lesson');
 if((x.t==='teach'&&!x.bn)||x.t==='say')speak(x.p[0]);else if(x.ear)speak(x.say);else if(x.t==='opt'&&x.say&&!x.grid)speak(x.say)}
const sound=t=>clip(t)||syn?`<div class="snd"><button data-a="say" data-t="${esc(t)}" aria-label="Listen">${I.play}</button><button data-a="slow" data-t="${esc(t)}" aria-label="Listen slowly">${I.slow}</button></div>`:'';
function mark(k,ok){if(!k)return;const o=S.srs[k]||[0,0],b=ok?Math.min(5,o[0]+(o[1]<=dayNo()?1:0)):0;S.srs[k]=[b,dayNo()+(ok?[1,1,3,7,14,30][Math.max(1,b)]:1)];save()}
function result(ok){const l=L0,x=l.x;if(l.locked)return;l.locked=true;ding(ok);mark(x.key,ok);if(!ok){l.wrong++;x.n=(x.n||0)+1;if(x.n<3)l.q.push({...x})}
 const who=ok?one(['isa','rudi']):'rudi';if(!x.plain&&!x.trap&&x.en&&!x.ear&&!x.say)speak(x.en);
 $('#foot').innerHTML=`<div class="fb ${ok?'good':'bad'}" role="status">${portraitBox(who)}<div><b>${ok?one(CHEERS):one(OOPS)}</b>${x.bn?`<p class="bn">${x.bn}</p>`:''}${x.en&&(!ok||x.plain||x.trap||x.ear||x.note)?`<p>${esc(x.en)}</p>`:''}${x.de?`<p class="de">${esc(x.de)}</p>`:''}${x.note?`<p class="nt">${esc(x.note)}</p>`:''}</div><button class="go" data-a="next">Continue</button></div>`;$('#foot .go').focus({preventScroll:true})}
function practised(){const k=iso(mid());if(!S.days.includes(k))S.days.push(k)}
/* Streak: days in a row with a lesson. One missed day in any 7 days is free. */
function streak(){const t=mid(),ds=[...new Set(S.days)].map(k=>{const[y,m,d]=k.split('-').map(Number);return D(y,m-1,d)}).filter(d=>d<=t).sort((p,q)=>p-q);
 let n=0,last=null,free=null;const canMiss=m=>!free||diff(m,free)>=7,before=(d,i)=>D(d.getFullYear(),d.getMonth(),d.getDate()-i);
 for(const d of ds){const g=last?diff(d,last):0;if(g===1)n++;else if(g===2&&canMiss(before(d,1))){n++;free=before(d,1)}else{n=1;free=null}last=d}
 const g=last?diff(t,last):9,today=g===0;let saved=false;if(g===2&&canMiss(before(t,1)))saved=true;else if(g>1)n=0;return{n,today,saved}}
const FLAME='<svg class="flm" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1c1 5 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 3.500-8.500C8.500 11 9 12 10 12.500 11 9 10.500 5 12 1z" fill="#ff8a1f"/><path d="M12 13c.6 2.600 4 4 4 7.500a4 4 0 0 1-8 0C8 17.500 11 16 12 13z" fill="#ffd84d"/></svg>';
const inRow=n=>`${n} day${n===1?'':'s'} in a row`;
function streakSheet(){const s=streak();sheet(`<div class="stk ${s.today?'':'off'}">${FLAME}<b>${s.n}</b></div><h2 class="mid0">${s.n?inRow(s.n):'Start a new streak today'}</h2>${week()}<p>${s.today?'Today is done. See you tomorrow!':s.saved?'Yesterday was your free day. One lesson today keeps the flame alive.':s.n?'One lesson today keeps the flame alive.':'One lesson is enough to light the flame.'}</p><p class="note">You can miss one day a week. The flame waits for you.</p>`)}
function week(){const t=mid(),m=(t.getDay()+6)%7;return `<div class="week">${['Mo','Tu','We','Th','Fr','Sa','Su'].map((d,i)=>{const x=D(t.getFullYear(),t.getMonth(),t.getDate()-m+i);return `<span class="${S.days.includes(iso(x))?'on':''} ${i===m?'today':''}">${d}</span>`}).join('')}</div>`}
function confetti(){return `<div class="conf" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i style="left:${(i*37)%100}%;background:${['var(--acc)','var(--p)','#ff5d73','#ffd23c'][i%4]};animation-delay:${(i%9)*.12}s"></i>`).join('')}</div>`}
/* Clips: clip-1.mp4 to clip-10.mp4 play after the chapter check, clip-11.mp4 at the birthday. No file: the picture stays. */
const clips={};const getClip=n=>clips[n]??=fetch('clip-'+n+'.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b.type==='video/mp4'?b:new Blob([b],{type:'video/mp4'}))).catch(()=>{clips[n]=null;return ''});
const clipBox=(n,pic)=>`<div class="clip" data-n="${n}">${pic}</div>`;
async function playClip(){const box=$('.clip',ov);if(!box)return;const u=await getClip(box.dataset.n);if(!u||!box.isConnected)return;
 const v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=u;
 v.addEventListener('playing',()=>{box.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;v.classList.add('on')},{once:true});
 v.addEventListener('error',()=>{v.remove();$('.spk',box)?.remove()});v.addEventListener('ended',()=>{v.muted=true;spk(v)});
 box.append(v);box.insertAdjacentHTML('beforeend','<button class="spk" data-a="clipsnd"></button>');spk(v);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{})}
function spk(v){const b=$('.spk',v.parentNode);if(!b)return;b.innerHTML=v.muted?I.mute:I.play;b.setAttribute('aria-label',v.muted?'Play with sound':'Sound off')}
function finish(){const{c,s,wrong}=L0,C=CH[c];practised();const first=s!=='mix'&&!S.done[c+'.'+s];if(s!=='mix')S.done[c+'.'+s]=S.done[c+'.'+s]||iso(mid());save();ding(true);
 let b='';if(s==='mix')b=`<div class="pic">${scene(S.ch)}</div><h1>All fresh again!</h1><p>${wrong?'Difficult ones come back soon.':'Not one mistake. Rudi wants an autograph.'}</p>`;
 else if(s===5)b=`${clipBox(c+1,scene(c))}<div class="win"><article>${animal(C.animal[1])}<b>${C.animal[0]}</b><p>${C.animal[2]}</p></article><article class="p">${photoBtn(c)}<p>${C.photo[0]}</p></article></div><h1>Chapter ${c+1} is yours!</h1><p>A new animal lives in your tree, and Rudi has a new photo.</p>`;
 else b=`<div class="pic">${banyan(leaves(),animals())}</div><h1>${first?'A new leaf for your tree':'Done again. Even better!'}</h1><p>${s===1||s===2?'Seven phrases are now in your phrasebook.':s===0?'Ten words. You already know more than yesterday.':s===3?'Now you know what is behind the words.':'A whole conversation in English!'}</p>`;
 const r=typeof s==='number'&&s<5?C.rudi[s]:null;
 open(`${confetti()}<div class="end">${b}${week()}<p class="row0">${FLAME}<b>${inRow(streak().n)}</b></p>${r?`<div class="rt"><span class="dot s">${I[KIND[r[0]][1]]}</span><small>${KIND[r[0]][0]}</small><b>${r[1]}</b><p>${r[2]}</p><button class="go" data-a="rudi" data-v="${c}.${s}">Do it now</button><button class="txt" data-a="close">Later</button></div>`:`<button class="go" data-a="${s===5&&c<CH.length-1?'nextch':'close'}">${s===5&&c<CH.length-1?'On to chapter '+(c+2):'Back'}</button>`}</div>`,'lesson done');L0=null;if(s===5)playClip()}

/* role-play */
let TK=null;
function startTalk(c){const t=CH[c].talk;TK={c,i:0,log:[],miss:0};open(`<div class="les talk"><header><button data-a="quit" aria-label="Close">${I.x}</button><div class="bar"><i id="tb" style="width:0"></i></div></header><div class="stage">${scene(c,[42,55,58,52,45,40,28,50,38,32][c])}</div><div class="chat" id="chat"><p class="intro">${t.intro}</p></div><footer id="foot"></footer></div>`,'lesson');talkOn()}
function talkOn(){const t=CH[TK.c].talk,st=t.steps[TK.i],ch=$('#chat');$('#tb').style.width=TK.i/t.steps.length*100+'%';
 if(!st){$('#foot').innerHTML=`<button class="go" data-a="talkend">Finish</button>`;return}
 if(st.n){const arj=st.n.startsWith('(Arjun)'),w=arj?'D':RV[t.role];ch.insertAdjacentHTML('beforeend',`<div class="b them">${portraitBox(arj?'trainee':t.role)}<div><p>${esc(st.n)}</p><button class="txt" data-a="de" data-t="${esc(st.de)}">Deutsch</button></div>${clean(st.n)?`<button class="pl" data-a="say" data-w="${w}" data-t="${esc(st.v||st.n)}" aria-label="Listen">${I.play}</button>`:''}</div>`);if(clean(st.n))speak(st.v||st.n,{v:w});TK.i++;return talkOn()}
 $('#foot').innerHTML=`<p class="task">What do you say?</p><div class="opts">${mix(st.c).map(o=>`<button data-a="t" data-v="${st.c.indexOf(o)}">${esc(o[0])}</button>`).join('')}</div>`;ch.scrollTop=ch.scrollHeight}
function talkPick(b,v){const st=CH[TK.c].talk.steps[TK.i],o=st.c[v],ch=$('#chat');ding(!!o[1]);if(!o[1]){b.disabled=true;b.classList.add('bad');$('.hint')?.remove();$('#foot').insertAdjacentHTML('afterbegin',`<p class="hint" role="status">${esc(o[2])}</p>`);return}
 ch.insertAdjacentHTML('beforeend',`<div class="b me"><div><p>${esc(o[0])}</p><small>${esc(o[2])}</small></div>${portraitBox('isa')}</div>`);TK.i++;$('#foot').innerHTML='';ch.scrollTop=ch.scrollHeight;speak(o[0]);const my=TK;setTimeout(()=>{if(TK===my&&$('#chat'))talkOn()},Math.min(6500,900+o[0].length*72))}

/* sheets */
function sheet(h){open(`<div class="shade" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true"><button class="cx" data-a="close" aria-label="Close">${I.x}</button>${h}</div>`,'dim')}
function rudiSheet(v){const[c,i]=v.split('.').map(Number),r=CH[c].rudi[i];
 sheet(`<div class="rh">${portraitBox('rudi')}<div><small>${KIND[r[0]][0]}</small><h2>${r[1]}</h2></div></div><p>${r[2]}</p><p class="qs">Try to use:</p><div class="use" id="use">${r[3].map(w=>`<span data-w="${esc(w.toLowerCase())}">${esc(w)}</span>`).join('')}</div>
 ${r[0]==='message'?`<textarea id="msg" rows="4" data-r="${v}" placeholder="Hi Rudi, …" aria-label="Your message">${esc(S.draft['r'+v]||'')}</textarea><button class="go" data-a="copy" data-v="${v}">Copy for WhatsApp</button>`:''}
 <button class="${r[0]==='message'?'mini w':'go'}" data-a="rdone" data-v="${v}">${S.rudi[v]?'Done. Do it again later!':'Done!'}</button>`);useMarks()}
function useMarks(){const m=$('#msg');if(!m)return;const t=m.value.toLowerCase().replace(/'/g,'’');$$('#use span').forEach(s=>s.classList.toggle('on',t.includes(s.dataset.w)))}
function getP(k){const[a,b]=k.split('.');if(a==='s'){const x=SOS[b];return[x[0],x[1],0,x[2],x[3]]}if(a==='o'){const x=S.own.find(x=>x.id==b);return x&&[x.en,x.de]}return item(k)}
function showP(k){const p=getP(k);if(!p)return;open(`<div class="show"><button class="cx" data-a="close" aria-label="Close">${I.x}</button><div class="mid">${p[3]?`<p class="bnbig">${p[3]}</p><p class="say">${esc(p[4])}</p>`:''}<p class="${p[3]?'q1':'enbig'}">${esc(p[0])}</p><p class="qs">${esc(p[1]||'')}</p>${p[5]?`<p class="nt">${esc(p[5])}</p>`:''}</div>
 <div class="acts">${sound(p[0])}${p[3]&&bnV()?`<button class="mini" data-a="bn" data-t="${esc(p[3])}">Bengali voice</button>`:''}<button class="mini ${S.star[k]?'on':''}" data-a="star" data-v="${k}">${I.star}${S.star[k]?'Favourite':'Add to favourites'}</button>${k[0]==='o'?`<button class="mini" data-a="del" data-v="${k}">Delete</button>`:''}</div></div>`,'full')}
function painCard(){const f=[['no pain','ব্যথা নেই','Byatha nei','#4fae5a','M-10 6q10 12 20 0'],['a little','অল্প ব্যথা','Olpo byatha','#a5c63a','M-9 8q9 6 18 0'],['medium','মাঝারি ব্যথা','Majhari byatha','#ffc93c','M-9 9h18'],['strong','বেশি ব্যথা','Beshi byatha','#ff9440','M-9 12q9-8 18 0'],['very strong','খুব বেশি ব্যথা','Khub beshi byatha','#e5484d','M-10 14q10-14 20 0']];
 open(`<div class="show painv"><button class="cx" data-a="close" aria-label="Close">${I.x}</button><p class="bnbig s">আপনার কতটা ব্যথা?</p><p class="say">Apnar kotota byatha? How strong is your pain?</p><div class="faces">${f.map((x,i)=>`<button data-a="face"><svg viewBox="-24 -24 48 48">${E(0,0,22,22,x[3])}${E(-7,-5,2.500,3.500,'#2b1a12')}${E(7,-5,2.500,3.500,'#2b1a12')}${L(x[4],'#2b1a12',2.500)}${i>2?L('M-13-10l8-4M13-10l-8-4','#2b1a12',2):''}${i>3?P('M-9 2q-4 7 0 8q4-1 0-8z','#9fdcff'):''}</svg><span><b class="bn">${x[1]}</b>${x[2]}<i>${x[0]}</i></span></button>`).join('')}</div></div>`,'full')}
let breT;function breathe(){let n=0;open(`<div class="show bre"><button class="cx" data-a="close" aria-label="Close">${I.x}</button><div class="mid"><div class="ball" id="ball"></div><p class="enbig" id="bt">Breathe in</p><p class="qs">You have done harder things than this. You lived in a tent for a month.</p></div></div>`,'full');clearInterval(breT);const go=()=>{const b=$('#ball');if(!b)return clearInterval(breT);const t=n%10;if(t===0){b.style.cssText='transform:scale(1);transition-duration:4s';$('#bt').textContent=n>=60?'Well done. Again?':'Breathe in'}if(t===4){b.style.cssText='transform:scale(.45);transition-duration:6s';$('#bt').textContent='Breathe out'}n++};setTimeout(go,60);breT=setInterval(go,1000)}
function party(){S.party=true;save();open(`${confetti()}<div class="party">${clipBox(11,partySvg())}<div class="pad"><p class="bn">${BDAY.bn} <span>${BDAY.say}</span></p><h1>${BDAY.title}</h1>${BDAY.text.map(t=>`<p>${t}</p>`).join('')}<button class="go" data-a="close">Thank you!</button></div></div>`,'full night');playClip()}
function settings(){sheet(`<h2>Settings</h2><label for="voice">Phone voice, for single words and your own phrases</label><select id="voice">${voiceOpts()}</select><button class="mini w" data-a="say" data-t="Hello Isa! No tension. You can do this.">Test the sound</button>
 <label class="chk"><input type="checkbox" id="snd" data-a="snd" ${S.sound?'checked':''}><span><b>Sounds for right and wrong</b></span></label>
 <h3>Save your progress</h3><p class="sub">Your progress lives only on this phone. Copy this code sometimes and send it to yourself. ${saveOK?'':'<b>Right now this browser does not save anything. Copy the code before you close the app.</b>'}</p><button class="mini w" data-a="code">Copy my code</button><textarea id="code" rows="2" placeholder="Paste a code here to get everything back" aria-label="Progress code"></textarea><button class="mini w" data-a="load">Load this code</button><p id="cmsg" role="status"></p>`)}
function hello(){open(`<div class="end hi"><div class="pic">${scene(0,14)}</div><h1>Namaste, Isa!</h1><p>In March you go to Kolkata. To help people, and to teach.</p><p>This little app goes with you: ten chapters, ten minutes a day. You don’t need perfect English. You need your hands, your heart, and a few good sentences.</p><p>Rudi comes too. He takes the photos. We are sorry in advance.</p><button class="go" data-a="hi">Let’s go!</button><p class="note">Tip: tap Share in Safari and choose “Add to Home Screen”. Then always open the app from there, so that it remembers your progress.</p></div>`,'lesson done')}

let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){return false}};
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify({...S,pro:localStorage.getItem(PRO)||undefined}))));

const A={
 tab:v=>{tab=v;render(1)},ch:v=>{S.ch=+v;save();render(1)},stop:v=>start(S.ch,+v),mix:()=>start(S.ch,'mix'),tree:()=>{tab='trip';seg='tree';render(1)},
 chk:(v,b)=>{const was=S.chk[v];S.chk[v]=b.type==='checkbox'?b.checked:true;save();if(b.type!=='checkbox'){toast('Booked! Now it is real.');render()}},
 miss:(v,b)=>{S.miss[v]=b.checked;save();if(b.checked)toast(one(CHEERS))},
 seg:v=>{seg=v;const y=$('#main').scrollTop;render();$('#main').scrollTop=Math.min(y,170)},filt:v=>{filt=v;render()},cat:v=>{cat=+v;const x=$('.chips').scrollLeft;render();$('.chips').scrollLeft=x},
 show:v=>showP(v),say:(v,b)=>speak(b.dataset.t,{tap:1,v:b.dataset.w}),slow:(v,b)=>speak(b.dataset.t,{tap:1,slow:1}),bn:(v,b)=>speak(b.dataset.t,{lang:'bn'}),
 star:v=>{if(S.star[v])delete S.star[v];else S.star[v]=1;save();showP(v)},
 own:()=>{const e=$('#own-en').value.trim(),d=$('#own-de').value.trim();if(!e)return $('#own-en').focus();S.own.push({id:Date.now(),en:e,de:d});S.draft.en=S.draft.de='';save();render();toast('Saved in “My own phrases”.')},
 del:v=>{S.own=S.own.filter(x=>'o.'+x.id!==v);delete S.star[v];save();close()},
 streak:streakSheet,clipsnd:(v,b)=>{const x=$('video',b.parentNode);if(!x)return;if(x.muted){x.muted=false;x.currentTime=0;x.play().catch(()=>{x.muted=true;spk(x)})}else x.muted=true;spk(x)},
 photo,unphoto,pet:v=>{if(LT)LT.pet(v)},
 pain:painCard,face:(v,b)=>{$$('.faces button').forEach(x=>x.classList.toggle('on',x===b))},breathe,party,set:settings,close,
 nope:()=>{const d=diff(BD,mid());toast(`No peeking! ${d} day${d===1?'':'s'} to go.`)},
 rudi:v=>rudiSheet(v),copy:async v=>{const m=$('#msg');if(!m.value.trim())return m.focus();if(await copy(m.value)){toast('Copied. Now paste it to Rudi!');S.rudi[v]=1;save()}else{m.select();toast('Please copy the text by hand.')}},
 rdone:v=>{S.rudi[v]=1;save();close();toast('Rudi is proud of you.')},
 snd:(v,b)=>{S.sound=b.checked;save()},
 code:async()=>{const t=enc();if(await copy(t))$('#cmsg').textContent='Copied. Send it to yourself.';else{$('#code').value=t;$('#code').select();$('#cmsg').textContent='Please copy the text by hand.'}},
 load:()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim()))));if(!o||typeof o.done!=='object'||!Array.isArray(o.own)||!Array.isArray(o.days))throw 0;if(typeof o.pro==='string'){try{const q=JSON.parse(o.pro);if(q&&typeof q.found==='object')localStorage.setItem(PRO,o.pro)}catch(e){}}delete o.pro;S={...FRESH,...o,ch:Math.min(CH.length-1,Math.max(0,o.ch|0))};save();close();toast('Welcome back! Everything is here.')}catch(e){$('#cmsg').textContent='This code does not work. Did you copy all of it?'}},
 hi:()=>{S.hello=true;save();close()},
 quit:()=>{TK=null;close()},next:()=>{L0.i++;step()},noear:()=>{L0.noEar=true;step()},
 o:(v,b)=>{if(L0.locked)return;const x=L0.x,bs=$$('.opts button');bs.forEach(z=>z.disabled=true);bs[x.good].classList.add('good');if(+v!==x.good)b.classList.add('bad');result(+v===x.good)},
 tile:v=>{if(L0.locked)return;L0.sel.push(+v);tiles()},untile:v=>{if(L0.locked)return;L0.sel.splice(+v,1);tiles()},
 check:()=>{const x=L0.x,a=L0.sel.map(i=>x.tiles[i]).join(' ');result(a.toLowerCase()===x.words.join(' ').toLowerCase())},
 m:(v,b)=>{const l=L0;if(b.classList.contains('ok'))return;if(b.dataset.s==='e')speak(b.textContent);if(!l.m||l.m.dataset.s===b.dataset.s){l.m?.classList.remove('sel');l.m=b;b.classList.add('sel');return}const a=l.m;l.m=null;a.classList.remove('sel');if(a.dataset.k===b.dataset.k){[a,b].forEach(z=>z.classList.add('ok'));mark(a.dataset.k,true);if(!--l.left){ding(true);$('#foot').innerHTML='<button class="go" data-a="next">Continue</button>'}}else{ding(false);[a,b].forEach(z=>{z.classList.add('bad');setTimeout(()=>z.classList.remove('bad'),450)})}},
 t:(v,b)=>talkPick(b,+v),talkend:()=>{const c=TK.c;TK=null;L0={c,s:4,wrong:0};finish()},
 de:(v,b)=>{b.outerHTML=`<small>${esc(b.dataset.t)}</small>`},
 nextch:()=>{S.ch=Math.min(CH.length-1,S.ch+1);save();close();$('#main').scrollTop=0},
};
function tiles(){const x=L0.x;$('#slot').innerHTML=L0.sel.map((i,n)=>`<button data-a="untile" data-v="${n}">${esc(x.tiles[i])}</button>`).join('');$$('#tiles button').forEach((b,i)=>b.disabled=L0.sel.includes(i));$('#foot .go').disabled=!L0.sel.length}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');
 if(L0&&L0.x&&L0.x.t==='body'&&!L0.locked){const s=e.target.closest('#body');if(s){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());let best=1e9,w='';for(const k in BODY)for(const q of BODY[k]){const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<best){best=d;w=k}}const ok=w===L0.x.word&&best<34;$('#hits').innerHTML=BODY[L0.x.word].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="#3fae5a" fill-opacity=".45" stroke="#1d7a38" stroke-width="3"/>`).join('')+(ok?'':`<circle cx="${p.x}" cy="${p.y}" r="7" fill="#e5484d"/>`);result(ok);return}}
 if(b&&!b.disabled&&A[b.dataset.a])A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='find'){find=t.value;$('#plist').innerHTML=phraseList()}else if(t.dataset.d){S.diary[t.dataset.d]=t.value;save()}else if(t.dataset.my){S.my[t.dataset.my]=t.value;save()}else if(t.id==='msg'){S.draft['r'+t.dataset.r]=t.value;save();useMarks()}else if(t.id==='own-en'||t.id==='own-de'){S.draft[t.id.slice(4)]=t.value;save()}});
document.addEventListener('change',e=>{if(e.target.id==='voice'){S.voice=e.target.value;save()}});
document.addEventListener('keydown',e=>{if($('#big')){if(e.key==='Escape')unphoto();if(e.key==='Tab')e.preventDefault();return}if(e.key==='Escape'&&!ov.hidden&&!L0&&!TK&&S.hello)close()});
setInterval(()=>{const b=$('#board');if(b&&ov.hidden)b.innerHTML=board()},1000);
let today=iso(mid());document.addEventListener('visibilitychange',()=>{if(!document.hidden&&iso(mid())!==today){today=iso(mid());if(ov.hidden)render()}});
$('#tabs').innerHTML=[['path','Path','path'],['book','Phrasebook','book'],['trip','Trip','bag']].map(x=>`<button data-a="tab" data-v="${x[0]}">${I[x[2]]}${x[1]}</button>`).join('');
render(1);
if(location.hash==='#party')party();else if(!S.hello)hello();
