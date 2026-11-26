// HTML for each page of the site, built from the figures in data.js.
// Every value shown is escaped before it goes into the page, and every
// figure carries its source and year next to it or on the Sources page.

import {
  AGE_GROUPS,
  EDUCATION,
  GDP_GROWTH_SERIES,
  GDP_SECTORS,
  HEADLINE,
  HEALTH,
  ISLAND_SHARES,
  POPULATION_SERIES,
  POVERTY_SERIES,
  PROVINCES,
  SOURCES,
  TRADE,
  UNEMPLOYMENT_SERIES,
} from './data.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function kpiCards(items) {
  return `<div class="kpis">${items
    .map(
      (k) => `<div class="kpi"><div class="kpi-value">${escape(k.value)}</div>
      <div class="kpi-label">${escape(k.label)}</div>
      <div class="kpi-detail">${escape(k.detail)} · ${escape(k.source)}</div></div>`,
    )
    .join('')}</div>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${escape(text)}</p>`;
}

function provinceRows(provinces) {
  return provinces
    .map((p) => {
      const density = Math.round((p.population * 1000000) / p.area);
      return `<tr><td>${escape(p.name)}</td><td>${escape(p.island)}</td>
      <td class="num">${p.population.toFixed(2)}</td>
      <td class="num">${p.area.toLocaleString('en-US')}</td>
      <td class="num">${density.toLocaleString('en-US')}</td></tr>`;
    })
    .join('');
}

export function overview() {
  const top = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  return `<section class="hero">
    <h1>Indonesia in numbers</h1>
    <p class="lede">The people, the economy and the places of the world's
    fourth most populous country — every figure with its source and year.</p>
    <p class="meta">38 provinces · 17,000+ islands · Last census 2020 · Updated November 2026</p>
  </section>
  ${kpiCards(HEADLINE)}
  <div class="grid-2">
    <section class="card">
      <h2>Population, 2015–2024</h2>
      <p class="card-sub">Millions of people, BPS mid-year estimates.</p>
      <div class="controls" role="group" aria-label="Population chart measure">
        <button type="button" class="pill active" data-pop-metric="total">Total</button>
        <button type="button" class="pill" data-pop-metric="growth">Yearly growth</button>
      </div>
      <canvas id="chart-population" class="chart" height="220" aria-label="Bar chart of Indonesia's population, 2015 to 2024"></canvas>
      ${sourceNote('BPS, mid-year population estimates 2015–2024.')}
    </section>
    <section class="card">
      <h2>Real GDP growth</h2>
      <p class="card-sub">Percent change on the previous year.</p>
      <div class="controls">
        <label>Years <select id="gdp-range">
          <option value="all">2015–2024</option>
          <option value="recent">2020–2024</option>
        </select></label>
      </div>
      <canvas id="chart-gdp" class="chart" height="220" aria-label="Line chart of real GDP growth, 2015 to 2024"></canvas>
      ${sourceNote('BPS, national accounts. 2020 is the pandemic year: −2.07%.')}
    </section>
  </div>
  <section class="card">
    <h2>Biggest provinces</h2>
    <p class="card-sub">Five of the ten most populous provinces, 2024.</p>
    <table class="data-table">
      <thead><tr><th>Province</th><th>Island</th><th class="num">People (m)</th><th class="num">Area (km²)</th><th class="num">People / km²</th></tr></thead>
      <tbody>${provinceRows(top)}</tbody>
    </table>
    <p><a class="button" href="#/regions">See all ten provinces &rarr;</a></p>
    ${sourceNote('BPS mid-year estimates 2024; density computed from population and area.')}
  </section>
  <section class="card">
    <h2>Where to look next</h2>
    <ul class="link-list">
      <li><a href="#/population">Population</a> — age structure, density and the urban share.</li>
      <li><a href="#/economy">Economy</a> — growth, sectors, trade, poverty and jobs.</li>
      <li><a href="#/regions">Regions</a> — every big province, searchable and sortable.</li>
      <li><a href="#/wellbeing">Education &amp; health</a> — schooling, literacy, life expectancy and stunting.</li>
      <li><a href="#/sources">Sources &amp; methods</a> — where every figure comes from.</li>
    </ul>
  </section>`;
}

