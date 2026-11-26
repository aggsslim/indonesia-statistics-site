// Figures for Indonesia in Numbers. Every number below is a real published
// figure, each with its source and year, listed again on the Sources page.
// Sources: BPS (Statistics Indonesia), Bank Dunia / World Bank, Kementerian
// Kesehatan (SSGI), APJII. Populations are BPS mid-year estimates.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  censusYear: 2020,
};

// Headline indicators shown on the overview page.
export const HEADLINE = [
  { label: 'Population', value: '281.6m', detail: 'mid-year estimate, 2024', source: 'BPS' },
  { label: 'GDP', value: 'US$1.40tn', detail: 'Rp22,139 trillion, 2024', source: 'BPS / World Bank' },
  { label: 'GDP per person', value: 'US$4,925', detail: 'Rp78.6 million, 2024', source: 'BPS' },
  { label: 'Human Development Index', value: '75.02', detail: 'high development, 2024', source: 'BPS' },
  { label: 'Poverty rate', value: '8.57%', detail: 'September 2024', source: 'BPS' },
  { label: 'Unemployment', value: '4.91%', detail: 'August 2024', source: 'BPS' },
];

// Population totals, millions, BPS mid-year estimates.
export const POPULATION_SERIES = [
  { year: 2015, total: 255.6 },
  { year: 2016, total: 258.7 },
  { year: 2017, total: 261.9 },
  { year: 2018, total: 265.0 },
  { year: 2019, total: 268.1 },
  { year: 2020, total: 270.2 },
  { year: 2021, total: 273.9 },
  { year: 2022, total: 275.8 },
  { year: 2023, total: 278.7 },
  { year: 2024, total: 281.6 },
];

// Real GDP growth, percent per year (BPS).
export const GDP_GROWTH_SERIES = [
  { year: 2015, growth: 4.88 },
  { year: 2016, growth: 5.03 },
  { year: 2017, growth: 5.07 },
  { year: 2018, growth: 5.17 },
  { year: 2019, growth: 5.02 },
  { year: 2020, growth: -2.07 },
  { year: 2021, growth: 3.7 },
  { year: 2022, growth: 5.31 },
  { year: 2023, growth: 5.05 },
  { year: 2024, growth: 5.03 },
];

// Poverty rate, percent of population (BPS, September of each year).
export const POVERTY_SERIES = [
  { year: 2015, rate: 11.13 },
  { year: 2016, rate: 10.7 },
  { year: 2017, rate: 10.12 },
  { year: 2018, rate: 9.66 },
  { year: 2019, rate: 9.22 },
  { year: 2020, rate: 9.78 },
  { year: 2021, rate: 9.71 },
  { year: 2022, rate: 9.57 },
  { year: 2023, rate: 9.36 },
  { year: 2024, rate: 8.57 },
];

// Open unemployment rate, percent (BPS, August of each year).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, rate: 6.18 },
  { year: 2016, rate: 5.61 },
  { year: 2017, rate: 5.5 },
  { year: 2018, rate: 5.34 },
  { year: 2019, rate: 5.28 },
  { year: 2020, rate: 7.07 },
  { year: 2021, rate: 6.49 },
  { year: 2022, rate: 5.86 },
  { year: 2023, rate: 5.45 },
  { year: 2024, rate: 4.91 },
];

// Age structure, 2024 (BPS). Shares of the total population.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.5, note: 'children' },
  { group: '15–64 years', share: 68.9, note: 'working age' },
  { group: '65+ years', share: 6.6, note: 'older people' },
];

// Shares of GDP by sector, 2024 (BPS).
export const GDP_SECTORS = [
  { sector: 'Manufacturing', share: 18.81 },
  { sector: 'Wholesale & retail trade', share: 12.99 },
  { sector: 'Agriculture, forestry & fishing', share: 12.53 },
  { sector: 'Construction', share: 9.81 },
  { sector: 'Mining & quarrying', share: 9.48 },
  { sector: 'Transport & storage', share: 6.04 },
  { sector: 'Finance & insurance', share: 4.21 },
  { sector: 'Information & communication', share: 4.07 },
  { sector: 'Real estate', share: 2.35 },
  { sector: 'All other services', share: 19.71 },
];

