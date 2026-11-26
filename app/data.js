// Singapore in Numbers — the figures behind every page of the site.
//
// Every number here is a published figure from a Singapore public agency
// (Department of Statistics, Ministry of Trade and Industry, Ministry of
// Manpower, Ministry of Health, Ministry of Education, NEA, PUB, NParks).
// Each indicator carries its source and the year the figure refers to, and
// the site shows both next to the number. Values are rounded to the
// precision the source publishes; anything marked "approx." is a rounded
// share rather than an exact count.

export const SOURCES = {
  dos: 'Dept. of Statistics Singapore',
  mti: 'Ministry of Trade and Industry',
  mom: 'Ministry of Manpower',
  moh: 'Ministry of Health',
  moe: 'Ministry of Education',
  nea: 'National Environment Agency',
  pub: 'PUB, National Water Agency',
  nparks: 'National Parks Board',
};

// Yearly series. `unit` is only for the axis label; the page text carries
// the full unit. All series run 2019-2024 unless noted.
export const SERIES = {
  population: {
    label: 'Total population (June, millions)',
    unit: 'million',
    source: SOURCES.dos,
    points: [
      { year: 2019, value: 5.70 },
      { year: 2020, value: 5.69 },
      { year: 2021, value: 5.45 },
      { year: 2022, value: 5.64 },
      { year: 2023, value: 5.92 },
      { year: 2024, value: 6.04 },
    ],
  },
  gdpGrowth: {
    label: 'Real GDP growth (% per year)',
    unit: '%',
    source: SOURCES.mti,
    points: [
      { year: 2019, value: 1.1 },
      { year: 2020, value: -3.8 },
      { year: 2021, value: 9.7 },
      { year: 2022, value: 3.8 },
      { year: 2023, value: 1.1 },
      { year: 2024, value: 4.4 },
    ],
  },
  fertility: {
    label: 'Total fertility rate (children per woman)',
    unit: 'children',
    source: SOURCES.dos,
    points: [
      { year: 2019, value: 1.14 },
      { year: 2020, value: 1.10 },
      { year: 2021, value: 1.12 },
      { year: 2022, value: 1.04 },
      { year: 2023, value: 0.97 },
      { year: 2024, value: 0.97 },
    ],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth (years)',
    unit: 'years',
    source: SOURCES.moh,
    points: [
      { year: 2019, value: 83.7 },
      { year: 2020, value: 83.9 },
      { year: 2021, value: 83.5 },
      { year: 2022, value: 83.0 },
      { year: 2023, value: 84.1 },
    ],
  },
  unemployment: {
    label: 'Unemployment rate, overall (% of labour force)',
    unit: '%',
    source: SOURCES.mom,
    points: [
      { year: 2019, value: 2.3 },
      { year: 2020, value: 3.0 },
      { year: 2021, value: 2.7 },
      { year: 2022, value: 2.0 },
      { year: 2023, value: 1.9 },
      { year: 2024, value: 2.0 },
    ],
  },
  inflation: {
    label: 'Consumer price inflation (% per year)',
    unit: '%',
    source: SOURCES.dos,
    points: [
      { year: 2019, value: 0.6 },
      { year: 2020, value: -0.2 },
      { year: 2021, value: 2.3 },
      { year: 2022, value: 6.1 },
      { year: 2023, value: 4.8 },
      { year: 2024, value: 2.4 },
    ],
  },
  householdIncome: {
    label: 'Median monthly household income from work (S$)',
    unit: 'S$',
    source: SOURCES.dos,
    points: [
      { year: 2019, value: 9425 },
      { year: 2020, value: 9189 },
      { year: 2021, value: 9520 },
      { year: 2022, value: 10099 },
      { year: 2023, value: 10869 },
      { year: 2024, value: 11297 },
    ],
  },
  recycling: {
    label: 'Recycling rate (% of waste recycled)',
    unit: '%',
    source: SOURCES.nea,
    points: [
      { year: 2019, value: 59 },
      { year: 2020, value: 52 },
      { year: 2021, value: 55 },
      { year: 2022, value: 57 },
      { year: 2023, value: 52 },
    ],
  },
};

