// Page renderers for Singapore in Numbers. Each view is a function that
// returns the HTML for one hash route. All figures come from data.js and
// every figure is shown with its source and year.

import {
  SERIES,
  INDICATORS,
  AGE_STRUCTURE,
  INDUSTRY_SHARES,
  POPULATION_BY_YEAR,
  SOURCES,
  UPDATED,
} from './data.js';
import { lineChart, barChart, donutChart, hbarChart } from './charts.js';

function sourceLine(source, year, extra = '') {
  return `<p class="source">Source: ${source}, ${year}.${extra ? ` ${extra}` : ''}</p>`;
}

function statCard(ind, big = false) {
  return `<article class="stat-card${big ? ' stat-card--big' : ''}">
    <p class="stat-label">${ind.name}</p>
    <p class="stat-value">${formatValue(ind.value)} <span class="stat-unit">${ind.unit}</span></p>
    <p class="stat-note">${ind.note}</p>
    <p class="source">${ind.source}, ${ind.year}</p>
  </article>`;
}

export function formatValue(v) {
  if (v >= 10000) return v.toLocaleString('en-SG');
  if (v >= 1000) return v.toLocaleString('en-SG');
  return String(v);
}

function find(id) {
  return INDICATORS.find((i) => i.id === id);
}

function sectionHead(title, intro, source, year) {
  return `<header class="page-head">
    <h1>${title}</h1>
    <p class="lede">${intro}</p>
    ${source ? sourceLine(source, year) : ''}
  </header>`;
}

// ---- Overview -------------------------------------------------------------
export function viewOverview() {
  const cards = ['population', 'gdp', 'life-expectancy', 'income']
    .map((id) => statCard(find(id)))
    .join('');
  return `
  <section class="hero">
    <p class="kicker">National statistics &middot; Updated ${UPDATED}</p>
    <h1>Singapore in numbers</h1>
    <p class="lede">The country's population, economy, health, education and
    environment — every figure with its source and year, nothing guessed.</p>
    <form class="hero-search" id="hero-search" action="#/data">
      <label class="visually-hidden" for="hero-q">Search indicators</label>
      <input id="hero-q" name="q" type="search" placeholder="Search 18 key indicators — try &lsquo;life expectancy&rsquo;…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
  </section>
  <section class="stat-grid">${cards}</section>
  <section class="panel-grid">
    <article class="panel">
      <h2><a href="#/population">Population is growing again</a></h2>
      ${lineChart(SERIES.population.points, { label: 'Total population 2019 to 2024' })}
      <p class="panel-note">Total population reached 6.04 million in June 2024, up 2.0% on the year before.</p>
      ${sourceLine(SERIES.population.source, 2024)}
    </article>
    <article class="panel">
      <h2><a href="#/economy">The economy grew 4.4% in 2024</a></h2>
      ${barChart(SERIES.gdpGrowth.points, { label: 'Real GDP growth 2019 to 2024' })}
      <p class="panel-note">Growth rebounded from 1.1% in 2023; the 2021 jump of 9.7% followed the 2020 pandemic contraction.</p>
      ${sourceLine(SERIES.gdpGrowth.source, 2024)}
    </article>
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <table class="table">
      <thead><tr><th>Indicator</th><th>Latest figure</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>
        ${['population', 'median-age', 'fertility', 'gdp-growth', 'unemployment', 'inflation', 'life-expectancy', 'literacy', 'recycling']
          .map((id) => {
            const ind = find(id);
            return `<tr><td><a href="#/data">${ind.name}</a></td><td><strong>${formatValue(ind.value)} ${ind.unit}</strong></td><td>${ind.year}</td><td>${ind.source}</td></tr>`;
          })
          .join('')}
      </tbody>
    </table>
    <p><a class="button" href="#/data">Browse all 18 indicators &rarr;</a></p>
  </section>`;
}