export function population() {
  return `<h1>Population</h1>
  <p class="lede">281.6 million people in 2024, growing by about 1% a year — and
  more than half of them live on Java, an island with 7% of the land.</p>
  ${kpiCards([
    { label: 'Population, 2024', value: '281.6m', detail: 'BPS mid-year estimate', source: 'BPS' },
    { label: 'Density', value: '147 / km²', detail: 'over 1.92 million km² of land', source: 'BPS' },
    { label: 'Urban share', value: '58.6%', detail: 'live in towns and cities', source: 'World Bank, 2024' },
    { label: 'Median age', value: '30.1 years', detail: 'half the country is younger', source: 'BPS, 2024' },
    { label: 'Sex ratio', value: '102.2', detail: 'males per 100 females', source: 'BPS, 2024' },
    { label: 'Life expectancy', value: '73.9 years', detail: 'at birth', source: 'BPS, 2024' },
  ])}
  <div class="grid-2">
    <section class="card">
      <h2>Population by year</h2>
      <p class="card-sub">Millions, 2015–2024.</p>
      <canvas id="chart-population-full" class="chart" height="240" aria-label="Bar chart of population by year"></canvas>
      ${sourceNote('BPS mid-year estimates; 2020 is the census year.')}
    </section>
    <section class="card">
      <h2>Age structure, 2024</h2>
      <p class="card-sub">Share of the population in each age band.</p>
      <canvas id="chart-age" class="chart" height="240" aria-label="Horizontal bar chart of age groups"></canvas>
      ${sourceNote('BPS 2024. Almost seven in ten Indonesians are of working age.')}
    </section>
  </div>
  <section class="card">
    <h2>Where people live</h2>
    <p class="card-sub">Share of the national population by island group, 2024.</p>
    <canvas id="chart-islands" class="chart" height="240" aria-label="Horizontal bar chart of population share by island group"></canvas>
    ${sourceNote('BPS 2024, approximate shares. Java holds 56% of the people on 7% of the land.')}
    <p>Java's density is about 1,100 people per square kilometre — among the
    densest large islands on earth — while Papua's is about 12. That gap is why
    regional statistics matter: a national average hides two very different countries.</p>
  </section>`;
}

export function economy() {
  return `<h1>Economy</h1>
  <p class="lede">A US$1.40 trillion economy that has grown about 5% a year for a
  decade — except for 2020, when the pandemic shrank it by 2.07%.</p>
  ${kpiCards([
    { label: 'GDP, 2024', value: 'US$1.40tn', detail: 'Rp22,139 trillion', source: 'BPS' },
    { label: 'GDP growth, 2024', value: '5.03%', detail: 'real, year on year', source: 'BPS' },
    { label: 'GDP per person', value: 'US$4,925', detail: 'Rp78.6 million', source: 'BPS' },
    { label: 'Inflation', value: '1.57%', detail: 'year on year, Dec 2024', source: 'BPS' },
    { label: 'Poverty rate', value: '8.57%', detail: 'September 2024', source: 'BPS' },
    { label: 'Unemployment', value: '4.91%', detail: 'August 2024', source: 'BPS' },
  ])}
  <div class="grid-2">
    <section class="card">
      <h2>What the economy makes</h2>
      <p class="card-sub">Share of GDP by sector, 2024.</p>
      <div class="controls" role="group" aria-label="Sector chart type">
        <button type="button" class="pill active" data-sector-view="donut">Ring</button>
        <button type="button" class="pill" data-sector-view="bars">Bars</button>
      </div>
      <canvas id="chart-sectors" class="chart" height="260" aria-label="Chart of GDP shares by sector"></canvas>
      ${sourceNote('BPS, national accounts 2024. Manufacturing is the largest single sector.')}
    </section>
    <section class="card">
      <h2>Growth, 2015–2024</h2>
      <p class="card-sub">Real GDP growth, percent per year.</p>
      <canvas id="chart-growth" class="chart" height="260" aria-label="Line chart of real GDP growth"></canvas>
      ${sourceNote('BPS. The 2020 dip is the COVID-19 pandemic; growth returned above 5% in 2022.')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>Poverty is falling</h2>
      <p class="card-sub">Percent of people below the poverty line.</p>
      <canvas id="chart-poverty" class="chart" height="220" aria-label="Line chart of the poverty rate"></canvas>
      ${sourceNote('BPS, September figures. 24.1 million people were poor in September 2024.')}
    </section>
    <section class="card">
      <h2>Jobs are recovering</h2>
      <p class="card-sub">Open unemployment rate, percent.</p>
      <canvas id="chart-jobs" class="chart" height="220" aria-label="Line chart of the unemployment rate"></canvas>
      ${sourceNote('BPS, August figures. Unemployment peaked at 7.07% in August 2020.')}
    </section>
  </div>
  <section class="card">
    <h2>Trade &amp; prices, 2024</h2>
    <table class="data-table">
      <thead><tr><th>Item</th><th>Value</th><th>Year</th></tr></thead>
      <tbody>${TRADE.map(
        (t) => `<tr><td>${escape(t.item)}</td><td class="num">${escape(t.value)}</td><td>${escape(String(t.year))}</td></tr>`,
      ).join('')}</tbody>
    </table>
    ${sourceNote('BPS trade statistics and consumer prices, 2024.')}
  </section>`;
}

