const monthNames=["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"];
const weekdayNames=["Nedelja","Ponedeljek","Torek","Sreda","Četrtek","Petek","Sobota"];
const shortWeekdays=["Ned","Pon","Tor","Sre","Čet","Pet","Sob"];
const calendarStart=new Date(2026,11,1);calendarStart.setHours(0,0,0,0);
const today=new Date();today.setHours(0,0,0,0);
const tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
const stream=document.getElementById("dayStream"),dateNav=document.getElementById("dateNav");
const loadedDays=new Map();let loading=false;
let selectedChipKey=null;
let firstNavDate=null;
const futureBatchSize=30;
const initialFutureDays=45;

function keyOf(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function offsetForKey(key){const [y,m,day]=key.split("-").map(Number);const d=new Date(y,m-1,day);return Math.round((d-calendarStart)/86400000);}
/* Koledina časovnica se začne 1. decembra 2026 in se nadaljuje naprej. */
function dateAtOffset(offset){const d=new Date(calendarStart);d.setDate(calendarStart.getDate()+offset);return d;}
function formatChip(d){return `${shortWeekdays[d.getDay()]}|${d.getDate()}. ${monthNames[d.getMonth()].slice(0,3)}`;}

const contentSets=[
 {moon:"Upadajoča luna",moonText:"Čas za umiritev, čiščenje in zaključevanje.",tips:["Zaključi projekte.","Očisti dom in misli.","Spusti, kar ne rabiš več."],holiday:"Barbara",holidayLead:"Dan luči in varstva pred strelo.",holidayText:"Barbara varuje dom, prinaša svetlobo v zimo in spominja na moč narave.",nature:"Rastline v zimi",natureText:"Rastline se umirjajo, drevesa odvržejo zadnje liste. V zemlji se nabira moč za novo pomlad."},
 {moon:"Lunin počitek",moonText:"Čas za počasnejši ritem in opazovanje.",tips:["Vzemi si čas zase.","Uredi misli in prostor.","Opazuj spremembe v naravi."],holiday:"Zimski spomin",holidayLead:"Dan tišine in domačega ognja.",holidayText:"Zimski dnevi vabijo k pripovedovanju zgodb, druženju in ohranjanju spomina.",nature:"Zimski gozd",natureText:"Narava varčuje z močmi. Živali iščejo zavetje, semena in korenine počivajo."},
 {moon:"Čas notranje rasti",moonText:"Obdobje načrtovanja in nežne priprave.",tips:["Zapiši nove zamisli.","Pripravi prostor za spremembe.","Ohrani miren ritem."],holiday:"Drobni običaji",holidayLead:"Svetloba v najdaljših nočeh.",holidayText:"Majhni domači običaji povezujejo ljudi z letnim časom in skupnostjo.",nature:"Sledi zime",natureText:"Slana, led in kratki dnevi oblikujejo pokrajino. Življenje se nadaljuje tudi v mirovanju."}
];
const imageFiles=["berries.jpg","cabin.jpg","lantern.jpg","leaves.jpg"];

function makeDay(offset){
 const d=dateAtOffset(offset),key=keyOf(d),set=contentSets[((offset%contentSets.length)+contentSets.length)%contentSets.length];
 const section=document.createElement("section");section.className="day-section";section.id=`day-${key}`;section.dataset.date=key;section.dataset.offset=offset;
 section.innerHTML=`
  <article class="day-hero">
   <img src="${imageFiles[0]}" alt="Zimske jagode, prekrite s slano">
   <div class="hero-copy"><p class="hero-kicker">${weekdayNames[d.getDay()]}</p><h1>${d.getDate()}. ${monthNames[d.getMonth()]} ${d.getFullYear()}</h1><div class="hero-underline"></div></div>
  </article>
  <article class="content-card">
   <img class="card-image" src="${imageFiles[1]}" alt="Zimska koča v zasneženem gozdu">
   <div class="card-copy"><div class="card-heading"><span class="symbol">☾</span><h2>${set.moon}</h2></div><p>${set.moonText}</p><ul class="tips">${set.tips.map(x=>`<li>${x}</li>`).join("")}</ul><div class="card-actions"><button class="action" aria-label="Všeč mi je">♡</button><button class="action" aria-label="Komentiraj">⌕</button><button class="action" aria-label="Shrani">♧</button><button class="action" aria-label="Deli">↗</button></div></div>
  </article>
  <article class="content-card image-right">
   <img class="card-image" src="${imageFiles[2]}" alt="Prižgana sveča v zimski laterni">
   <div class="card-copy"><div class="card-heading"><span class="symbol">▣</span><div><p class="eyebrow">Praznik</p><h2>${set.holiday}</h2></div></div><p class="lead">${set.holidayLead}</p><p>${set.holidayText}</p><button class="read-more">Preberi več&nbsp; →</button></div>
  </article>
  <article class="content-card">
   <img class="card-image" src="${imageFiles[3]}" alt="Z listjem in slano prekrita veja">
   <div class="card-copy"><div class="card-heading"><span class="symbol">❧</span><div><p class="eyebrow">V naravi</p><h2>${set.nature}</h2></div></div><p>${set.natureText}</p><div class="card-actions"><button class="action" aria-label="Všeč mi je">♡</button><button class="action" aria-label="Komentiraj">⌕</button><button class="action" aria-label="Deli">➤</button><button class="action" aria-label="Shrani">♧</button></div></div>
  </article>`;
 loadedDays.set(key,section);return section;
}

function appendDays(start,count){
 for(let i=start;i<start+count;i++){
  const key=keyOf(dateAtOffset(i));
  if(!loadedDays.has(key))stream.appendChild(makeDay(i));
 }
}
function updateChipSelection(key){
 const changed=selectedChipKey!==key;
 selectedChipKey=key;
 dateNav.querySelectorAll(".date-chip").forEach(chip=>{
  const active=chip.dataset.date===key;
  chip.classList.toggle("active",active);
  chip.setAttribute("aria-pressed",active?"true":"false");
 });
 /* Ob spremembi dneva premakni tudi vodoravni trak, da je izbrani datum viden. */
 if(changed){
  const chip=dateNav.querySelector(`.date-chip[data-date="${key}"]`);
  if(chip){
   const navRect=dateNav.getBoundingClientRect();
   const chipRect=chip.getBoundingClientRect();
   const target=dateNav.scrollLeft+(chipRect.left-navRect.left)-(dateNav.clientWidth-chipRect.width)/2;
   dateNav.scrollTo({left:Math.max(0,target),behavior:"smooth"});
  }
 }
}
function goToDate(key){
 const offset=offsetForKey(key);
 /* Ne dovolimo izbirati datumov pred začetkom Koledine časovnice. */
 if(!Number.isFinite(offset)||offset<0)return;
 let maxLoaded=-1;
 for(const section of loadedDays.values()){
  maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
 }
 /* Če izberemo še nenaložen datum, najprej ustvarimo vse vmesne dnevne zapise. */
 if(offset>maxLoaded){
  appendDays(maxLoaded+1,offset-maxLoaded);
  observeSections();
 }
 const section=loadedDays.get(key);
 if(!section)return;
 updateChipSelection(key);
 /* Premakni stran do točno izbranega dneva. CSS scroll-margin-top poskrbi,
    da naslov dneva pristane pod fiksno zgornjo vrstico. */
 if(!document.getElementById("homePage").classList.contains("active"))showPage("home");
 const header=document.querySelector(".topbar");
 const headerHeight=header ? header.getBoundingClientRect().height : 0;
 const targetY=window.scrollY+section.getBoundingClientRect().top-headerHeight-12;
 window.scrollTo({top:Math.max(0,targetY),behavior:"smooth"});
}

function createDateChip(d){
 const key=keyOf(d),parts=formatChip(d).split("|");
 const b=document.createElement("button");
 b.type="button";b.className="date-chip"+(key===selectedChipKey?" active":"");
 b.dataset.date=key;b.setAttribute("aria-pressed",key===selectedChipKey?"true":"false");
 b.innerHTML=`<strong>${parts[0]}</strong><span>${parts[1]}</span>`;
 return b;
}
function renderDateNav(){
 dateNav.innerHTML="";
 /* Trak je urejen od prihodnosti na levi proti začetku časovnice na desni. */
 firstNavDate=new Date(tomorrow);
 firstNavDate.setDate(firstNavDate.getDate()+initialFutureDays);
 for(let d=new Date(firstNavDate);d>=calendarStart;d.setDate(d.getDate()-1)){
  dateNav.appendChild(createDateChip(new Date(d)));
 }
 /* Natančno postavi jutrišnji datum na prvo mesto, današnji pa na drugo. */
 const tomorrowChip=dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`);
 if(tomorrowChip)dateNav.scrollLeft=tomorrowChip.offsetLeft-dateNav.offsetLeft;
}
function prependFutureDates(){
 const oldWidth=dateNav.scrollWidth;
 const fragment=document.createDocumentFragment();
 const batchStart=new Date(firstNavDate);
 batchStart.setDate(batchStart.getDate()+futureBatchSize);
 for(let i=0;i<futureBatchSize;i++){
  const d=new Date(batchStart);d.setDate(batchStart.getDate()-i);
  fragment.appendChild(createDateChip(d));
 }
 firstNavDate=new Date(batchStart);
 dateNav.insertBefore(fragment,dateNav.firstChild);
 dateNav.scrollLeft+=dateNav.scrollWidth-oldWidth;
}

function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 document.getElementById(name+"Page").classList.add("active");
 document.querySelectorAll(".nav-button").forEach(b=>b.classList.toggle("selected",b.dataset.page===name));
 if(name!=="home")window.scrollTo({top:0,behavior:"smooth"});
}
function openHomeToday(){
 /* HOME in logotip vedno odpreta domačo stran na današnjem zapisu. */
 if("scrollRestoration" in history) history.scrollRestoration="manual";
 const todayKey=keyOf(new Date());
 showPage("home");
 const offset=offsetForKey(todayKey);
 if(offset<0){
  /* Če je današnji datum pred začetkom časovnice, ga vseeno pripravimo. */
  return;
 }
 let maxLoaded=-1;
 for(const section of loadedDays.values()) maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
 if(offset>maxLoaded){
  appendDays(maxLoaded+1,offset-maxLoaded);
  observeSections();
 }
 const section=loadedDays.get(todayKey);
 if(!section) return;
 updateChipSelection(todayKey);
 /* Dvakrat počakamo na izris po preklopu strani, nato poravnamo zapis pod glavo. */
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const header=document.querySelector(".topbar");
  const headerHeight=header ? header.getBoundingClientRect().height : 0;
  const target=window.scrollY+section.getBoundingClientRect().top-headerHeight-10;
  window.scrollTo({top:Math.max(0,target),behavior:"auto"});
  updateChipSelection(todayKey);
 }));
}

/* HOME in logotip uporabita zanesljiv ponovni vstop na začetno stran.
   Ponovno nalaganje odpravi tudi morebitno stanje skrite podstrani ali napačen scroll.
   Parameter prepreči, da bi brskalnik prezrl navigacijo na isti URL. */
function navigateHomeToday(e){
 if(e){e.preventDefault();e.stopPropagation();}
 const target=new URL("./",window.location.href);
 target.searchParams.set("home",String(Date.now()));
 window.location.assign(target.href);
}
const homeButton=document.querySelector('.bottom-nav .nav-button[data-page="home"]');
if(homeButton) homeButton.addEventListener("click",navigateHomeToday);
const brandLink=document.querySelector('.topbar .brand[data-page-link="home"]');
if(brandLink){
 brandLink.setAttribute("href","./");
 brandLink.addEventListener("click",navigateHomeToday);
}

/* Ostali gumbi spodnje navigacije odprejo svoje podstrani. */
document.querySelectorAll('.bottom-nav .nav-button:not([data-page="home"])').forEach(button=>{
 button.addEventListener("click",e=>{e.preventDefault();showPage(button.dataset.page);});
});

const todayOffset=offsetForKey(keyOf(today));
appendDays(0,Math.max(15,todayOffset+8));
selectedChipKey=keyOf(today);
renderDateNav();
/* Klik na datum: poišči gumb tudi, če je kliknjen njegov notranji tekst. */
let suppressDateClick=false;
dateNav.addEventListener("click",e=>{
 if(suppressDateClick){suppressDateClick=false;e.preventDefault();return;}
 const chip=e.target.closest?.(".date-chip") || e.composedPath().find(node=>node instanceof HTMLElement && node.matches?.(".date-chip"));
 if(!chip || !dateNav.contains(chip))return;
 e.preventDefault();
 goToDate(chip.dataset.date);
});
/* Prepreči obnovitev starega položaja brskalnika; ob odprtju pokaži današnji dan. */
if("scrollRestoration" in history)history.scrollRestoration="manual";
window.addEventListener("load",()=>{
 if("scrollRestoration" in history)history.scrollRestoration="manual";
 openHomeToday();
},{once:true});
requestAnimationFrame(()=>requestAnimationFrame(()=>openHomeToday()));
const sectionObserver=new IntersectionObserver(()=>{
 updateActiveDateFromScroll();
},{root:null,rootMargin:"-125px 0px -65% 0px",threshold:[0,.1,.25,.5]});
let activeScrollTick=false;
function updateActiveDateFromScroll(){
 if(activeScrollTick)return;
 activeScrollTick=true;
 requestAnimationFrame(()=>{
  activeScrollTick=false;
  if(!document.getElementById("homePage").classList.contains("active"))return;
  const sections=[...document.querySelectorAll(".day-section")];
  if(!sections.length)return;
  /* Aktivni dan je tisti, ki pokriva stalno referenčno črto tik pod glavo.
     Tako se datum zamenja natanko ob prehodu v naslednji dnevni zapis, ne
     glede na višino posameznih kartic ali velikost zaslona. */
  const header=document.querySelector(".topbar");
  const anchor=(header?.getBoundingClientRect().bottom ?? 0)+24;
  let current=sections[0];
  for(const section of sections){
   const rect=section.getBoundingClientRect();
   if(rect.top<=anchor && rect.bottom>anchor){current=section;break;}
   if(rect.top<=anchor)current=section;
   else if(rect.top>anchor)break;
  }
  updateChipSelection(current.dataset.date);
 });
}
window.addEventListener("scroll",updateActiveDateFromScroll,{passive:true});

function observeSections(){document.querySelectorAll(".day-section").forEach(s=>{if(!s.dataset.observed){sectionObserver.observe(s);s.dataset.observed="1";}})}
observeSections();
const sentinel=document.getElementById("loadingSentinel");
const loadObserver=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting&&!loading){
  loading=true;
  const max=Math.max(...[...loadedDays.values()].map(s=>Number(s.dataset.offset)));
  appendDays(max+1,7);observeSections();loading=false;
 }
},{rootMargin:"1000px"});
loadObserver.observe(sentinel);

/* Ko se uporabnik pomika levo proti prihodnosti, dodaj datume na levi. */
let extendingDates=false;
dateNav.addEventListener("scroll",()=>{
 if(extendingDates)return;
 if(dateNav.scrollLeft<220){
  extendingDates=true;
  prependFutureDates();
  extendingDates=false;
 }
});

/* Podpora za vlečenje z miško. Brez pointer capture, da klik ostane na gumbu. */
let dragStartX=0, dragStartScroll=0, dragging=false, dragCandidate=false;
dateNav.addEventListener("pointerdown",e=>{
 if(e.pointerType!=="mouse" || e.button!==0)return;
 dragCandidate=true;dragging=false;dragStartX=e.clientX;dragStartScroll=dateNav.scrollLeft;
});
window.addEventListener("pointermove",e=>{
 if(!dragCandidate)return;
 const distance=e.clientX-dragStartX;
 if(!dragging&&Math.abs(distance)>5){dragging=true;dateNav.classList.add("is-dragging");}
 if(dragging)dateNav.scrollLeft=dragStartScroll-distance;
});
function stopDateDrag(){
 if(dragging)suppressDateClick=true;
 dragCandidate=false;dragging=false;dateNav.classList.remove("is-dragging");
}
window.addEventListener("pointerup",stopDateDrag);
window.addEventListener("pointercancel",stopDateDrag);
/* A regular mouse wheel also moves the dates horizontally while hovering the strip. */
dateNav.addEventListener("wheel",e=>{
 if(dateNav.scrollWidth<=dateNav.clientWidth)return;
 if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
  e.preventDefault();
  dateNav.scrollLeft+=e.deltaY;
 }
},{passive:false});

const searchInput=document.getElementById("searchInput");
if(searchInput)searchInput.addEventListener("input",e=>{
 const q=e.target.value.trim(),hint=document.getElementById("searchHint");
 if(hint)hint.textContent=q?`Iskanje »${q}« bo delovalo, ko dodava vsebinsko bazo.`:"Iskanje bomo povezali z vsebino Koleda.";
});
