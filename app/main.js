// Router and controls for Indonesia in Numbers.
// Hash routes: #/ overview, #/population, #/economy, #/regions,
// #/wellbeing, #/sources. Every control on every page works without the
// network: charts are drawn from data.js and tables are filtered in place.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { drawBars, drawDonut, drawHBars, drawLine } from './charts.js';
import { PAGE_DATA, economy, missing, overview, population, regions, sources, wellbeing } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];

const ROUTES = {
  '/': overview,
  '/population': population,
  '/economy': economy,
  '/regions': regions,
  '/wellbeing': wellbeing,
  '/sources': sources,
};

function route() {
  const path = location.hash.replace(/^#/, '') || '/';
  return ROUTES[path] ? path : null;
}

function drawIfPresent(id, draw) {
  const canvas = document.getElementById(id);
  if (canvas) draw(canvas);
}

function growthPoints(series) {
  return series.map((p, i) => ({
    label: String(p.year),
    value: i === 0 ? 0 : Number((((p.total - series[i - 1].total) / series[i - 1].total) * 100).toFixed(2)),
  }));
}

function wireOverview() {
  let metric = 'total';
  const drawPop = () => {
    drawIfPresent('chart-population', (canvas) => {
      if (metric === 'growth') {
        drawBars(canvas, growthPoints(PAGE_DATA.populationSeries).slice(1), { format: 'percent', color: '#3f7fb8', min: -3 });
      } else {
        drawBars(canvas, PAGE_DATA.populationSeries.map((p) => ({ label: String(p.year).slice(2), value: p.total })), {
          format: 'millions',
        });
      }
    });
  };
  drawPop();
  document.querySelectorAll('[data-pop-metric]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-pop-metric]').forEach((b) => b.classList.toggle('active', b === button));
      metric = button.dataset.popMetric;
      drawPop();
    });
  });

  const drawGdp = () => {
    const range = document.getElementById('gdp-range');
    const series = range && range.value === 'recent' ? PAGE_DATA.gdpGrowthSeries.slice(5) : PAGE_DATA.gdpGrowthSeries;
    drawIfPresent('chart-gdp', (canvas) => {
      drawLine(
        canvas,
        series.map((p) => ({ label: String(p.year).slice(2), value: p.growth })),
        { format: 'percent', min: -3, max: 10 },
      );
    });
  };
  drawGdp();
  const range = document.getElementById('gdp-range');
  if (range) range.addEventListener('change', drawGdp);
}

function wirePopulation() {
  drawIfPresent('chart-population-full', (canvas) => {
    drawBars(
      canvas,
      PAGE_DATA.populationSeries.map((p) => ({ label: String(p.year).slice(2), value: p.total })),
      { format: 'millions' },
    );
  });
  drawIfPresent('chart-age', (canvas) => {
    drawHBars(
      canvas,
      PAGE_DATA.ageGroups.map((g) => ({ label: g.group, value: g.share })),
      { format: 'percent' },
    );
  });
  drawIfPresent('chart-islands', (canvas) => {
    drawHBars(
      canvas,
      PAGE_DATA.islandShares.map((s) => ({ label: s.island, value: s.share })),
      { format: 'percent' },
    );
  });
}

function wireEconomy() {
  let view = 'donut';
  const drawSectors = () => {
    drawIfPresent('chart-sectors', (canvas) => {
      if (view === 'bars') {
        drawHBars(
          canvas,
          PAGE_DATA.gdpSectors.map((s) => ({ label: s.sector, value: s.share })),
          { format: 'percent' },
        );
      } else {
        drawDonut(
          canvas,
          PAGE_DATA.gdpSectors.map((s) => ({ label: s.sector, value: s.share })),
          { centre: '100%', centreSub: 'of GDP' },
        );
      }
    });
  };
  drawSectors();
  document.querySelectorAll('[data-sector-view]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-sector-view]').forEach((b) => b.classList.toggle('active', b === button));
      view = button.dataset.sectorView;
      drawSectors();
    });
  });
  drawIfPresent('chart-growth', (canvas) => {
    drawLine(
      canvas,
      PAGE_DATA.gdpGrowthSeries.map((p) => ({ label: String(p.year).slice(2), value: p.growth })),
      { format: 'percent', min: -3, max: 10 },
    );
  });
  drawIfPresent('chart-poverty', (canvas) => {
    drawLine(
      canvas,
      PAGE_DATA.povertySeries.map((p) => ({ label: String(p.year).slice(2), value: p.rate })),
      { format: 'percent', min: 0, max: 12 },
    );
  });
  drawIfPresent('chart-jobs', (canvas) => {
    drawLine(
      canvas,
      PAGE_DATA.unemploymentSeries.map((p) => ({ label: String(p.year).slice(2), value: p.rate })),
      { format: 'percent', min: 0, max: 8 },
    );
  });
}

