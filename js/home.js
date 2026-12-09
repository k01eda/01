// ------------------------------------------------------------
// KOLEDIN TOK OBJAV
// Vsako objavo urejaš posebej v seznamu contentSets spodaj.
// Za novo objavo dodaj nov objekt v posts: [...]. Ne spreminjaj
// funkcij za navigacijo, če želiš ohraniti koledar in datume.
// ------------------------------------------------------------

const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);

// Vsak contentSet predstavlja en dan v trenutnem tritedenskem vzorcu.
// Vsaka objava je svoj ločen večvrstični objekt.
// Za dodajanje objave kopiraj en objekt iz posts in spremeni njegove podatke.
const contentSets = [
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        icon: '☾',
        title: 'Upadajoča luna',
        text: 'Čas za umiritev, čiščenje in zaključevanje.',
        bullets: [
          'Zaključi projekte.',
          'Očisti dom in misli.',
          'Spusti, kar ne rabiš več.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Barbara',
        lead: 'Dan luči in varstva pred strelo.',
        text: 'Barbara varuje dom, prinaša svetlobo v zimo in spominja na moč narave.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Rastline v zimi',
        text: 'Rastline se umirjajo, drevesa odvržejo zadnje liste. V zemlji se nabira moč za novo pomlad.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  },
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        icon: '☾',
        title: 'Lunin počitek',
        text: 'Čas za počasnejši ritem in opazovanje.',
        bullets: [
          'Vzemi si čas zase.',
          'Uredi misli in prostor.',
          'Opazuj spremembe v naravi.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Zimski spomin',
        lead: 'Dan tišine in domačega ognja.',
        text: 'Zimski dnevi vabijo k pripovedovanju zgodb, druženju in ohranjanju spomina.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Zimski gozd',
        text: 'Narava varčuje z močmi. Živali iščejo zavetje, semena in korenine počivajo.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  },
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        icon: '☾',
        title: 'Čas notranje rasti',
        text: 'Obdobje načrtovanja in nežne priprave.',
        bullets: [
          'Zapiši nove zamisli.',
          'Pripravi prostor za spremembe.',
          'Ohrani miren ritem.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Drobni običaji',
        lead: 'Svetloba v najdaljših nočeh.',
        text: 'Majhni domači običaji povezujejo ljudi z letnim časom in skupnostjo.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Sledi zime',
        text: 'Slana, led in kratki dnevi oblikujejo pokrajino. Življenje se nadaljuje tudi v mirovanju.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  }
];

const imageFiles = ['images/berries.jpg'];
let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;

const REACTION_STORAGE_KEY = 'koleda-post-reactions-v1';

function readSavedReactions() {
  try {
    return JSON.parse(localStorage.getItem(REACTION_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function savePostReaction(postKey, reaction) {
  const reactions = readSavedReactions();

  if (reactions[postKey] === reaction) {
    delete reactions[postKey];
  } else {
    reactions[postKey] = reaction;
  }

  try {
    localStorage.setItem(REACTION_STORAGE_KEY, JSON.stringify(reactions));
  } catch {
    // Če brskalnik ne dovoli shranjevanja, gumbi še vedno delujejo do osvežitve.
  }

  return reactions[postKey] || null;
}

function postElementId(dateKey, postId) {
  return `objava-${dateKey}-${postId}`;
}

function renderPost(post, dateKey, index) {
  const postId = postElementId(dateKey, post.id);
  const savedReaction = readSavedReactions()[`${dateKey}-${post.id}`] || '';

  const bullets = post.bullets && post.bullets.length
    ? `<ul class="tips">${post.bullets.map(item => `<li>${item}</li>`).join('')}</ul>`
    : '';

  const lead = post.lead
    ? `<p class="lead">${post.lead}</p>`
    : '';

  const readMore = post.readMore
    ? '<button class="read-more" type="button">Preberi več&nbsp; →</button>'
    : '';

  const actions = `
    <div class="post-actions" aria-label="Odzivi in deljenje">
      <div class="post-reactions">
        <button class="post-reaction${savedReaction === 'heart' ? ' is-selected' : ''}" type="button" data-reaction="heart" aria-label="Srce" aria-pressed="${savedReaction === 'heart'}" title="Srce">♥</button>
        <button class="post-reaction${savedReaction === 'diamond' ? ' is-selected' : ''}" type="button" data-reaction="diamond" aria-label="Karo" aria-pressed="${savedReaction === 'diamond'}" title="Karo">♦</button>
        <button class="post-reaction${savedReaction === 'club' ? ' is-selected' : ''}" type="button" data-reaction="club" aria-label="Križ" aria-pressed="${savedReaction === 'club'}" title="Križ">♣</button>
      </div>
      <button class="post-share" type="button" data-share-post="${postId}" aria-label="Deli objavo" title="Deli objavo">↗</button>
    </div>`;

  return `
    <article class="content-card${index % 2 === 1 ? ' image-right' : ''}" id="${postId}" data-post-key="${dateKey}-${post.id}">
      <img class="card-image" src="${post.image}" alt="${post.imageAlt || ''}">
      <div class="card-copy">
        <div class="card-heading">
          <span class="symbol">${post.icon || ''}</span>
          <div>
            <p class="eyebrow">${post.category || ''}</p>
            <h2>${post.title || ''}</h2>
          </div>
        </div>
        ${lead}
        <p>${post.text || ''}</p>
        ${bullets}
        ${readMore}
        ${actions}
      </div>
    </article>`;
}

function addPostActionStyles() {
  if (document.getElementById('koleda-post-action-styles')) return;

  const style = document.createElement('style');
  style.id = 'koleda-post-action-styles';

  style.textContent = `
    .post-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      width: 100%;
      margin-top: 22px;
    }

    .post-reactions {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .post-actions button {
      appearance: none;
      border: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
      line-height: 1;
      padding: 5px 3px;
      min-width: 28px;
      min-height: 28px;
    }

    .post-reaction {
      font-size: 21px !important;
      opacity: .72;
      transition: opacity .18s ease, transform .18s ease;
    }

    .post-reaction:hover {
      opacity: 1;
      transform: translateY(-1px);
    }

    .post-reaction.is-selected {
      opacity: 1;
      transform: scale(1.12);
    }

    .post-share {
      margin-left: auto;
      font-size: 23px !important;
      opacity: .78;
    }

    .post-share:hover {
      opacity: 1;
    }

    .content-card .post-actions {
      flex: 0 0 100%;
    }
  `;

  document.head.appendChild(style);
}

function handlePostActionClick(event) {
  const reactionButton = event.target.closest('[data-reaction]');

  if (reactionButton) {
    const card = reactionButton.closest('[data-post-key]');
    if (!card) return;

    const reaction = reactionButton.dataset.reaction;
    const selected = savePostReaction(card.dataset.postKey, reaction);

    card.querySelectorAll('[data-reaction]').forEach(button => {
      const active = button.dataset.reaction === selected;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    return;
  }

  const shareButton = event.target.closest('[data-share-post]');

  if (shareButton) {
    const postId = shareButton.dataset.sharePost;
    const post = document.getElementById(postId);
    if (!post) return;

    const url = new URL(window.location.href);
    url.hash = postId;

    const shareData = {
      title: post.querySelector('h2')?.textContent || 'Koleda',
      text: post.querySelector('p:not(.eyebrow)')?.textContent || 'Objava na Koledi',
      url: url.toString()
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareData.url).then(() => {
        shareButton.classList.add('is-copied');
        shareButton.setAttribute('aria-label', 'Povezava kopirana');
        shareButton.title = 'Povezava kopirana';
      }).catch(() => window.prompt('Kopiraj povezavo do objave:', shareData.url));
    } else {
      window.prompt('Kopiraj povezavo do objave:', shareData.url);
    }
  }
}

function openSharedPostFromHash() {
  const match = window.location.hash.match(/^#objava-(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)$/i);

  if (!match || !loadedDays) return false;

  const [, dateKey] = match;
  const offset = offsetForKey(dateKey);

  if (!Number.isFinite(offset) || offset < 0) return false;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const target = document.getElementById(`objava-${dateKey}-${match[2]}`);
  if (!target) return false;

  showPageRef('home');
  updateChipSelection(dateKey);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const header = document.querySelector('.topbar');
    const headerHeight = header ? header.getBoundingClientRect().height : 0;

    window.scrollTo({
      top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 12),
      behavior: 'auto'
    });
  }));

  return true;
}

function keyOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}

function offsetForKey(key) {
  const [y,m,d] = key.split('-').map(Number);
  return Math.round((new Date(y,m-1,d)-calendarStart)/86400000);
}

function dateAtOffset(offset) {
  const date = new Date(calendarStart);
  date.setDate(calendarStart.getDate()+offset);
  return date;
}

function formatChip(date) {
  return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`;
}

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);

  const set = contentSets[((offset % contentSets.length) + contentSets.length) % contentSets.length];

  const section = document.createElement('section');
  section.className = 'day-section';
  section.id = `day-${key}`;
  section.dataset.date = key;
  section.dataset.offset = offset;

  section.innerHTML = `
    <article class="day-hero">
      <img src="${imageFiles[0]}" alt="Zimske jagode, prekrite s slano">
      <div class="hero-copy">
        <p class="hero-kicker">${weekdayNames[date.getDay()]}</p>
        <h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1>
        <div class="hero-underline"></div>
      </div>
    </article>
    ${set.posts.map((post, index) => renderPost(post, key, index)).join('')}
  `;

  loadedDays.set(key, section);
  return section;
}

function appendDays(start, count) {
  for (let i = start; i < start + count; i++) {
    const key = keyOf(dateAtOffset(i));
    if (!loadedDays.has(key)) stream.appendChild(makeDay(i));
  }
}

function updateChipSelection(key) {
  const changed = selectedChipKey !== key;
  selectedChipKey = key;

  dateNav.querySelectorAll('.date-chip').forEach(chip => {
    const active = chip.dataset.date === key;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  if (changed) {
    const chip = dateNav.querySelector(`.date-chip[data-date="${key}"]`);

    if (chip) {
      const navRect = dateNav.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const target = dateNav.scrollLeft + (chipRect.left - navRect.left) - (dateNav.clientWidth - chipRect.width) / 2;

      dateNav.scrollTo({
        left: Math.max(0, target),
        behavior: 'smooth'
      });
    }
  }
}

function goToDate(key) {
  const offset = offsetForKey(key);
  if (!Number.isFinite(offset) || offset < 0) return;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const section = loadedDays.get(key);
  if (!section) return;

  updateChipSelection(key);

  if (!document.getElementById('homePage').classList.contains('active')) {
    showPageRef('home');
  }

  const header = document.querySelector('.topbar');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;

  window.scrollTo({
    top: Math.max(0, window.scrollY + section.getBoundingClientRect().top - headerHeight - 12),
    behavior: 'smooth'
  });
}

function createDateChip(date) {
  const key = keyOf(date);
  const parts = formatChip(date).split('|');
  const button = document.createElement('button');

  button.type = 'button';
  button.className = 'date-chip' + (key === selectedChipKey ? ' active' : '');
  button.dataset.date = key;
  button.setAttribute('aria-pressed', key === selectedChipKey ? 'true' : 'false');
  button.innerHTML = `<strong>${parts[0]}</strong><span>${parts[1]}</span>`;

  return button;
}

function renderDateNav(today) {
  dateNav.innerHTML = '';

  firstNavDate = new Date(today);
  firstNavDate.setDate(firstNavDate.getDate() + 1 + initialFutureDays);

  for (let date = new Date(firstNavDate); date >= calendarStart; date.setDate(date.getDate() - 1)) {
    dateNav.appendChild(createDateChip(new Date(date)));
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const chip = dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`);
  if (chip) dateNav.scrollLeft = chip.offsetLeft - dateNav.offsetLeft;
}

function prependFutureDates() {
  const oldWidth = dateNav.scrollWidth;
  const fragment = document.createDocumentFragment();

  const batchStart = new Date(firstNavDate);
  batchStart.setDate(batchStart.getDate() + futureBatchSize);

  for (let i = 0; i < futureBatchSize; i++) {
    const date = new Date(batchStart);
    date.setDate(batchStart.getDate() - i);
    fragment.appendChild(createDateChip(date));
  }

  firstNavDate = new Date(batchStart);
  dateNav.insertBefore(fragment, dateNav.firstChild);
  dateNav.scrollLeft += dateNav.scrollWidth - oldWidth;
}

let sectionObserver;

function observeSections() {
  if (!sectionObserver) return;

  document.querySelectorAll('.day-section').forEach(section => {
    if (!section.dataset.observed) {
      sectionObserver.observe(section);
      section.dataset.observed = '1';
    }
  });
}

function updateActiveDateFromScroll() {
  if (!document.getElementById('homePage').classList.contains('active')) return;

  const sections = [...document.querySelectorAll('.day-section')];
  if (!sections.length) return;

  const header = document.querySelector('.topbar');
  const anchor = (header?.getBoundingClientRect().bottom ?? 0) + 24;

  let current = sections[0];

  for (const section of sections) {
    const rect = section.getBoundingClientRect();

    if (rect.top <= anchor && rect.bottom > anchor) {
      current = section;
      break;
    }

    if (rect.top <= anchor) current = section;
    else if (rect.top > anchor) break;
  }

  updateChipSelection(current.dataset.date);
}

export function openHomeToday() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  showPageRef('home');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const key = keyOf(today);
  const offset = offsetForKey(key);

  if (offset < 0) return;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const section = loadedDays.get(key);
  if (!section) return;

  updateChipSelection(key);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const header = document.querySelector('.topbar');
    const height = header ? header.getBoundingClientRect().height : 0;

    window.scrollTo({
      top: Math.max(0, window.scrollY + section.getBoundingClientRect().top - height - 10),
      behavior: 'auto'
    });

    updateChipSelection(key);
  }));
}