export function regions() {
  return `<h1>Regions &amp; provinces</h1>
  <p class="lede">Indonesia has 38 provinces across more than 17,000 islands.
  These are the ten most populous — together they hold about three quarters of the country.</p>
  <section class="card">
    <h2>Ten biggest provinces, 2024</h2>
    <div class="controls">
      <label>Search <input id="province-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
      <label>Island
        <select id="island-filter">
          <option value="all">All islands</option>
          <option value="Java">Java</option>
          <option value="Sumatra">Sumatra</option>
          <option value="Sulawesi">Sulawesi</option>
        </select>
      </label>
    </div>
    <div class="controls" role="group" aria-label="Sort provinces">
      <span class="controls-label">Sort by:</span>
      <button type="button" class="pill active" data-sort="population">Population</button>
      <button type="button" class="pill" data-sort="area">Area</button>
      <button type="button" class="pill" data-sort="density">Density</button>
      <button type="button" class="pill" data-sort="name">Name</button>
    </div>
    <table class="data-table">
      <thead><tr><th>Province</th><th>Island</th><th class="num">People (m)</th><th class="num">Area (km²)</th><th class="num">People / km²</th></tr></thead>
      <tbody id="province-rows">${provinceRows(PROVINCES)}</tbody>
    </table>
    <p id="province-count" class="source-note">Showing 10 of 10 provinces.</p>
    ${sourceNote('BPS mid-year estimates 2024; density computed from population and area.')}
  </section>
  <section class="card">
    <h2>Population by island group</h2>
    <p class="card-sub">Share of the national population, 2024.</p>
    <canvas id="chart-islands-regions" class="chart" height="240" aria-label="Horizontal bar chart of population share by island group"></canvas>
    ${sourceNote('BPS 2024, approximate shares.')}
  </section>
  <section class="card">
    <h2>The country in brief</h2>
    <ul class="facts">
      <li><strong>38</strong> provinces, after four new provinces were created in Papua in 2022.</li>
      <li><strong>514</strong> regencies and cities (416 regencies, 98 cities).</li>
      <li><strong>83,000+</strong> villages, from Sabang in Aceh to Merauke in South Papua.</li>
      <li><strong>Jakarta</strong> is the capital; the new capital, Nusantara, is under construction in East Kalimantan.</li>
      <li><strong>700+</strong> living languages are spoken across the archipelago; Indonesian is the national language.</li>
    </ul>
    ${sourceNote('BPS and Ministry of Home Affairs, 2024.')}
  </section>`;
}

export function wellbeing() {
  return `<h1>Education &amp; health</h1>
  <p class="lede">How long Indonesians live, how much they learn, and how healthy
  their children are — the numbers behind the Human Development Index of 75.02.</p>
  <section class="card">
    <div class="controls" role="group" aria-label="Wellbeing topic">
      <button type="button" class="pill active" data-wellbeing="education">Education</button>
      <button type="button" class="pill" data-wellbeing="health">Health</button>
    </div>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody id="wellbeing-rows"></tbody>
    </table>
    <p id="wellbeing-note" class="source-note"></p>
  </section>
  <section class="card">
    <h2>What the numbers mean</h2>
    <ul class="facts">
      <li>Schooling averages <strong>9.0 years</strong> — most Indonesians finish junior high school, and the typical child can now expect <strong>13.2 years</strong> of education.</li>
      <li>Life expectancy reached <strong>73.9 years</strong> in 2024, up from about 71 a decade earlier.</li>
      <li>Stunting — children too short for their age — fell to <strong>19.8%</strong> in 2024, but still affects about one child in five.</li>
      <li>Almost every household (<strong>99.4%</strong>) has electricity; <strong>91.9%</strong> have improved drinking water.</li>
    </ul>
    ${sourceNote('BPS 2024; Ministry of Health SSGI 2024.')}
  </section>`;
}

export function sources() {
  return `<h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site comes from a published source.
  Figures are rounded as published; densities and shares are computed from the
  published figures and labelled as such.</p>
  <section class="card">
    <h2>Sources</h2>
    <table class="data-table">
      <thead><tr><th>Source</th><th>What it provides</th><th>Note</th></tr></thead>
      <tbody>${SOURCES.map(
        (s) => `<tr><td>${escape(s.source)}</td><td>${escape(s.what)}</td><td>${escape(s.note)}</td></tr>`,
      ).join('')}</tbody>
    </table>
  </section>
  <section class="card">
    <h2>Methods &amp; caveats</h2>
    <ul class="facts">
      <li>Populations are BPS mid-year estimates; the last full census was in 2020.</li>
      <li>GDP in US dollars uses the World Bank's 2024 figure of about US$1.40 trillion; rupiah figures are BPS.</li>
      <li>Density is population divided by land area, computed from the two published figures.</li>
      <li>Poverty is measured each March and September by BPS; the rate shown is September.</li>
      <li>Unemployment is the open unemployment rate (TPT) measured each February and August; the rate shown is August.</li>
      <li>Island population shares are approximate and rounded to one decimal place.</li>
      <li>This site is an independent presentation of public statistics. It is not affiliated with BPS or the Government of Indonesia.</li>
    </ul>
  </section>
  <section class="card">
    <h2>About this site</h2>
    <p>Indonesia in Numbers is an original site built for make.fun's
    “Make the best national statistics site” bounty. All charts are drawn in
    the browser from the figures on this page — the site makes no network
    requests and works offline once loaded.</p>
  </section>`;
}

export function missing() {
  return `<h1>Page not found</h1>
  <p>There is no page at this address. Try one of the sections below.</p>
  <ul class="link-list">
    <li><a href="#/">Overview</a></li>
    <li><a href="#/population">Population</a></li>
    <li><a href="#/economy">Economy</a></li>
    <li><a href="#/regions">Regions</a></li>
    <li><a href="#/wellbeing">Education &amp; health</a></li>
    <li><a href="#/sources">Sources &amp; methods</a></li>
  </ul>`;
}

// Small lookups main.js needs after a page renders.
export const PAGE_DATA = {
  populationSeries: POPULATION_SERIES,
  gdpGrowthSeries: GDP_GROWTH_SERIES,
  povertySeries: POVERTY_SERIES,
  unemploymentSeries: UNEMPLOYMENT_SERIES,
  ageGroups: AGE_GROUPS,
  gdpSectors: GDP_SECTORS,
  provinces: PROVINCES,
  islandShares: ISLAND_SHARES,
  education: EDUCATION,
  health: HEALTH,
};