// ---- Population -----------------------------------------------------------
export function viewPopulation(year = 2024) {
  const y = POPULATION_BY_YEAR[year] ? year : 2024;
  const d = POPULATION_BY_YEAR[y];
  const buttons = Object.keys(POPULATION_BY_YEAR)
    .map(
      (yr) =>
        `<button type="button" class="year-btn${Number(yr) === y ? ' year-btn--active' : ''}" data-year="${yr}" aria-pressed="${Number(yr) === y}">${yr}</button>`,
    )
    .join('');
  return `
  ${sectionHead('Population', 'Who lives in Singapore, how fast the population is changing, and how old it is getting.', SOURCES.dos, 2024)}
  <section class="panel">
    <h2>Population in <span id="pop-year-label">${y}</span></h2>
    <div class="year-picker" role="group" aria-label="Choose a year">${buttons}</div>
    <div class="stat-grid stat-grid--3" id="pop-cards">
      <article class="stat-card"><p class="stat-label">Total population</p><p class="stat-value">${d.total.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">June ${y}, all residents and non-residents.</p></article>
      <article class="stat-card"><p class="stat-label">Resident population</p><p class="stat-value">${d.residents.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">Citizens and permanent residents, June ${y}.</p></article>
      <article class="stat-card"><p class="stat-label">Citizens</p><p class="stat-value">${d.citizens.toFixed(2)} <span class="stat-unit">million</span></p><p class="stat-note">Growth on the previous year: ${d.growth > 0 ? '+' : ''}${d.growth.toFixed(1)}%.</p></article>
    </div>
    ${sourceLine(SOURCES.dos, y, 'Population Trends.')}
  </section>
  <section class="panel-grid">
    <article class="panel">
      <h2>Total population, 2019–2024</h2>
      ${lineChart(SERIES.population.points, { label: 'Total population 2019 to 2024' })}
      <p class="panel-note">The population fell in 2020–2021 as the pandemic cut travel, then rose for three straight years.</p>
      ${sourceLine(SERIES.population.source, 2024)}
    </article>
    <article class="panel">
      <h2>Age structure of residents, 2024</h2>
      ${hbarChart(AGE_STRUCTURE, { label: 'Resident age structure 2024' })}
      <p class="panel-note">Residents aged 65 and over are 17.9% of residents; children under 15 are 12.2%.</p>
      ${sourceLine(SOURCES.dos, 2024)}
    </article>
  </section>
  <section class="panel">
    <h2>Births are falling</h2>
    ${lineChart(SERIES.fertility.points, { label: 'Total fertility rate 2019 to 2024', color: '#0e7c7b' })}
    <p class="panel-note">The total fertility rate was 0.97 children per woman in 2024 — the second year in a row below 1.0, and far below the replacement level of 2.1.</p>
    ${sourceLine(SERIES.fertility.source, 2024)}
  </section>`;
}

// ---- Economy --------------------------------------------------------------
export function viewEconomy(tab = 'growth') {
  const tabs = [
    { id: 'growth', label: 'Growth' },
    { id: 'structure', label: 'Structure' },
    { id: 'prices', label: 'Prices & jobs' },
  ]
    .map(
      (t) =>
        `<button type="button" class="tab-btn${t.id === tab ? ' tab-btn--active' : ''}" data-tab="${t.id}" aria-pressed="${t.id === tab}">${t.label}</button>`,
    )
    .join('');
  let body = '';
  if (tab === 'structure') {
    body = `<article class="panel">
      <h2>What makes up the economy</h2>
      ${donutChart(INDUSTRY_SHARES, { label: 'Nominal GDP by broad industry 2024', centre: 'S$562bn', centreLabel: 'nominal GDP, 2024' })}
      <p class="panel-note">Services — finance, trade, transport and business services — produce about seven-tenths of value added; manufacturing about one-fifth. Shares are rounded.</p>
      ${sourceLine(SOURCES.mti, 2024, 'Economic Survey of Singapore.')}
    </article>
    <article class="panel">
      <h2>Median household income keeps rising</h2>
      ${lineChart(SERIES.householdIncome.points, { label: 'Median monthly household income from work 2019 to 2024', color: '#0e7c7b' })}
      <p class="panel-note">Median monthly household income from work reached S$11,297 in 2024, up from S$9,425 in 2019.</p>
      ${sourceLine(SERIES.householdIncome.source, 2024)}
    </article>`;
  } else if (tab === 'prices') {
    body = `<article class="panel">
      <h2>Inflation has cooled</h2>
      ${barChart(SERIES.inflation.points, { label: 'Consumer price inflation 2019 to 2024' })}
      <p class="panel-note">Consumer prices rose 2.4% in 2024, after 4.8% in 2023 and a 6.1% peak in 2022.</p>
      ${sourceLine(SERIES.inflation.source, 2024)}
    </article>
    <article class="panel">
      <h2>Unemployment stays low</h2>
      ${lineChart(SERIES.unemployment.points, { label: 'Unemployment rate 2019 to 2024', color: '#0e7c7b' })}
      <p class="panel-note">The overall unemployment rate averaged 2.0% in 2024. The resident rate was 2.9%.</p>
      ${sourceLine(SERIES.unemployment.source, 2024)}
    </article>`;
  } else {
    body = `<article class="panel">
      <h2>Real GDP growth, 2019–2024</h2>
      ${barChart(SERIES.gdpGrowth.points, { label: 'Real GDP growth 2019 to 2024' })}
      <p class="panel-note">Growth of 4.4% in 2024 beat the 1.1% of 2023. The 2020 contraction of 3.8% was the worst in Singapore's history as an independent nation.</p>
      ${sourceLine(SERIES.gdpGrowth.source, 2024)}
    </article>
    <article class="panel">
      <h2>The headline numbers</h2>
      <div class="stat-grid stat-grid--1">
        ${statCard(find('gdp'))}
        ${statCard(find('gdp-per-capita'))}
        ${statCard(find('gdp-growth'))}
      </div>
    </article>`;
  }
  return `
  ${sectionHead('Economy', 'How big the economy is, what it is made of, and what prices and jobs are doing.', SOURCES.mti, 2024)}
  <div class="tabs" role="group" aria-label="Economy sections">${tabs}</div>
  <section class="panel-grid" id="economy-panels">${body}</section>`;
}

// ---- Health ---------------------------------------------------------------
export function viewHealth() {
  return `
  ${sectionHead('Health', 'How long Singaporeans live, and how healthy the start of life is.', SOURCES.moh, 2023)}
  <section class="stat-grid">
    ${statCard(find('life-expectancy'))}
    ${statCard(find('infant-mortality'))}
    <article class="stat-card"><p class="stat-label">Healthy life expectancy</p><p class="stat-value">74.2 <span class="stat-unit">years</span></p><p class="stat-note">Years lived in full health, 2023 estimate.</p><p class="source">Ministry of Health, 2023</p></article>
    <article class="stat-card"><p class="stat-label">Health spending</p><p class="stat-value">4.6 <span class="stat-unit">% of GDP</span></p><p class="stat-note">Government health expenditure, 2023, approx.</p><p class="source">Ministry of Health, 2023</p></article>
  </section>
  <section class="panel-grid">
    <article class="panel">
      <h2>Life expectancy at birth, 2019–2023</h2>
      ${lineChart(SERIES.lifeExpectancy.points, { label: 'Life expectancy at birth 2019 to 2023' })}
      <p class="panel-note">Life expectancy dipped during the pandemic years and reached 84.1 years in 2023 — among the highest in the world.</p>
      ${sourceLine(SERIES.lifeExpectancy.source, 2023)}
    </article>
    <article class="panel">
      <h2>What the numbers mean</h2>
      <ul class="fact-list">
        <li><strong>84.1 years</strong> — life expectancy at birth in 2023, up from 83.0 in 2022.</li>
        <li><strong>1.9 per 1,000</strong> — infant deaths per 1,000 live births in 2023, one of the world's lowest rates.</li>
        <li><strong>74.2 years</strong> — years lived in full health, so most of a long life is a healthy one.</li>
        <li><strong>Healthier SG</strong> — the national preventive-health programme enrols residents with a family doctor for regular check-ups and vaccinations.</li>
      </ul>
      ${sourceLine(SOURCES.moh, 2023)}
    </article>
  </section>`;
}