export function initHome({showPage}) {
  stream = document.getElementById('dayStream');
  dateNav = document.getElementById('dateNav');

  if (!stream || !dateNav) return;

  showPageRef = showPage;
  loadedDays = new Map();
  loading = false;

  addPostActionStyles();
  stream.addEventListener('click', handlePostActionClick);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedChipKey = keyOf(today);

  const todayOffset = offsetForKey(selectedChipKey);

  appendDays(0, Math.max(15, todayOffset + 8));
  renderDateNav(today);

  let suppressDateClick = false;

  dateNav.addEventListener('click', event => {
    if (suppressDateClick) {
      suppressDateClick = false;
      event.preventDefault();
      return;
    }

    const chip = event.target.closest('.date-chip');

    if (!chip || !dateNav.contains(chip)) return;

    event.preventDefault();
    goToDate(chip.dataset.date);
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  sectionObserver = new IntersectionObserver(updateActiveDateFromScroll, {
    root: null,
    rootMargin: '-125px 0px -65% 0px',
    threshold: [0, .1, .25, .5]
  });

  observeSections();

  let activeScrollTick = false;

  window.addEventListener('scroll', () => {
    if (activeScrollTick) return;

    activeScrollTick = true;

    requestAnimationFrame(() => {
      activeScrollTick = false;
      updateActiveDateFromScroll();
    });
  }, {passive: true});

  const sentinel = document.getElementById('loadingSentinel');

  if (sentinel) {
    const loadObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !loading) {
        loading = true;

        const max = Math.max(...[...loadedDays.values()].map(s => Number(s.dataset.offset)));

        appendDays(max + 1, 7);
        observeSections();

        loading = false;
      }
    }, {rootMargin: '1000px'});

    loadObserver.observe(sentinel);
  }

  let extendingDates = false;

  dateNav.addEventListener('scroll', () => {
    if (extendingDates) return;

    if (dateNav.scrollLeft < 220) {
      extendingDates = true;
      prependFutureDates();
      extendingDates = false;
    }
  });

  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragging = false;
  let dragCandidate = false;

  dateNav.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    dragCandidate = true;
    dragging = false;
    dragStartX = event.clientX;
    dragStartScroll = dateNav.scrollLeft;
  });

  window.addEventListener('pointermove', event => {
    if (!dragCandidate) return;

    const distance = event.clientX - dragStartX;

    if (!dragging && Math.abs(distance) > 5) {
      dragging = true;
      dateNav.classList.add('is-dragging');
    }

    if (dragging) {
      dateNav.scrollLeft = dragStartScroll - distance;
    }
  });

  function stopDrag() {
    if (dragging) suppressDateClick = true;

    dragCandidate = false;
    dragging = false;
    dateNav.classList.remove('is-dragging');
  }

  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  dateNav.addEventListener('wheel', event => {
    if (dateNav.scrollWidth <= dateNav.clientWidth) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      dateNav.scrollLeft += event.deltaY;
    }
  }, {passive: false});

  window.addEventListener('load', () => {
    if (!openSharedPostFromHash()) openHomeToday();
  }, {once: true});

  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!openSharedPostFromHash()) openHomeToday();
  }));
}



Kako boš pozneje dodajal objave?
V kodi poišči const contentSets. Vsaka objava je samostojen blok med { in }. Primer nove objave:
