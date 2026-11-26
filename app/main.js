// Router and controls for Singapore in Numbers.
//
// Hash routes: #/ (overview), #/population, #/economy, #/health,
// #/education, #/environment, #/data. Every control on the site is wired
// here: the population year picker, the economy tabs, the hero search and
// the data explorer's search, filter and sort.

import { ROUTES, formatValue } from './views.js';
import { INDICATORS, POPULATION_BY_YEAR } from './data.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [page, query] = hash.split('?');
  return { page: page || '', query: new URLSearchParams(query || '') };
}

function render() {
  const { page, query } = currentRoute();
  const view = ROUTES[page] || ROUTES[''];
  if (page === 'population') {
    app.innerHTML = view(Number(query.get('year')) || 2024);
  } else if (page === 'economy') {
    app.innerHTML = view(query.get('tab') || 'growth');
  } else {
    app.innerHTML = view();
  }
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('is-active', target === page);
    if (target === page) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wirePage(page, query);
  window.scrollTo(0, 0);
}

// --- Population year picker -------------------------------------------------
function wirePopulation() {
  const buttons = [...document.querySelectorAll('.year-btn')];
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = Number(btn.dataset.year);
      const d = POPULATION_BY_YEAR[year];
      if (!d) return;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('year-btn--active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.getElementById('pop-year-label').textContent = String(year);
      document.getElementById('pop-cards').innerHTML = `
        <article class="stat-card"><p class="stat-label">Total population</p><p class="stat-value">${d.total.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">June ${year}, all residents and non-residents.</p></article>
        <article class="stat-card"><p class="stat-label">Resident population</p><p class="stat-value">${d.residents.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">Citizens and permanent residents, June ${year}.</p></article>
        <article class="stat-card"><p class="stat-label">Citizens</p><p class="stat-value">${d.citizens.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">Growth on the previous year: ${d.growth > 0 ? '+' : ''}${d.growth.toFixed(1)}%.</p></article>`;
      history.replaceState(null, '', `#/population?year=${year}`);
    });
  });
}

// --- Economy tabs -----------------------------------------------------------
function wireEconomy() {
  const buttons = [...document.querySelectorAll('.tab-btn')];
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      history.replaceState(null, '', `#/economy?tab=${btn.dataset.tab}`);
      render();
    });
  });
}

// --- Data explorer: search, section filter, sort ----------------------------
function explorerRows(list) {
  return list
    .map(
      (ind) => `<tr>
        <td>${ind.name}</td>
        <td>${ind.section}</td>
        <td><strong>${formatValue(ind.value)} ${ind.unit}</strong></td>
        <td>${ind.year}</td>
        <td>${ind.source}</td>
      </tr>`,
    )
    .join('');
}

function wireExplorer() {
  const body = document.getElementById('data-body');
  const count = document.getElementById('data-count');
  const q = document.getElementById('data-q');
  const section = document.getElementById('data-section');
  const sort = document.getElementById('data-sort');
  if (!body || !q) return;

  function apply() {
    const needle = q.value.trim().toLowerCase();
    let list = INDICATORS.filter(
      (ind) =>
        (!needle ||
          ind.name.toLowerCase().includes(needle) ||
          ind.note.toLowerCase().includes(needle) ||
          ind.source.toLowerCase().includes(needle)) &&
        (!section.value || ind.section === section.value),
    );
    const mode = sort.value;
    list = [...list].sort((a, b) => {
      if (mode === 'value-desc') return b.value - a.value;
      if (mode === 'value-asc') return a.value - b.value;
      if (mode === 'year-desc') return b.year - a.year || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
    body.innerHTML = list.length
      ? explorerRows(list)
      : `<tr><td colspan="5">No indicator matches that search. Try a different word.</td></tr>`;
    count.textContent = `Showing ${list.length} of ${INDICATORS.length} indicators.`;
  }

  q.addEventListener('input', apply);
  section.addEventListener('change', apply);
  sort.addEventListener('change', apply);
  apply();
}

// --- Hero search on the overview -------------------------------------------
function wireHeroSearch() {
  const form = document.getElementById('hero-search');
  const input = document.getElementById('hero-q');
  if (!form || !input) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const needle = input.value.trim().toLowerCase();
    const hit = INDICATORS.find(
      (ind) =>
        ind.name.toLowerCase().includes(needle) ||
        ind.note.toLowerCase().includes(needle),
    );
    if (hit) {
      window.location.hash = `#/${hit.section.toLowerCase()}`;
    } else {
      window.location.hash = '#/data';
    }
  });
}

function wirePage(page) {
  if (page === 'population') wirePopulation();
  if (page === 'economy') wireEconomy();
  if (page === 'data') wireExplorer();
  if (page === '') wireHeroSearch();
}

window.addEventListener('hashchange', render);
render();
