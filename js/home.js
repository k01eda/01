const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);
// SLIKA IN STRAN ZGODBE ZA POSAMEZEN DATUM
// Fotografiji shrani v mapo images z natanko takima imenoma.
const dateContent = {
  '2026-12-10': { image: 'images/berries.jpg', story: 'js/story/story10122026.html' },
  '2026-12-11': { image: 'images/cabin.jpg', story: 'js/story/story11122026.html' }
};

// Vsak dan dobi svoj datumski box. Nove datume dodaj v dateContent.
const posts = [
  { id: 'date', type: 'date' },
  {
    id: 'proverb-10122026',
    type: 'proverb',
    date: '2026-12-10',
    text: 'Kdor drugemu jamo koplje, sam vanjo pade.',
    source: '-slovenski pregovor'
  },
  {
    id: 'proverb-12122026',
    type: 'proverb',
    date: '2026-12-12',
    text: 'To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor. To je pregovor.',
    source: '-hrvaški'
  }
];

let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;

function keyOf(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function offsetForKey(key) { const [y,m,d] = key.split('-').map(Number); return Math.round((new Date(y,m-1,d)-calendarStart)/86400000); }
function dateAtOffset(offset) { const date = new Date(calendarStart); date.setDate(calendarStart.getDate()+offset); return date; }
function formatChip(date) { return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`; }

function renderPost(post, date) {
  if (post.type === 'date') {
    const key = keyOf(date);
    const content = dateContent[key] || {};
    const background = content.image
      ? `background-image: linear-gradient(90deg, rgba(15,20,13,.58), rgba(15,20,13,.12)), url('${content.image}')`
      : 'background-image: linear-gradient(120deg, #66704b, #9a9b78)';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const storyPage = content.story || `story${day}${month}${date.getFullYear()}.html`;

    return `
      <article class="date-post" style="${background}">
        <div class="date-post-copy">
          <p class="date-weekday">${weekdayNames[date.getDay()]}</p>
          <h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1>
        </div>
        <a class="story-play" href="${storyPage}" aria-label="Odpri zgodbo za ${key}" title="Odpri zgodbo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.8v12.4L19 12 9 5.8Z" fill="currentColor"/></svg>
        </a>
      </article>`;
  }

  if (post.type === 'proverb' && post.date === keyOf(date)) {
    return `
      <article class="proverb-post" style="box-sizing:border-box; width:100%; margin:42px 0 44px; padding:clamp(24px, 3.2vw, 38px); border:2px solid #e1e1de; border-radius:36px; background:#fff; color:#202020; box-shadow:0 8px 20px rgba(0,0,0,.12);">
        <p class="proverb-text" style="margin:0; font-size:clamp(1.2rem, 2.7vw, 2rem); font-weight:650; line-height:1.5;">${post.text}</p>
        <p class="proverb-source" style="margin:20px 0 0; font-size:clamp(1rem, 2.2vw, 1.55rem); font-weight:400; text-align:right; color:#858585;">${post.source}</p>
      </article>`;
  }

  return '';
}

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);
  const section = document.createElement('section');
  section.className = 'day-section';
  section.id = `day-${key}`;
  section.dataset.date = key;
  section.dataset.offset = offset;

  section.innerHTML = posts.map(post => renderPost(post, date)).join('');

  loadedDays.set(key, section);
  return section;
}
function appendDays(start, count) {
  for (let i=start; i<start+count; i++) { const key=keyOf(dateAtOffset(i)); if (!loadedDays.has(key)) stream.appendChild(makeDay(i)); }
}
function updateChipSelection(key) {
  const changed = selectedChipKey !== key; selectedChipKey = key;
  dateNav.querySelectorAll('.date-chip').forEach(chip => {
    const active = chip.dataset.date === key;
    chip.classList.toggle('active', active); chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  if (changed) {
    const chip = dateNav.querySelector(`.date-chip[data-date="${key}"]`);
    if (chip) { const navRect=dateNav.getBoundingClientRect(), chipRect=chip.getBoundingClientRect(); const target=dateNav.scrollLeft+(chipRect.left-navRect.left)-(dateNav.clientWidth-chipRect.width)/2; dateNav.scrollTo({left:Math.max(0,target),behavior:'smooth'}); }
  }
}
function goToDate(key) {
  const offset = offsetForKey(key); if (!Number.isFinite(offset) || offset<0) return;
  let maxLoaded=-1; for (const section of loadedDays.values()) maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if (offset>maxLoaded) { appendDays(maxLoaded+1,offset-maxLoaded); observeSections(); }
  const section=loadedDays.get(key); if (!section) return;
  updateChipSelection(key);
  if (!document.getElementById('homePage').classList.contains('active')) showPageRef('home');
  const header=document.querySelector('.topbar'), headerHeight=header ? header.getBoundingClientRect().height : 0;
  window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-headerHeight-12),behavior:'smooth'});
}
function createDateChip(date) {
  const key=keyOf(date), parts=formatChip(date).split('|'), button=document.createElement('button');
  button.type='button'; button.className='date-chip'+(key===selectedChipKey?' active':''); button.dataset.date=key;
  button.setAttribute('aria-pressed',key===selectedChipKey?'true':'false'); button.innerHTML=`<strong>${parts[0]}</strong><span>${parts[1]}</span>`; return button;
}
function renderDateNav(today) {
  dateNav.innerHTML=''; firstNavDate=new Date(today); firstNavDate.setDate(firstNavDate.getDate()+1+initialFutureDays);
  for (let date=new Date(firstNavDate); date>=calendarStart; date.setDate(date.getDate()-1)) dateNav.appendChild(createDateChip(new Date(date)));
  const tomorrow=new Date(today); tomorrow.setDate(tomorrow.getDate()+1);
  const chip=dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`); if(chip) dateNav.scrollLeft=chip.offsetLeft-dateNav.offsetLeft;
}
function prependFutureDates() {
  const oldWidth=dateNav.scrollWidth, fragment=document.createDocumentFragment(), batchStart=new Date(firstNavDate); batchStart.setDate(batchStart.getDate()+futureBatchSize);
  for(let i=0;i<futureBatchSize;i++){const date=new Date(batchStart);date.setDate(batchStart.getDate()-i);fragment.appendChild(createDateChip(date));}
  firstNavDate=new Date(batchStart); dateNav.insertBefore(fragment,dateNav.firstChild); dateNav.scrollLeft+=dateNav.scrollWidth-oldWidth;
}
let sectionObserver;
function observeSections(){ if(!sectionObserver)return; document.querySelectorAll('.day-section').forEach(section=>{if(!section.dataset.observed){sectionObserver.observe(section);section.dataset.observed='1';}}); }
function updateActiveDateFromScroll(){
  if(!document.getElementById('homePage').classList.contains('active'))return;
  const sections=[...document.querySelectorAll('.day-section')]; if(!sections.length)return;
  const header=document.querySelector('.topbar'), anchor=(header?.getBoundingClientRect().bottom ?? 0)+24; let current=sections[0];
  for(const section of sections){const rect=section.getBoundingClientRect();if(rect.top<=anchor&&rect.bottom>anchor){current=section;break;}if(rect.top<=anchor)current=section;else if(rect.top>anchor)break;}
  updateChipSelection(current.dataset.date);
}
export function openHomeToday(){
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  showPageRef('home');
  const today=new Date();today.setHours(0,0,0,0); const key=keyOf(today), offset=offsetForKey(key); if(offset<0)return;
  let maxLoaded=-1;for(const section of loadedDays.values())maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if(offset>maxLoaded){appendDays(maxLoaded+1,offset-maxLoaded);observeSections();}
  const section=loadedDays.get(key);if(!section)return;updateChipSelection(key);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const header=document.querySelector('.topbar'),height=header?header.getBoundingClientRect().height:0;window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-height-10),behavior:'auto'});updateChipSelection(key);}));
}

