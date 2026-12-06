
{
"use strict";
const HANDLE="@ekonomiawam"; // ganti dengan akunmu
const BASE_URL=location.href.split("#")[0];
const SORA='Sora, "Plus Jakarta Sans", system-ui, sans-serif',PJS='"Plus Jakarta Sans", system-ui, sans-serif';
const SYM={
 G:["M50 8 83 21v25c0 22-14 37-33 47C31 83 17 68 17 46V21Z","m36 51 10 10 20-23"],
 A:["M50 16a34 34 0 1 1 0 68a34 34 0 1 1 0-68Z","M62 38 55 55 38 62 45 45Z"],
 E:["m12 82 27-43 13 20 11-17 25 40Z","M52 39V12m0 0 20 9-20 9"],
 F:["M46 14C48 36 56 44 78 46C56 48 48 56 46 78C44 56 36 48 14 46C36 44 44 36 46 14Z","M78 6C79 14 82 17 90 18C82 19 79 22 78 30C77 22 74 19 66 18C74 17 77 14 78 6Z","M76 64C77 70 80 73 86 74C80 75 77 78 76 84C75 78 72 75 66 74C72 73 75 70 76 64Z"],
 V:["M50 84C23 66 13 48 19 33c7-17 25-18 31-2 6-16 24-15 31 2 6 15-4 33-31 51Z"],
 B:["M15 80V59h20v21M40 80V40h20v40M65 80V20h20v60","m75 8 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"]
};
const ARCH={
 G:{name:"Guardian",color:"#168c88",strengths:["Tenang di tengah perubahan","Menghargai kestabilan","Menjaga hal yang penting"]},
 A:{name:"Architect",color:"#5366d8",strengths:["Melihat gambaran besar","Mempertimbangkan pilihan","Menyukai kejelasan"]},
 E:{name:"Explorer",color:"#e88743",strengths:["Terbuka pada kemungkinan","Berani mencoba","Cepat menangkap peluang"]},
 F:{name:"Free Spirit",color:"#df668a",strengths:["Menghargai pengalaman","Menikmati momen","Mengutamakan kebebasan"]},
 V:{name:"Giver",color:"#48a77b",strengths:["Peka terhadap sekitar","Senang berbagi","Mengutamakan kebersamaan"]},
 B:{name:"Builder",color:"#c99a32",strengths:["Berorientasi tumbuh","Tekun mengembangkan diri","Melihat potensi jangka panjang"]}
};
const ORDER=["G","A","E","F","V","B"];
const ANI={
 G:["M50 26c14 0 24 12 24 27S64 78 50 78 26 68 26 53 36 26 50 26Z","M50 40 61 46v12l-11 6-11-6V46Z","M50 40V27M61 46l11-8M61 58l11 8M50 64v14M39 58l-11 8M39 46l-11-8","M50 9a7 7 0 1 1 0 14a7 7 0 1 1 0-14Z","M28 36 11 38c-2 6 3 11 16 12","M72 36 89 38c2 6-3 11-16 12","M33 72 24 86l12-3","M67 72 76 86l-12-3"],
 A:["M25 30 33 17 42 28H58L67 17 75 30V58C75 76 64 86 50 86S25 76 25 58Z","M38 38a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z","M62 38a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z","M38 48h.01M62 48h.01","M45 58h10l-5 9Z","M38 75q4 5 8 0q4 5 8 0q4 5 8 0"],
 E:["M20 90C16 66 22 44 36 30C46 20 60 16 71 21C76 24 78 27 78 30C88 33 94 41 90 52C88 58 83 57 81 52L71 48C69 57 64 62 64 70V90","M52 29C58 25 66 26 74 31","M62 37h.01","M30 62 40 70M26 74 36 82M42 50 50 58"],
 F:["M50 48C40 26 22 14 12 22c-5 12 4 28 20 30Z","M50 52C40 56 24 58 20 72c4 12 20 12 28-4 2-4 3-9 2-16Z","M50 48C60 26 78 14 88 22c5 12-4 28-20 30Z","M50 52C60 56 76 58 80 72c-4 12-20 12-28-4-2-4-3-9-2-16Z","M50 34V80","M50 34C46 26 42 20 37 17M50 34C54 26 58 20 63 17","M30 36h.01M70 36h.01M33 68h.01M67 68h.01"],
 V:["M33 30C14 24 6 40 10 58c3 10 14 14 22 8","M67 30C86 24 94 40 90 58c-3 10-14 14-22 8","M33 30C40 22 60 22 67 30","M33 32C33 48 38 58 45 64","M67 32C67 48 62 58 55 64","M45 36V76c0 9 10 9 10 0V36","M38 42h.01M62 42h.01","M39 62C31 64 28 72 33 80","M61 62C69 64 72 72 67 80"],
 B:["M50 32c10 0 18 11 18 24S60 82 50 82 32 69 32 56 40 32 50 32Z","M32.5 52h35M33 64h34M38 74h24","M50 16a8 8 0 1 1 0 16a8 8 0 1 1 0-16Z","M46 17 41 8M54 17 59 8","M37 44C26 42 14 34 16 22c10-4 22 4 26 18","M63 44C74 42 86 34 84 22c-10-4-22 4-26 18","M50 82v8"]
};
const ANIMAL={
 G:{n:"Penyu",t:"tenang, tangguh, dan tahu cara berlindung"},
 A:{n:"Burung Hantu",t:"melihat lebih dalam saat orang lain ragu"},
 E:{n:"Elang",t:"melihat peluang dari ketinggian"},
 F:{n:"Kupu-kupu",t:"ringan, berwarna, dan bebas"},
 V:{n:"Gajah",t:"ingatannya kuat dan setia pada kawanan"},
 B:{n:"Lebah",t:"tekun membangun, hasilnya manis"}
};
const MONEYP={
 G:"Di urusan uang, kamu biasanya paling tenang kalau ada pegangan: dana cadangan, catatan yang jelas, dan sedikit kejutan.",
 A:"Di urusan uang, kamu biasanya menimbang dulu: membandingkan pilihan, menghitung dampaknya, baru memutuskan.",
 E:"Di urusan uang, kamu biasanya tertarik pada peluang baru dan berani mencoba hal yang belum banyak dicoba orang.",
 F:"Di urusan uang, kamu biasanya ingin uang ikut membeli pengalaman dan kebebasan, bukan sekadar menumpuk angka.",
 V:"Di urusan uang, kamu biasanya paling senang ketika uangmu ikut membuat orang di sekitarmu merasa terbantu.",
 B:"Di urusan uang, kamu biasanya melihat uang sebagai bahan bangunan: disisihkan sedikit demi sedikit untuk sesuatu yang tumbuh."
};
const MONEYS={
 G:"Sisi Guardian membuatmu tetap menjaga pijakan.",
 A:"Sisi Architect membuatmu menyukai rencana yang jelas.",
 E:"Sisi Explorer membuatmu terbuka pada kemungkinan baru.",
 F:"Sisi Free Spirit membuatmu tak lupa menikmati hasilnya.",
 V:"Sisi Giver membuatmu selalu ingat orang-orang yang kamu sayangi.",
 B:"Sisi Builder membuatmu sabar memikirkan jangka panjang."
};
const DUO={G:"E",A:"F",E:"G",F:"A",V:"B",B:"V"};
const DUOTEXT={G:"Kamu menjaga pijakan, dia membuka kemungkinan. Bareng, kalian berani melangkah tanpa kehilangan arah.",A:"Kamu membawa peta, dia membawa rasa. Bareng, rencana terasa lebih hidup.",E:"Kamu membawa keberanian, dia membawa pijakan. Bareng, petualanganmu punya jalan pulang.",F:"Kamu membawa warna, dia membawa arah. Bareng, hidup terasa seru dan tetap terarah.",V:"Kamu membawa kehangatan, dia membawa kemampuan. Bareng, kebaikan bisa tumbuh lebih jauh.",B:"Kamu membangun kemampuan, dia membawa makna. Bareng, kerja kerasmu terasa berarti bagi banyak orang."};
const QUIPS=["Noted.","Jujur banget, suka.","Menarik. Lanjut.","Kebaca banget kamu orangnya.","Pilihan yang kamu banget.","Oke, ini mulai seru.","Satu lagi tentang kamu.","Tuh kan, kamu punya pola.","Tetap jujur ya, kamu bagus.","Siap, dicatat."];
const BREAKS={
 6:{kick:"Pemanasan selesai",title:"Seperempat jalan. Aman.",text:"Pola pertamamu sudah mulai terbentuk. Tidak ada jawaban ideal, cukup yang paling kamu banget."},
 12:{kick:"Setengah jalan",title:"Plot twist-nya mulai kelihatan.",text:"Beberapa warna mulai menonjol dari pilihanmu. Artinya apa? Rahasia sampai situasi terakhir."},
 18:{kick:"Lap terakhir",title:"Tinggal 6 situasi lagi.",text:"Profilmu hampir lengkap. Enam situasi terakhir ikut menentukan sisi pendampingmu."}
};
const $=id=>document.getElementById(id);
const STORE="tkk_v3_answers";
const color=k=>ARCH[k].color;
let answers=Array(Q.length).fill(null),idx=0,result=null,fmt="story",advT=null,DL=null,uid=0;
const seenBreaks=new Set(),cards={};
if(window.claude&&typeof window.claude.use==="function"){try{window.claude.use("downloads").then(d=>{DL=d}).catch(()=>{})}catch(e){}}
const screen=id=>{document.querySelectorAll(".screen").forEach(x=>x.classList.toggle("active",x.id===id));window.scrollTo({top:0,behavior:"instant"})};
const toast=m=>{const el=$("toast");el.textContent=m;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2600)};
function loadAnswers(){try{const a=JSON.parse(localStorage.getItem(STORE));if(Array.isArray(a)&&a.length===Q.length)answers=a.map(x=>x&&ORDER.includes(x)?x:null)}catch(e){}}
function saveAnswers(){try{localStorage.setItem(STORE,JSON.stringify(answers))}catch(e){}}
const tally=()=>{const s=Object.fromEntries(ORDER.map(k=>[k,0]));answers.forEach(k=>{if(k)s[k]++});return s};
function scoreAnswers(){const scores=tally(),last=Object.fromEntries(ORDER.map(k=>[k,-1]));answers.forEach((k,i)=>{if(k)last[k]=i});
 const rank=[...ORDER].sort((a,b)=>scores[b]-scores[a]||last[b]-last[a]);return {scores,rank}}