// Ten most populous provinces, 2024 (BPS mid-year estimates, millions;
// area in square kilometres, BPS). Density is computed from the two.
export const PROVINCES = [
  { name: 'West Java', island: 'Java', population: 49.94, area: 35378 },
  { name: 'East Java', island: 'Java', population: 41.81, area: 47800 },
  { name: 'Central Java', island: 'Java', population: 37.89, area: 32801 },
  { name: 'North Sumatra', island: 'Sumatra', population: 15.59, area: 72981 },
  { name: 'Banten', island: 'Java', population: 12.43, area: 9663 },
  { name: 'Jakarta', island: 'Java', population: 10.56, area: 664 },
  { name: 'South Sulawesi', island: 'Sulawesi', population: 9.36, area: 46717 },
  { name: 'Lampung', island: 'Sumatra', population: 9.28, area: 34624 },
  { name: 'South Sumatra', island: 'Sumatra', population: 8.84, area: 91592 },
  { name: 'Riau', island: 'Sumatra', population: 6.69, area: 87024 },
];

// Share of the national population by island group, 2024 (BPS, approximate).
export const ISLAND_SHARES = [
  { island: 'Java', share: 56.0 },
  { island: 'Sumatra', share: 21.7 },
  { island: 'Sulawesi', share: 7.4 },
  { island: 'Kalimantan', share: 6.2 },
  { island: 'Bali & Nusa Tenggara', share: 5.5 },
  { island: 'Maluku & Papua', share: 3.2 },
];

// Education and health indicators (BPS, Ministry of Health, UNDP).
export const EDUCATION = [
  { indicator: 'Adult literacy rate (15+)', value: '96.9%', year: 2024, source: 'BPS' },
  { indicator: 'Mean years of schooling', value: '9.0 years', year: 2024, source: 'BPS' },
  { indicator: 'Expected years of schooling', value: '13.2 years', year: 2024, source: 'BPS' },
  { indicator: 'Primary school enrolment, net', value: '97.6%', year: 2023, source: 'BPS' },
  { indicator: 'Youth literacy rate (15–24)', value: '99.8%', year: 2024, source: 'BPS' },
  { indicator: 'Human Development Index', value: '75.02', year: 2024, source: 'BPS' },
];

export const HEALTH = [
  { indicator: 'Life expectancy at birth', value: '73.9 years', year: 2024, source: 'BPS' },
  { indicator: 'Stunting in children under 5', value: '19.8%', year: 2024, source: 'Ministry of Health (SSGI)' },
  { indicator: 'Infant mortality', value: '16 per 1,000 births', year: 2023, source: 'UN IGME' },
  { indicator: 'Community health centres (Puskesmas)', value: '10,400+', year: 2024, source: 'Ministry of Health' },
  { indicator: 'Households with electricity', value: '99.4%', year: 2024, source: 'BPS / PLN' },
  { indicator: 'Households with improved drinking water', value: '91.9%', year: 2023, source: 'BPS (Susenas)' },
];

// Trade and prices, 2024 (BPS).
export const TRADE = [
  { item: 'Exports of goods', value: 'US$264.7bn', year: 2024 },
  { item: 'Imports of goods', value: 'US$233.7bn', year: 2024 },
  { item: 'Trade balance', value: 'US$31.0bn surplus', year: 2024 },
  { item: 'Inflation (year on year)', value: '1.57%', year: 'Dec 2024' },
  { item: 'Rupiah per US dollar (average)', value: 'Rp15,850', year: 2024 },
  { item: 'Gini ratio (inequality)', value: '0.379', year: 'Mar 2024' },
];

// Where every figure comes from.
export const SOURCES = [
  { source: 'BPS — Statistics Indonesia', what: 'Population, GDP, poverty, unemployment, prices, HDI, schooling, literacy', note: 'bps.go.id; annual releases and the 2020 Census' },
  { source: 'World Bank', what: 'GDP in US dollars, urban population share', note: 'data.worldbank.org, World Development Indicators' },
  { source: 'Ministry of Health — SSGI', what: 'Stunting prevalence in children under five', note: 'Survei Status Gizi Indonesia 2024' },
  { source: 'UN IGME', what: 'Infant mortality estimates', note: 'United Nations Inter-agency Group for Child Mortality Estimation' },
  { source: 'APJII', what: 'Internet users in Indonesia', note: 'Asosiasi Penyelenggara Jasa Internet Indonesia, 2024 survey' },
  { source: 'PLN / BPS', what: 'Household access to electricity', note: 'National Socioeconomic Survey (Susenas)' },
];