export function initHome({showPage}) {
  stream=document.getElementById('dayStream'); dateNav=document.getElementById('dateNav');
  if(!stream||!dateNav)return;
  showPageRef=showPage; loadedDays=new Map(); loading=false;
  const today=new Date();today.setHours(0,0,0,0); selectedChipKey=keyOf(today);
  const todayOffset=offsetForKey(selectedChipKey); appendDays(0,Math.max(15,todayOffset+8)); renderDateNav(today);
  let suppressDateClick=false;
  dateNav.addEventListener('click',event=>{if(suppressDateClick){suppressDateClick=false;event.preventDefault();return;}const chip=event.target.closest('.date-chip');if(!chip||!dateNav.contains(chip))return;event.preventDefault();goToDate(chip.dataset.date);});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  sectionObserver=new IntersectionObserver(updateActiveDateFromScroll,{root:null,rootMargin:'-125px 0px -65% 0px',threshold:[0,.1,.25,.5]}); observeSections();
  let activeScrollTick=false;window.addEventListener('scroll',()=>{if(activeScrollTick)return;activeScrollTick=true;requestAnimationFrame(()=>{activeScrollTick=false;updateActiveDateFromScroll();});},{passive:true});
  const sentinel=document.getElementById('loadingSentinel');
  if(sentinel){const loadObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!loading){loading=true;const max=Math.max(...[...loadedDays.values()].map(s=>Number(s.dataset.offset)));appendDays(max+1,7);observeSections();loading=false;}},{rootMargin:'1000px'});loadObserver.observe(sentinel);}
  let extendingDates=false;dateNav.addEventListener('scroll',()=>{if(extendingDates)return;if(dateNav.scrollLeft<220){extendingDates=true;prependFutureDates();extendingDates=false;}});
  let dragStartX=0,dragStartScroll=0,dragging=false,dragCandidate=false;
  dateNav.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;dragCandidate=true;dragging=false;dragStartX=event.clientX;dragStartScroll=dateNav.scrollLeft;});
  window.addEventListener('pointermove',event=>{if(!dragCandidate)return;const distance=event.clientX-dragStartX;if(!dragging&&Math.abs(distance)>5){dragging=true;dateNav.classList.add('is-dragging');}if(dragging)dateNav.scrollLeft=dragStartScroll-distance;});
  function stopDrag(){if(dragging)suppressDateClick=true;dragCandidate=false;dragging=false;dateNav.classList.remove('is-dragging');}
  window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag);
  dateNav.addEventListener('wheel',event=>{if(dateNav.scrollWidth<=dateNav.clientWidth)return;if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();dateNav.scrollLeft+=event.deltaY;}},{passive:false});
  window.addEventListener('load',openHomeToday,{once:true});
  requestAnimationFrame(()=>requestAnimationFrame(openHomeToday));
}