function provinceRow(p) {
  const density = Math.round((p.population * 1000000) / p.area);
  return `<tr><td>${p.name}</td><td>${p.island}</td>
    <td class="num">${p.population.toFixed(2)}</td>
    <td class="num">${p.area.toLocaleString('en-US')}</td>
    <td class="num">${density.toLocaleString('en-US')}</td></tr>`;
}

function wireRegions() {
  let sortKey = 'population';
  const search = document.getElementById('province-search');
  const islandFilter = document.getElementById('island-filter');
  const rows = document.getElementById('province-rows');
  const count = document.getElementById('province-count');

  const apply = () => {
    const query = (search ? search.value : '').trim().toLowerCase();
    const island = islandFilter ? islandFilter.value : 'all';
    let list = PAGE_DATA.provinces.filter(
      (p) =>
        (island === 'all' || p.island === island) &&
        (query === '' || p.name.toLowerCase().includes(query)),
    );
    const densityOf = (p) => (p.population * 1000000) / p.area;
    if (sortKey === 'population') list = [...list].sort((a, b) => b.population - a.population);
    if (sortKey === 'area') list = [...list].sort((a, b) => b.area - a.area);
    if (sortKey === 'density') list = [...list].sort((a, b) => densityOf(b) - densityOf(a));
    if (sortKey === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    rows.innerHTML =
      list.map(provinceRow).join('') ||
      '<tr><td colspan="5">No province matches that search.</td></tr>';
    count.textContent = `Showing ${list.length} of ${PAGE_DATA.provinces.length} provinces.`;
  };

  if (search) search.addEventListener('input', apply);
  if (islandFilter) islandFilter.addEventListener('change', apply);
  document.querySelectorAll('[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('active', b === button));
      sortKey = button.dataset.sort;
      apply();
    });
  });
  drawIfPresent('chart-islands-regions', (canvas) => {
    drawHBars(
      canvas,
      PAGE_DATA.islandShares.map((s) => ({ label: s.island, value: s.share })),
      { format: 'percent' },
    );
  });
}

function wireWellbeing() {
  const rows = document.getElementById('wellbeing-rows');
  const note = document.getElementById('wellbeing-note');
  let topic = 'education';
  const renderTable = () => {
    const list = topic === 'education' ? PAGE_DATA.education : PAGE_DATA.health;
    rows.innerHTML = list
      .map(
        (r) =>
          `<tr><td>${r.indicator}</td><td class="num">${r.value}</td><td>${r.year}</td><td>${r.source}</td></tr>`,
      )
      .join('');
    note.textContent =
      topic === 'education'
        ? 'Source: BPS 2023–2024. Literacy is the share of people aged 15 and over who can read and write.'
        : 'Source: BPS and the Ministry of Health (SSGI), 2023–2024.';
  };
  renderTable();
  document.querySelectorAll('[data-wellbeing]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-wellbeing]').forEach((b) => b.classList.toggle('active', b === button));
      topic = button.dataset.wellbeing;
      renderTable();
    });
  });
}

function render() {
  window.__shotReady = false;
  const path = route();
  const page = path ? ROUTES[path] : missing;
  document.title = `${path === '/' ? 'Indonesia in Numbers' : `${pageTitle(path)} | Indonesia in Numbers`}`;
  app.innerHTML = page();
  navLinks.forEach((link) => {
    link.classList.toggle('current', link.dataset.route === (path || '/missing'));
    if (link.dataset.route === (path || '/missing')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (path === '/') wireOverview();
  if (path === '/population') wirePopulation();
  if (path === '/economy') wireEconomy();
  if (path === '/regions') wireRegions();
  if (path === '/wellbeing') wireWellbeing();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function pageTitle(path) {
  return {
    '/population': 'Population',
    '/economy': 'Economy',
    '/regions': 'Regions & provinces',
    '/wellbeing': 'Education & health',
    '/sources': 'Sources & methods',
  }[path] || 'Page not found';
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  // Redraw charts at the new width so they stay sharp.
  if (route() === '/') wireOverview();
  if (route() === '/population') wirePopulation();
  if (route() === '/economy') wireEconomy();
  if (route() === '/regions') {
    drawIfPresent('chart-islands-regions', (canvas) => {
      drawHBars(
        canvas,
        PAGE_DATA.islandShares.map((s) => ({ label: s.island, value: s.share })),
        { format: 'percent' },
      );
    });
  }
});
render();