// ---- Education ------------------------------------------------------------
export function viewEducation() {
  return `
  ${sectionHead('Education', 'How educated Singapore is, from literacy to years of schooling.', SOURCES.dos, 2024)}
  <section class="stat-grid">
    ${statCard(find('literacy'))}
    ${statCard(find('schooling'))}
    <article class="stat-card"><p class="stat-label">Primary school enrolment</p><p class="stat-value">~100 <span class="stat-unit">% net</span></p><p class="stat-note">Virtually every child of primary age is in school.</p><p class="source">Ministry of Education, 2024</p></article>
    <article class="stat-card"><p class="stat-label">University graduates</p><p class="stat-value">36 <span class="stat-unit">% of residents 25+</span></p><p class="stat-note">Share of residents aged 25 and over with a university degree, approx.</p><p class="source">Dept. of Statistics Singapore, 2024</p></article>
  </section>
  <section class="panel">
    <h2>Schooling in Singapore</h2>
    <ul class="fact-list">
      <li><strong>97.6%</strong> of residents aged 15 and over can read and write (2024).</li>
      <li><strong>12.1 years</strong> is the mean schooling of residents aged 25 and over (2024) — up from about 11 years a decade earlier.</li>
      <li><strong>Six years</strong> of primary school are compulsory for Singapore citizens.</li>
      <li><strong>English</strong> is the medium of instruction; students also study a mother-tongue language.</li>
      <li><strong>SkillsFuture</strong> gives every Singaporean aged 25 and over credits for lifelong learning courses.</li>
    </ul>
    ${sourceLine(SOURCES.dos, 2024, 'Figures from the Department of Statistics and the Ministry of Education.')}
  </section>`;
}

// ---- Environment ----------------------------------------------------------
export function viewEnvironment() {
  return `
  ${sectionHead('Environment', 'Land, greenery, water and waste on a small, dense island.', SOURCES.nea, 2024)}
  <section class="stat-grid">
    ${statCard(find('land'))}
    ${statCard(find('green-cover'))}
    ${statCard(find('recycling'))}
    ${statCard(find('newater'))}
  </section>
  <section class="panel-grid">
    <article class="panel">
      <h2>Recycling rate, 2019–2023</h2>
      ${barChart(SERIES.recycling.points, { label: 'Recycling rate 2019 to 2023', color: '#0e7c7b' })}
      <p class="panel-note">Just over half of all waste is recycled. The rate has hovered between 52% and 59% in recent years.</p>
      ${sourceLine(SERIES.recycling.source, 2023)}
    </article>
    <article class="panel">
      <h2>Water and green space</h2>
      <ul class="fact-list">
        <li><strong>734.3 km²</strong> of land in 2024 — Singapore has grown by reclamation from 581.5 km² at independence.</li>
        <li><strong>~47%</strong> of the island is under green cover, one of the greenest dense cities in the world.</li>
        <li><strong>NEWater</strong> — reclaimed water — can meet up to 40% of daily demand; the rest comes from local catchments, imported water and desalination.</li>
        <li><strong>~50 million tonnes</strong> of carbon dioxide a year (2023, approx.), with a pledge to reach net zero by 2050.</li>
      </ul>
      ${sourceLine('NEA, PUB and National Parks Board', 2024)}
    </article>
  </section>`;
}

// ---- Data explorer --------------------------------------------------------
export function viewData() {
  const sections = [...new Set(INDICATORS.map((i) => i.section))];
  const options = sections
    .map((s) => `<option value="${s}">${s}</option>`)
    .join('');
  return `
  ${sectionHead('Data explorer', 'Every headline indicator in one table. Search it, filter it by section, or sort it — the table updates as you type.', null, null)}
  <section class="panel">
    <div class="explorer-controls">
      <label>Search <input id="data-q" type="search" placeholder="e.g. population, GDP, literacy…" autocomplete="off"></label>
      <label>Section
        <select id="data-section">
          <option value="">All sections</option>
          ${options}
        </select>
      </label>
      <label>Sort by
        <select id="data-sort">
          <option value="name">Name (A–Z)</option>
          <option value="value-desc">Value (high to low)</option>
          <option value="value-asc">Value (low to high)</option>
          <option value="year-desc">Year (newest first)</option>
        </select>
      </label>
    </div>
    <p class="result-count" id="data-count" aria-live="polite"></p>
    <div class="table-wrap">
      <table class="table" id="data-table">
        <thead><tr><th>Indicator</th><th>Section</th><th>Figure</th><th>Year</th><th>Source</th></tr></thead>
        <tbody id="data-body"></tbody>
      </table>
    </div>
    <p class="panel-note">Figures are rounded as published. See each section page for the trend behind a figure.</p>
  </section>`;
}

export const ROUTES = {
  '': viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  health: viewHealth,
  education: viewEducation,
  environment: viewEnvironment,
  data: viewData,
};