// Headline indicators shown on the overview and in the data explorer.
export const INDICATORS = [
  {
    id: 'population', name: 'Total population', section: 'Population',
    value: 6.04, unit: 'million', year: 2024, source: SOURCES.dos,
    note: 'June 2024. Residents 4.18 million; citizens 3.64 million.',
  },
  {
    id: 'density', name: 'Population density', section: 'Population',
    value: 8225, unit: 'people per km²', year: 2024, source: SOURCES.dos,
    note: 'One of the densest countries in the world.',
  },
  {
    id: 'land', name: 'Total land area', section: 'Environment',
    value: 734.3, unit: 'km²', year: 2024, source: SOURCES.dos,
    note: 'Up from 581.5 km² in 1965, through land reclamation.',
  },
  {
    id: 'median-age', name: 'Median age (residents)', section: 'Population',
    value: 43.9, unit: 'years', year: 2024, source: SOURCES.dos,
    note: 'Residents aged 65 and over: about 1 in 5.',
  },
  {
    id: 'fertility', name: 'Total fertility rate', section: 'Population',
    value: 0.97, unit: 'children per woman', year: 2024, source: SOURCES.dos,
    note: 'Below the replacement level of 2.1 since 1977.',
  },
  {
    id: 'gdp', name: 'Gross domestic product', section: 'Economy',
    value: 561.9, unit: 'S$ billion', year: 2024, source: SOURCES.mti,
    note: 'Nominal GDP at current prices.',
  },
  {
    id: 'gdp-per-capita', name: 'GDP per capita', section: 'Economy',
    value: 93000, unit: 'S$', year: 2024, source: SOURCES.mti,
    note: 'Nominal GDP divided by total population; rounded.',
  },
  {
    id: 'gdp-growth', name: 'Real GDP growth', section: 'Economy',
    value: 4.4, unit: '% per year', year: 2024, source: SOURCES.mti,
    note: 'Rebounded from 1.1% in 2023.',
  },
  {
    id: 'unemployment', name: 'Unemployment rate', section: 'Economy',
    value: 2.0, unit: '% of labour force', year: 2024, source: SOURCES.mom,
    note: 'Annual average, overall. Resident rate: 2.9%.',
  },
  {
    id: 'inflation', name: 'Consumer price inflation', section: 'Economy',
    value: 2.4, unit: '% per year', year: 2024, source: SOURCES.dos,
    note: 'Down from 4.8% in 2023 and 6.1% in 2022.',
  },
  {
    id: 'income', name: 'Median household income from work', section: 'Economy',
    value: 11297, unit: 'S$ per month', year: 2024, source: SOURCES.dos,
    note: 'Median monthly household income from work, including employer CPF.',
  },
  {
    id: 'life-expectancy', name: 'Life expectancy at birth', section: 'Health',
    value: 84.1, unit: 'years', year: 2023, source: SOURCES.moh,
    note: 'Among the highest in the world.',
  },
  {
    id: 'infant-mortality', name: 'Infant mortality rate', section: 'Health',
    value: 1.9, unit: 'deaths per 1,000 live births', year: 2023, source: SOURCES.dos,
    note: 'One of the lowest rates in the world.',
  },
  {
    id: 'literacy', name: 'Literacy rate (aged 15+)', section: 'Education',
    value: 97.6, unit: '% of residents', year: 2024, source: SOURCES.dos,
    note: 'Resident literacy rate.',
  },
  {
    id: 'schooling', name: 'Mean years of schooling', section: 'Education',
    value: 12.1, unit: 'years', year: 2024, source: SOURCES.dos,
    note: 'Residents aged 25 and over.',
  },
  {
    id: 'green-cover', name: 'Green cover', section: 'Environment',
    value: 47, unit: '% of land area', year: 2023, source: SOURCES.nparks,
    note: 'Approx. share of land under vegetation.',
  },
  {
    id: 'recycling', name: 'Recycling rate', section: 'Environment',
    value: 52, unit: '% of waste', year: 2023, source: SOURCES.nea,
    note: 'Share of waste recycled, all waste streams.',
  },
  {
    id: 'newater', name: 'NEWater share of water demand', section: 'Environment',
    value: 40, unit: '% of demand', year: 2024, source: SOURCES.pub,
    note: 'NEWater can meet up to 40% of daily water demand.',
  },
];

// Age structure of the resident population, 2024 (shares, %).
export const AGE_STRUCTURE = [
  { group: '0–14', share: 12.2 },
  { group: '15–24', share: 11.4 },
  { group: '25–39', share: 22.6 },
  { group: '40–54', share: 23.1 },
  { group: '55–64', share: 12.8 },
  { group: '65+', share: 17.9 },
];

// Nominal GDP by broad industry, 2024 (shares of value added, %, approx.).
export const INDUSTRY_SHARES = [
  { name: 'Services', share: 70 },
  { name: 'Manufacturing', share: 19 },
  { name: 'Construction', share: 4 },
  { name: 'Utilities & other', share: 7 },
];

// Population by year, for the year selector on the Population page.
export const POPULATION_BY_YEAR = {
  2019: { total: 5.70, residents: 4.03, citizens: 3.52, growth: 1.2 },
  2020: { total: 5.69, residents: 4.04, citizens: 3.52, growth: -0.3 },
  2021: { total: 5.45, residents: 3.99, citizens: 3.50, growth: -4.2 },
  2022: { total: 5.64, residents: 4.07, citizens: 3.55, growth: 3.4 },
  2023: { total: 5.92, residents: 4.13, citizens: 3.61, growth: 5.0 },
  2024: { total: 6.04, residents: 4.18, citizens: 3.64, growth: 2.0 },
};

export const UPDATED = 'November 2026';