const rel=scores=>{const mx=Math.max(1,...ORDER.map(k=>scores[k]));return k=>Math.max(.14,scores[k]/mx)};
function auraGradient(sc){const tot=ORDER.reduce((a,k)=>a+sc[k],0);if(!tot)return "conic-gradient(var(--line),var(--surface2),var(--line))";
 let acc=0;const st=ORDER.filter(k=>sc[k]).sort((a,b)=>sc[b]-sc[a]).map(k=>{const f=acc/tot*100;acc+=sc[k];return `${color(k)} ${f.toFixed(1)}% ${(acc/tot*100).toFixed(1)}%`});return `conic-gradient(${st.join(",")})`}
const setAura=(el,sc)=>el.style.setProperty("--aura",auraGradient(sc));
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const mix=(h,t)=>{const n=parseInt(h.slice(1),16),f=v=>Math.round(v+(255-v)*t);return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};

/* ikon dan lencana */
const symPaths=(k,stroke,sw=5)=>SYM[k].map(d=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const symSVG=k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${symPaths(k,"#fff")}</svg>`;
const vAng=n=>(-60+n*60)*Math.PI/180;
const hexPts=R=>Array.from({length:6},(_,n)=>[200+R*Math.cos(vAng(n)),200+R*Math.sin(vAng(n))]);
const symPos=i=>{const a=(-90+i*60)*Math.PI/180;return [200+120*Math.cos(a),200+120*Math.sin(a)]};
const aniPaths=(k,stroke,sw=6)=>ANI[k].map(d=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const f1=n=>n.toFixed(1);
function emblem(k,s){
 const c1=color(k),c2=s?color(s):c1,id="gr"+(uid++),hx=hexPts(186).map(p=>f1(p[0])+","+f1(p[1])).join(" ");
 let sp="";
 for(let n=0;n<6;n++){const c=Math.cos(vAng(n)),sn=Math.sin(vAng(n));
  sp+=`<line x1="${f1(200+80*c)}" y1="${f1(200+80*sn)}" x2="${f1(200+176*c)}" y2="${f1(200+176*sn)}" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><circle cx="${f1(200+176*c)}" cy="${f1(200+176*sn)}" r="5" fill="#fff" opacity=".75"/>`}
 let sy="";
 ORDER.forEach((key,i)=>{const [x,y]=symPos(i),lit=key===k||key===s,tr=`translate(${f1(x-26)} ${f1(y-26)}) scale(.52)`;
  if(lit)sy+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="31" fill="#fff"/>`+(key===k?`<circle cx="${f1(x)}" cy="${f1(y)}" r="39" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/>`:"")+`<g transform="${tr}">${symPaths(key,color(key),9)}</g>`;
  else sy+=`<g opacity=".5" transform="${tr}">${symPaths(key,"#fff",9)}</g>`});
 return `<svg viewBox="0 0 400 400" role="img" aria-label="Lencana ${ARCH[k].name}, berlambang ${ANIMAL[k].n}${s?", sisi "+ARCH[s].name:""}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}h" cx=".32" cy=".25" r=".62"><stop stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <polygon points="${hx}" fill="url(#${id})" stroke="url(#${id})" stroke-width="16" stroke-linejoin="round"/><polygon points="${hx}" fill="url(#${id}h)"/>${sp}${sy}
 <circle cx="200" cy="200" r="74" fill="#191632" stroke="#fff" stroke-width="6"/><g transform="translate(145 145) scale(1.1)">${aniPaths(k,"#fff",6)}</g></svg>`;
}
function buildHero(){
 $("orbit").innerHTML=`<div class="core"><div class="ring"></div><span>?</span></div>`+ORDER.map((k,i)=>{const a=i*Math.PI/3;return `<div class="ob" style="left:${(50+36*Math.cos(a)).toFixed(1)}%;top:${(50+34*Math.sin(a)).toFixed(1)}%"><div style="background:${color(k)};animation-delay:${(-i*.7).toFixed(1)}s">${symSVG(k)}</div></div>`}).join("");
 const keys=Object.keys(C),pill=key=>`<span class="mq" style="background:${color(key[0])}">${C[key][0]}</span>`;
 const row=(arr,cls)=>`<div class="row ${cls}">${arr.map(pill).join("")}${arr.map(pill).join("")}</div>`;
 $("marquee").innerHTML=row(keys.slice(0,15),"")+row(keys.slice(15),"rev");
 document.querySelectorAll(".vi").forEach(e=>{e.innerHTML=symSVG(e.dataset.k)});
 const fk=friendCode();if(fk){$("friend").hidden=false;$("friendBadge").innerHTML=emblem(fk[0],fk[1]);$("friendName").textContent=C[fk][0]}
}
function friendCode(){try{const m=location.hash.match(/^#dari-([a-z]{2})$/i);if(m){const k=m[1].toUpperCase();if(C[k])return k}}catch(e){}return null}
function updateStart(){const n=answers.filter(Boolean).length;
 $("startLabel").textContent=n===0?"Mulai kenali diriku":n===Q.length?"Lihat hasilku":`Lanjutkan tes (${n}/${Q.length})`;$("restartLink").hidden=n===0}

/* kuis */
function renderSegs(){$("segs").innerHTML=answers.map((k,i)=>`<i class="${i===idx?"cur":""}" style="${k?`background:${color(k)}`:""}"></i>`).join("");$("segs").setAttribute("aria-valuenow",answers.filter(Boolean).length)}
function showQuestion(){
 const q=Q[idx],sel=answers[idx],rot=idx%6,opts=[...q.o.slice(rot),...q.o.slice(0,rot)];
 $("stepCount").textContent=`Situasi ${idx+1} dari ${Q.length}`;$("chapterLabel").textContent=q.chapter;
 const secs=(Q.length-idx)*9;$("eta").textContent=secs<60?"kurang dari 1 menit":"± "+Math.ceil(secs/60)+" menit lagi";
 $("questionCategory").textContent=q.cat;
 const qt=$("questionText");qt.textContent=q.q;qt.style.animation="none";void qt.offsetWidth;qt.style.animation="";
 $("options").innerHTML=opts.map(([k,t],n)=>`<button type="button" class="option${sel===k?" selected":""}" data-key="${k}" aria-pressed="${sel===k}"><span class="letter">${String.fromCharCode(65+n)}</span><span class="choice-text">${t}</span></button>`).join("");
 $("quip").classList.remove("show");$("skipBtn").hidden=!sel;
 renderSegs();setAura($("auraMini"),tally());
}
function pick(btn){
 answers[idx]=btn.dataset.key;saveAnswers();
 [...$("options").children].forEach(b=>{const on=b===btn;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on))});
 renderSegs();setAura($("auraMini"),tally());
 try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
 const qp=$("quip");qp.textContent=QUIPS[(idx*7+3)%QUIPS.length];qp.classList.add("show");
 clearTimeout(advT);advT=setTimeout(goNext,560);
}
$("options").addEventListener("click",e=>{const b=e.target.closest(".option");if(b)pick(b)});
function goNext(){
 clearTimeout(advT);if(!answers[idx])return;
 if(idx===Q.length-1){reveal();return}
 idx++;
 if(BREAKS[idx]&&!seenBreaks.has(idx)){seenBreaks.add(idx);showBreak();return}
 showQuestion();
}
function showBreak(){
 const b=BREAKS[idx],sc=tally(),top=ORDER.filter(k=>sc[k]).sort((a,c)=>sc[c]-sc[a]).slice(0,2);
 setAura($("breakOrb"),sc);$("breakKick").textContent=b.kick;$("breakTitle").textContent=b.title;$("breakText").textContent=b.text;
 $("breakDots").innerHTML=top.map(k=>`<i style="background:${color(k)}"></i>`).join("");
 const secs=(Q.length-idx)*9;$("breakTease").textContent=(top.length>1?"Dua warna mulai menonjol":"Satu warna mulai menonjol")+" · "+(secs<60?"kurang dari 1 menit lagi":"± "+Math.ceil(secs/60)+" menit lagi");
 screen("break");
}
$("breakContinue").onclick=()=>{screen("quiz");showQuestion()};
$("skipBtn").onclick=goNext;
$("backBtn").onclick=()=>{clearTimeout(advT);if(idx>0){idx--;showQuestion()}else{updateStart();screen("intro")}};
$("startBtn").onclick=()=>{const n=answers.filter(Boolean).length;if(n===Q.length){reveal();return}const f=answers.findIndex(x=>!x);idx=f<0?0:f;screen("quiz");showQuestion()};
$("restartLink").onclick=()=>{answers=Array(Q.length).fill(null);saveAnswers();idx=0;seenBreaks.clear();updateStart();screen("quiz");showQuestion()};
document.addEventListener("keydown",e=>{
 if(!$("quiz").classList.contains("active"))return;
 if(/^[1-6]$/.test(e.key)){const b=$("options").children[+e.key-1];if(b)pick(b)}
 else if(e.key==="ArrowLeft")$("backBtn").click();
 else if((e.key==="ArrowRight"||e.key==="Enter")&&answers[idx]&&document.activeElement.tagName!=="BUTTON")goNext();
});

/* pengungkapan */
function reveal(){
 setAura($("loadOrb"),tally());screen("loading");
 const msgs=["Membaca pola pilihanmu…","Menyusun peta kecenderungan…","Menyiapkan lencanamu…"];let n=0;$("loadingText").textContent=msgs[0];
 const timer=setInterval(()=>{$("loadingText").textContent=msgs[Math.min(++n,2)]},780);
 setTimeout(()=>{clearInterval(timer);finish()},2400);
}
function radarSVG(scores){
 const v=rel(scores),cx=200,cy=168,R=108;
 const pt=(f,i,r=R)=>{const a=-Math.PI/2+i*Math.PI/3;return [cx+r*f*Math.cos(a),cy+r*f*Math.sin(a)]};
 const poly=a=>a.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
 let s="";
 [.25,.5,.75,1].forEach(f=>{s+=`<polygon points="${poly(ORDER.map((_,i)=>pt(f,i)))}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`});
 ORDER.forEach((k,i)=>{const [x,y]=pt(1,i);s+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line)"/>`});
 const pts=ORDER.map((k,i)=>pt(v(k),i));
 s+=`<g class="grow"><polygon points="${poly(pts)}" fill="${color(result.p)}" fill-opacity=".3" stroke="${color(result.p)}" stroke-width="3.5" stroke-linejoin="round"/>`+pts.map(([x,y],i)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${color(ORDER[i])}" stroke="var(--surface)" stroke-width="2.5"/>`).join("")+`</g>`;
 ORDER.forEach((k,i)=>{const [x,y]=pt(1,i,146),an=Math.abs(x-cx)<5?"middle":x>cx?"start":"end";s+=`<text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="${an}" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="13" font-weight="800" fill="${color(k)}">${ARCH[k].name}</text>`});
 return `<svg viewBox="0 0 400 340" role="img" aria-label="Radar enam dimensi">${s}</svg>`;
}
function finish(){
 const {scores,rank}=scoreAnswers(),p=rank[0],s=rank[1],c=C[p+s],d=DUO[p];
 result={p,s,c,scores,rank,pro:PRO[p+s],code:p+s};
 for(const k in cards){URL.revokeObjectURL(cards[k].url);delete cards[k]}
 const h=$("resultHero");h.style.setProperty("--r1",color(p));h.style.setProperty("--r2",color(s));
 $("resultBadge").innerHTML=emblem(p,s);$("resultName").textContent=c[0];
 $("resultTypes").innerHTML=`<span class="chip">${ARCH[p].name} · ${ANIMAL[p].n}</span><span class="chip">sisi ${ARCH[s].name}</span>`;
 $("animalLine").innerHTML=`Lambangmu: <b>${ANIMAL[p].n}</b>, ${ANIMAL[p].t}.`;
 $("resultQuote").textContent="“"+c[1]+"”";
 $("resultProclamation").textContent=result.pro;
 $("strengths").innerHTML=[...ARCH[p].strengths.slice(0,2),ARCH[s].strengths[0]].map((x,i)=>`<span class="sticker" style="background:${mix(color(i<2?p:s),.62)}">${x}</span>`).join("");
 $("resultTagline").textContent="Dua sisi yang menonjol dalam caramu memandang uang.";
 $("resultMoney").textContent=MONEYP[p]+" "+MONEYS[s];$("resultStrength").textContent=c[2];$("resultHidden").textContent=c[3];$("resultTry").textContent=c[4];
 $("radar").innerHTML=radarSVG(scores);
 const v=rel(scores);
 $("bars").innerHTML=rank.map(k=>`<div class="bar-row"><b><i class="d" style="background:${color(k)}"></i>${ARCH[k].name}</b><div class="tr"><i style="width:${Math.round(v(k)*100)}%;background:${color(k)}"></i></div><span>${scores[k]} pilihan</span></div>`).join("");
 $("trail").innerHTML=answers.map(k=>`<i style="background:${k?color(k):"var(--line)"}"></i>`).join("");
 $("duoBadge").innerHTML=emblem(d);$("duoTitle").textContent="Paling melengkapimu: "+ARCH[d].name;$("duoText").textContent=DUOTEXT[p]+" Tag satu temanmu yang tipe ini dan bandingkan hasil kalian.";
 const txt=shareText(),u=encodeURIComponent(shareUrl()),en=encodeURIComponent(txt);
 $("socialLinks").innerHTML=[["WhatsApp",`https://wa.me/?text=${en}`],["Facebook",`https://www.facebook.com/sharer/sharer.php?u=${u}`],["X",`https://twitter.com/intent/tweet?text=${en}`],["Threads",`https://www.threads.net/intent/post?text=${en}`]].map(([n,l])=>`<a href="${l}" target="_blank" rel="noopener noreferrer">${n}</a>`).join("");
 $("waBtn").href=`https://wa.me/?text=${encodeURIComponent("Aku dapat "+c[0]+". Kamu tipe yang mana? "+shareUrl())}`;
 document.querySelectorAll(".gallery-item").forEach(e=>e.classList.toggle("mine",e.dataset.key===result.code));
 fmt="story";setFmtUI();screen("result");renderCardPreview();confetti();
}
const shareUrl=()=>BASE_URL+"#dari-"+result.code.toLowerCase();
const shareText=()=>`Hasil Tes Kompas Diriku: ${result.c[0]} (${ANIMAL[result.p].n} · ${ARCH[result.p].name}, sisi ${ARCH[result.s].name}). “${result.pro}” Kamu tipe yang mana? ${shareUrl()}`;

/* confetti */
function confetti(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const cv=$("confetti"),x=cv.getContext("2d"),W=cv.width=innerWidth,H=cv.height=innerHeight,cols=[color(result.p),color(result.s),"#cdf564","#ffffff","#ff9ccf"];
 const P=Array.from({length:90},()=>({x:W/2+(Math.random()-.5)*80,y:H*.3,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,r:4+Math.random()*5,c:cols[Math.random()*cols.length|0],rot:Math.random()*6,vr:(Math.random()-.5)*.4}));
 let t=0;(function f(){x.clearRect(0,0,W,H);t++;P.forEach(q=>{q.vy+=.36;q.x+=q.vx;q.y+=q.vy;q.vx*=.99;q.rot+=q.vr;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillStyle=q.c;x.globalAlpha=Math.max(0,1-t/120);x.fillRect(-q.r,-q.r/2,q.r*2,q.r);x.restore()});if(t<120)requestAnimationFrame(f);else x.clearRect(0,0,W,H)})();
}

/* kartu */
const fontsReady=async()=>{try{await Promise.all(['800 60px Sora','700 40px Sora','600 30px "Plus Jakarta Sans"','800 30px "Plus Jakarta Sans"'].map(f=>document.fonts.load(f,"Aa")));await document.fonts.ready}catch(e){}};
function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
function glow(x,cx,cy,r,col,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,x.canvas.width,x.canvas.height)}
function wrapCanvas(x,text,cx,y,maxW,lh){const words=text.split(/\s+/);let line="",lines=[];
 for(const w of words){const t=line?line+" "+w:w;if(x.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t}
 if(line)lines.push(line);lines.forEach((l,i)=>x.fillText(l,cx,y+i*lh));return lines.length}
function drawBadge(x,X,Y,size,p,s){
 const k=size/400;x.save();x.translate(X,Y);x.scale(k,k);
 const g=x.createLinearGradient(0,0,400,400);g.addColorStop(0,color(p));g.addColorStop(1,color(s));
 const hp=hexPts(186),hex=()=>{x.beginPath();hp.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
 hex();x.fillStyle=g;x.fill();x.strokeStyle=g;x.lineWidth=16;x.lineJoin="round";x.stroke();
 const h=x.createRadialGradient(128,100,0,128,100,250);h.addColorStop(0,"rgba(255,255,255,.38)");h.addColorStop(1,"rgba(255,255,255,0)");hex();x.fillStyle=h;x.fill();
 x.lineCap="round";
 for(let n=0;n<6;n++){const c=Math.cos(vAng(n)),sn=Math.sin(vAng(n));
  x.strokeStyle="rgba(255,255,255,.3)";x.lineWidth=3;x.beginPath();x.moveTo(200+80*c,200+80*sn);x.lineTo(200+176*c,200+176*sn);x.stroke();
  x.fillStyle="rgba(255,255,255,.75)";x.beginPath();x.arc(200+176*c,200+176*sn,5,0,7);x.fill()}
 const glyph=(paths,tx,ty,sc,stroke,sw)=>{x.save();x.translate(tx,ty);x.scale(sc,sc);x.strokeStyle=stroke;x.lineWidth=sw;x.lineCap="round";x.lineJoin="round";paths.forEach(d=>x.stroke(new Path2D(d)));x.restore()};
 ORDER.forEach((key,i)=>{const [px,py]=symPos(i),lit=key===p||key===s;
  if(lit){x.fillStyle="#fff";x.beginPath();x.arc(px,py,31,0,7);x.fill();
   if(key===p){x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=4;x.beginPath();x.arc(px,py,39,0,7);x.stroke()}
   glyph(SYM[key],px-26,py-26,.52,color(key),9)}
  else{x.save();x.globalAlpha=.5;glyph(SYM[key],px-26,py-26,.52,"#fff",9);x.restore()}});
 x.fillStyle="#191632";x.strokeStyle="#fff";x.lineWidth=6;x.beginPath();x.arc(200,200,74,0,7);x.fill();x.stroke();
 glyph(ANI[p],145,145,1.1,"#fff",6);
 x.restore();
}
async function drawCard(kind){
 await fontsReady();
 const {p,s,c,scores,pro}=result,story=kind==="story",W=1080,H=story?1920:1350;
 const cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
 x.fillStyle="#191632";x.fillRect(0,0,W,H);
 glow(x,W*.12,H*.1,820,color(p),.6);glow(x,W*.92,H*.92,900,color(s),.55);glow(x,W*.5,H*.3,520,"#ffffff",.07);
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<48;i++){x.fillStyle=`rgba(255,255,255,${(.12+rnd()*.35).toFixed(2)})`;x.beginPath();x.arc(rnd()*W,rnd()*H,1.5+rnd()*3,0,7);x.fill()}
 x.textAlign="center";x.textBaseline="alphabetic";
 x.fillStyle="rgba(255,255,255,.75)";x.font=`700 34px ${PJS}`;x.fillText("KOMPAS DIRIKU",W/2,story?112:92);
 const bs=story?500:390,by=story?150:125;drawBadge(x,(W-bs)/2,by,bs,p,s);
 const lh=story?98:86;let y=by+bs+(story?118:100);
 x.fillStyle="#fff";x.font=`800 ${story?92:80}px ${SORA}`;
 const nl=wrapCanvas(x,c[0],W/2,y,940,lh);y+=(nl-1)*lh+(story?86:76);
 x.font=`700 32px ${SORA}`;
 const t1=ANIMAL[p].n+" · "+ARCH[p].name,t2="sisi "+ARCH[s].name,w1=x.measureText(t1).width+60,w2=x.measureText(t2).width+60,gap=16;let cx0=(W-(w1+w2+gap))/2;
 [[t1,w1,p],[t2,w2,s]].forEach(([t,w,k])=>{rr(x,cx0,y-38,w,60,30);x.fillStyle="rgba(255,255,255,.1)";x.fill();x.strokeStyle=color(k);x.lineWidth=3.5;x.stroke();
  x.fillStyle=color(k);x.beginPath();x.arc(cx0+28,y-8,8,0,7);x.fill();x.fillStyle="#fff";x.textAlign="left";x.fillText(t,cx0+46,y+4);x.textAlign="center";cx0+=w+gap});
 y+=story?96:90;const qlh=story?56:54;
 x.fillStyle="rgba(255,255,255,.95)";x.font=`700 ${story?40:38}px ${SORA}`;
 const ql=wrapCanvas(x,"“"+pro+"”",W/2,y,story?880:900,qlh);const qb=y+(ql-1)*qlh;
 if(story){
  const v=rel(scores),R=150,cx=W/2,cy=Math.min(1470,Math.max(1440,qb+265));
  const pt=(f,i,r=R)=>{const a=-Math.PI/2+i*Math.PI/3;return [cx+r*f*Math.cos(a),cy+r*f*Math.sin(a)]};
  x.strokeStyle="rgba(255,255,255,.2)";x.lineWidth=2;
  [.25,.5,.75,1].forEach(f=>{x.beginPath();ORDER.forEach((_,i)=>{const [a,b]=pt(f,i);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.stroke()});
  ORDER.forEach((_,i)=>{const [a,b]=pt(1,i);x.beginPath();x.moveTo(cx,cy);x.lineTo(a,b);x.stroke()});
  const pts=ORDER.map((k,i)=>pt(v(k),i));
  const gr=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);gr.addColorStop(0,rgba(color(p),.55));gr.addColorStop(1,rgba(color(s),.55));
  x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=gr;x.fill();x.strokeStyle=mix(color(p),.3);x.lineWidth=5;x.lineJoin="round";x.stroke();
  pts.forEach(([a,b],i)=>{x.fillStyle=color(ORDER[i]);x.strokeStyle="#fff";x.lineWidth=3;x.beginPath();x.arc(a,b,10,0,7);x.fill();x.stroke()});
  ORDER.forEach((k,i)=>{const [a,b]=pt(1.32,i);x.textAlign=Math.abs(a-cx)<5?"center":a>cx?"left":"right";x.fillStyle=mix(color(k),.4);x.font=`800 27px ${PJS}`;x.fillText(ARCH[k].name,a,b+9)});
  x.textAlign="center";
 }
 const cy2=H-(story?150:130);
 rr(x,W/2-300,cy2-50,600,100,30);x.fillStyle="#cdf564";x.fill();
 x.fillStyle="#191632";x.font=`800 42px ${SORA}`;x.fillText("Kamu tipe yang mana?",W/2,cy2+15);
 x.fillStyle="rgba(255,255,255,.78)";x.font=`600 30px ${PJS}`;x.fillText(`Tes gratis · ${HANDLE}`,W/2,cy2+98);
 const blob=await new Promise(r=>cv.toBlob(r,"image/png"));
 if(!blob)throw new Error("canvas");return blob;
}
async function getCard(kind){if(!cards[kind]){const blob=await drawCard(kind);cards[kind]={blob,url:URL.createObjectURL(blob)}}return cards[kind].blob}
async function renderCardPreview(){
 const my=fmt,fr=$("cardFrame");fr.classList.remove("ready");fr.dataset.fmt=fmt;
 try{await getCard(my);if(my!==fmt)return;$("cardImage").src=cards[my].url;fr.classList.add("ready")}catch(e){toast("Kartu belum bisa dibuat di perangkat ini.")}
}
function setFmtUI(){document.querySelectorAll(".fmt button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.fmt===fmt)))}
document.querySelector(".fmt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.dataset.fmt===fmt)return;fmt=b.dataset.fmt;setFmtUI();renderCardPreview()});
const fname=k=>`kompas-diri-${result.c[0].toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${k}.png`;
async function saveCard(quiet){
 try{
  const blob=await getCard(fmt);
  if(DL){try{await DL.save({filename:fname(fmt),data:blob});if(!quiet)toast("Kartu tersimpan.");return true}catch(e){if(e&&e.code==="declined")return false}}
  const a=document.createElement("a");a.href=cards[fmt].url;a.download=fname(fmt);document.body.appendChild(a);a.click();a.remove();
  if(!quiet)toast("Kartu diunduh. Cek galeri atau folder Unduhan.");return true;
 }catch(e){toast("Tekan lama gambar kartu untuk menyimpannya.");return false}
}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){return false}}
$("downloadBtn").onclick=()=>saveCard();
$("shareBtn").onclick=async()=>{
 try{
  const blob=await getCard(fmt),file=new File([blob],fname(fmt),{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:shareText()});return}
 }catch(e){if(e&&e.name==="AbortError")return}
 const copied=await copyText(shareText());const saved=await saveCard(true);
 toast(saved?(copied?"Kartu disimpan dan teks disalin. Tinggal unggah.":"Kartu disimpan. Tinggal unggah ke sosmedmu."):"Tekan lama gambar kartu untuk menyimpannya.");
};
$("copyTextBtn").onclick=async()=>toast(await copyText(shareText())?"Teks disalin.":"Gagal menyalin. Tahan dan salin manual.");
$("copyLinkBtn").onclick=async()=>toast(await copyText(shareUrl())?"Tautan tantangan disalin.":"Gagal menyalin tautan.");

/* galeri, ulang, tema */
function renderGallery(){$("galleryGrid").innerHTML=Object.keys(C).map(k=>`<div class="gallery-item" data-key="${k}">${emblem(k[0],k[1])}<b>${C[k][0]}</b><small>${ARCH[k[0]].name} · ${ARCH[k[1]].name}</small></div>`).join("")}
$("retakeBtn").onclick=()=>{answers=Array(Q.length).fill(null);saveAnswers();idx=0;result=null;seenBreaks.clear();updateStart();screen("quiz");showQuestion()};
$("clearBtn").onclick=()=>{try{localStorage.removeItem(STORE)}catch(e){}answers=Array(Q.length).fill(null);seenBreaks.clear();updateStart();toast("Jawaban tersimpan di perangkat ini sudah dihapus.")};
$("themeToggle").onclick=()=>{const r=document.documentElement,now=r.dataset.theme||"system",next=now==="light"?"dark":now==="dark"?"system":"light";
 if(next==="system")delete r.dataset.theme;else r.dataset.theme=next;
 $("themeToggle").textContent=next==="system"?"◐ Tema":next==="light"?"☀ Terang":"☾ Gelap";try{localStorage.setItem("tkk_theme",next)}catch(e){}};
function initTheme(){try{const t=localStorage.getItem("tkk_theme");if(t&&t!=="system"){document.documentElement.dataset.theme=t;$("themeToggle").textContent=t==="light"?"☀ Terang":"☾ Gelap"}}catch(e){}}
let aboutFrom="intro",aboutY=0;
function openAbout(){const act=document.querySelector(".screen.active");aboutFrom=act?act.id:"intro";aboutY=window.scrollY;screen("about")}
function closeAbout(){screen(aboutFrom);window.scrollTo({top:aboutY,behavior:"instant"})}
["aboutLink1","aboutLink2","aboutLink3"].forEach(id=>$(id).onclick=openAbout);
$("aboutBack").onclick=closeAbout;$("aboutBack2").onclick=closeAbout;
loadAnswers();initTheme();buildHero();renderGallery();updateStart();
}
