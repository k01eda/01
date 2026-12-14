import { initHome, openHomeToday } from './home.js';
import { initMoon } from './moon.js';
import { initArticles } from './articles.js';
import { initEvents, scrollToFirstUpcomingEvent } from './events.js';
import { initSearch } from './search.js';

export function showPage(name) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const target = document.getElementById(`${name}Page`);
  if (!target) return;
  target.classList.add('active');
  document.querySelectorAll('.nav-button').forEach(button => {
    button.classList.toggle('selected', button.dataset.page === name);
  });
  if (name !== 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.showKoledaPage = showPage;

function initNavigation() {
  document.querySelectorAll('.bottom-nav .nav-button').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const page = button.dataset.page;
      if (page === 'home') openHomeToday();
      else showPage(page);
    });
  });

  const todayEventLink = document.getElementById('todayEventLink');
  if (todayEventLink) {
    todayEventLink.addEventListener('click', event => {
      event.preventDefault();
      showPage('events');
      // Po prikazu strani počakaj, da je dogodek viden, nato se pomakni do njega.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToFirstUpcomingEvent());
      });
    });
  }

  const brand = document.querySelector('.brand[data-page-link="home"]');
  if (brand) {
    brand.href = './';
    brand.addEventListener('click', event => {
      event.preventDefault();
      openHomeToday();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHome({ showPage });
  initMoon();
  initArticles();
  initEvents();
  initSearch();
});
