export type LensCategory =
  | "all"
  | "wealth"
  | "talent"
  | "industry"
  | "friction"
  | "demographics";

export interface SourceRef {
  id: string;
  title: string;
  publisher: string;
  year: string;
  category: "Demographics & Income" | "Education & Talent" | "Industry & Real Estate" | "Taxes, Migration & Incentives";
  url: string;
}

export interface StatBenchmark {
  id: string;
  category: Exclude<LensCategory, "all">;
  label: string;
  njValue: string;
  usValue: string;
  delta: string;
  deltaTone: "alpha" | "friction" | "neutral";
  njBarPct: number;
  usBarPct: number;
  insight: string;
  sourceId: string;
  survey: string;
}

export interface CountyProfile {
  name: string;
  medianIncome: number;
  medianIncomeDisplay: string;
  vsUsMultiple: string;
  corridor: "NYC Metro" | "Central / Corridor" | "Philly Metro";
  primaryEdge: string;
  keyHubs: string;
  targetPlay: string;
}

export interface PlaybookStrategy {
  id: string;
  name: string;
  tagline: string;
  targetCorridors: string[];
  keyMetrics: { label: string; value: string }[];
  incentives: string[];
  executionEdge: string;
}

export const SOURCES: SourceRef[] = [
  {
    id: "census-nj-profile",
    title: "New Jersey State Profile & ACS 1-Year Estimates",
    publisher: "Census Reporter (U.S. Census Bureau ACS)",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHGHBhNvE3nXsBuIHEX-6Ln219IqwYIWG5xuDzOYjK-QkMiUfcjSlOgXKJCGojVuYVmT2NC7pKAJ0vGTH6gV9gx5w04vVYrZR5qGujNb90Shp5n7a5dplaD_BCLzZSQZ5zga6F6egNwqCAH9028GQ==",
  },
  {
    id: "census-us-income",
    title: "Income, Poverty and Health Insurance Coverage in the United States",
    publisher: "U.S. Census Bureau",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGVKxSnVRnEl_UJlCcdIbNE8zZICXGXlEys_Lg3CTWz_XeW2UO71PValBf3DOJOmPv0t5QFmLBky4Cm3d_QdVDbYPXvkAkXPtabeNNS7q2lg5y72A_XRb0ZUfFwR3BjrsnOOl1NhsY=",
  },
  {
    id: "bea-pcpi",
    title: "State Personal Income & Per Capita Personal Income",
    publisher: "U.S. Bureau of Economic Analysis (BEA)",
    year: "2024–2025",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGtlGylPh5Kwfkcf-xyVp1BQ1nE4-wTJjG6A4t1T0Ut63dD4yCf98wy8Ybh1QmhgTvz9TAZTns8H1DN_BvCZoFXmXw5LddRxw1RjpOAX_HxwxQxL4IAFUZlHAX8419KhQENuArQoXC46gL6VHbzz-6bDdOfi2SZIm4l_W2AWo_38WlCzIUdEDya3U_-05MlDSzWQqjcTEx-dUOhRoiqHwtH1Of-LR09NwlQ6RVY38PQP_tTiJGN--O1GibWluFF0rdR7O7mc6O9oj21vTKjjXBPimZJb_ed9_lu0DJLyMu95l4NqEPi-ePCrD8Lb4kkMrZZ3UbXNp0a-uI=",
  },
  {
    id: "nj-almanac-pop",
    title: "New Jersey Population & Density Estimates",
    publisher: "New Jersey Almanac",
    year: "2025",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQErXqpfYSMIHrflbJRoL1xO5h-v4oa0PKD16fSgB_dvXNAdYKbk1gz1yXhOUTRj2V7QMtLI-3AsODxMyETxUt8AW5wv64WscSZ8o54bX9BuK0UDwSMWyRzCz7bIQ0IDr9a9vZFVNXs=",
  },
  {
    id: "immigrant-map-nj",
    title: "New Jersey Foreign-Born Population Statistics",
    publisher: "Immigrant Map / ACS",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHWrHtZv9riSZ2WEXx9TRBqVtE7ngCI9PzPmFku20EUmdFHAcQUvmSQcAjKLDjgk_joBmsLNvkE_BsjOcGyhcedEkxgmkVejFIXyEuXKh3ps7YBe-eeFhvRPCp-0yc5ekszkgesAFcoEaSAI5O9Edfuks0=",
  },
  {
    id: "neilsberg-counties",
    title: "New Jersey Counties by Median Household Income",
    publisher: "Neilsberg Research (ACS)",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGKByaEeCy7IjQZR-mHOj12SsEFUjsMRn66h_rmPunkR1o9dzigwnjhqRq8yfEL4_utFL1st0f-8YubQLtyvIqlFSPxi0HbOlYmMFgJEyr-2sX1JmYdYGygbofTrikDAA0yLuP-nh3Wk8UdMmp0wqrDZat-LLeTbqh7xe8VG3ZUTTUp8dGTTcxHlAoYTBVrcw==",
  },
  {
    id: "kiplinger-millionaires",
    title: "States With the Highest Percentage of Millionaires",
    publisher: "Kiplinger / Phoenix Marketing International",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHAZH75YpuK8Nh8s43W_kkln66mQIWyJwtrXY-8rHnPEpBVvlQ-Lcn0RwzzOfNlm5LLbve8cp3WsvVSlXvwEotClHAUCqxKYqfIyeMnPCO4Vou98l1CJHX3Uw1l0SdWXd78SZ_gkkZDKLvKvtWRA8QYqJ3d3lIXVjPNjCupkBb6hnQ6yK9ANg6fgqVEZM8_BRdmFPuHF8gSzApQUBshvsKBjbI=",
  },
  {
    id: "njpp-poverty",
    title: "New Jersey Poverty & Household Income Analysis",
    publisher: "New Jersey Policy Perspective (NJPP)",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQERNEIH01kIm9HVqedwavJDx2dPOYuaoTtVGUYv3bcvFOUy3DxnP-xHvCODKC9W3rFkFmDjTaaOwBFwOhkUYHEvbHjQ-I3pcLVFi9_-BF61ix_EGuZC-hK3cl4AApWVmgyEMp1AXADAlgYc779mdFaaxUe7kEhqQzEY2N7GrRns1cup25TnPpDXPKsXk-KWF2xh1Yj4uhhm6FRBERqRLwzH2E6uUg==",
  },
  {
    id: "americainnumbers-housing",
    title: "Median Home Value & Homeownership (ACS Table B25077)",
    publisher: "America in Numbers (U.S. Census ACS)",
    year: "2024",
    category: "Demographics & Income",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF9VTL7xweMfKoC6Rqh8XhLR0mDM7T7XDpxxevgz9yr26IAHxZ90CNDhK03MsptJ7Q913x2WgtcCtV-rRFiyOLcAusKAPbr60VpfO_hzj6BsWJQjgIZAWv-0FeXr0sEfFSEggNIa5ScXkxpSno=",
  },
  {
    id: "census-education-us",
    title: "Educational Attainment in the United States (QuickFacts / ACS)",
    publisher: "U.S. Census Bureau",
    year: "2024",
    category: "Education & Talent",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE-FjwRrtOp2Wm4jgHsHgjVx7MOtMmUIT40ZbfdM9TiOMWlk81KbIlkvDZ3Ouao-5NeBx1xQn8Gcb9UApGp0pQ3nzFIEY81KG1iYMJHJwyn2kOrpS41Nd5fcFeOvsJLTaORsC3bAdq2pcQs5MR_6T7BfXF-KfbOo1Tl30uwX_w=",
  },
  {
    id: "stlouisfed-bachelors-nj",
    title: "Bachelor's Degree or Higher for New Jersey (FRED)",
    publisher: "Federal Reserve Bank of St. Louis",
    year: "2024",
    category: "Education & Talent",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFoQ6YrznFFqSxR7g6vrwh-2z-Bl1E0IBQlscz31NdTUcnSa7QPHWlTISmx-fPNdTTtqjSls-DyEWaXi_KP_qAxC2R5a2wnd0ZER52eTiBFXBU4w1uM94a6MWz_wyJ0DvZDlpNCuicDrWMDVVZvFtR5vcyf",
  },
  {
    id: "census-school-spending",
    title: "Annual Survey of School System Finances (Per-Pupil Spending)",
    publisher: "U.S. Census Bureau",
    year: "2024",
    category: "Education & Talent",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGvbxRjgorkTTvRLAHqDonFhFSuKadeqydgCqVY005em6XLkGHCVh_-gZeaFfygbqmfUgV_w9Xz0D_4jwOpn1U0rVbM1KC5QecEpGUVFcpUv75Nxrdk0wUztKcGJiZTFA5AKOSIPtK99-HlgChurx8xMIlITXgcTLwNsjdsDOYGerDsjiCi",
  },
  {
    id: "wallethub-schools",
    title: "States with the Best & Worst School Systems",
    publisher: "WalletHub",
    year: "2025–2026",
    category: "Education & Talent",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGCvsJEp0F51zOg_6EsGYdDhb3mnqC3Wx-UB5p0Keu4PlhMiT2tt8_7R19WEV5KCf8OC37feoRSfKC9X7AgPalFOYgABdB_N9kWlPm6eyJfh7fME1OeiGhVxIrivMJd7weLPDG6npHPZoCwNTU773nr2t8=",
  },
  {
    id: "nsf-herd-rutgers",
    title: "Higher Education Research & Development (HERD) Survey",
    publisher: "National Science Foundation (NSF NCSES)",
    year: "2024",
    category: "Education & Talent",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGj7xXZtruIM2_9-hPDf1D54z0sfnYXUAjsXCXpiCn4ezl2Pe63e1MIdwKYHoaRNHNnlo03GMWlwRd0dln3glVOM4jz4Jd4rsS3eCKbpu97x-GahQmfq6pWDuh8y6ADHaaB0ib15XQUx6FxNbBGrw2Cz37kkpEuG_V-F4bw",
  },
  {
    id: "usafacts-nj-gdp",
    title: "New Jersey Economy & Gross Domestic Product",
    publisher: "USAFacts (U.S. BEA Data)",
    year: "2024–2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF9W92vIgB8O9WYzJGWC87vjrYxpE0v-0elC_zMO-BxUMsKJHkZA10WXxvI2Z44oRG8LA-A9wcYu1GSUD_HsdwaDoUBLe2b42EGgPrO3sHdGEqfHBkiIHZO0gFOzhfjXVKe9RxWFgJp-593I_fJYld1-CgMS6YmqTuoxOcHbDo-m0b1qjYm2YdVxdG2",
  },
  {
    id: "sba-nj-2025",
    title: "New Jersey Small Business Economic Profile",
    publisher: "U.S. Small Business Administration (SBA)",
    year: "2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHX_EVWlpy1ievRncNh4mpIkZ-67r6URqdpUzJk2gdT8DJmjoA9GdtQwbhw9GxAU9wZf80QYp80O78dw1rWDYB3rAPm8qFuoXl879kMh9u8M6GbTrygHFcWXv3FZTTzX3gGaiQPSB0Oz1l0NiAqPfZl-CafaGeAQPsmgzk-cvmLYwm3-tSk-sYUrelb",
  },
  {
    id: "choosenj-vc",
    title: "New Jersey Venture Capital & Innovation Ecosystem",
    publisher: "Choose New Jersey (PitchBook Data)",
    year: "2024",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGW_jdOnqI_Mzh-6Rz5PtW3pzjIpAUdSoJO2Du1Uzi0er_FDdWECFeiKEudOMK2IbnYx6DlNlZq3oBsZJZR86ca8ChnWFdCGbL1WoFlbUF9eyBEnK5lh8YDEnLE2HeXD_4epsAu7RhxFJp4ceFSyWemVEIYKDdn4F39AylmPHE3NKJQbVSP_6_SZpy9-5RyhS4Q9bkZ0EuBNYsX1CU=",
  },
  {
    id: "choosenj-lifesci",
    title: "Life Sciences & Pharma Concentration in New Jersey",
    publisher: "Choose New Jersey",
    year: "2024–2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEceptbL_etx2aC6xnzQoEy12-iqaYC7ddtwhZsM0e8p87Zm18KMrQODR5QreD0RR9deMpAa8Z2gD--op6Xyt8H0H5OQl-QspIwuKaVwyhdS6BUXU_rIl3kpFmN2wjBOrxg93CNU1Gy8w==",
  },
  {
    id: "panynj-cargo",
    title: "Port of New York and New Jersey Annual Cargo & TEU Volume",
    publisher: "Port Authority of NY & NJ",
    year: "2024–2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFv1YSceG_tiLynxBwVi2a1DJ8LIgYgPjog5bR05NzLJnngzf25F285FvLBQiwJk3heQnd8B80soa94aNsUXpJYhiazcH49CJEMaRSFgonvfWaCVgFTWvHAf8Sn_EJF9eOJgIiFH-J1GtijE60yLDPQiIrcvul44v7C4kEIQSFw",
  },
  {
    id: "cushman-industrial-nj",
    title: "New Jersey Industrial MarketBeat Q4 2025",
    publisher: "Cushman & Wakefield",
    year: "2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFX1JL0_IuRSm3ISaj5Y0Zs4F68_MeD4F21BQHwSKM9fBMDOMroOffx4MVxLtKeSxz1VLo37NDJ_6VWk_PO55EocX2lJyPc4AWps0AF5dHkZQxlYpIJmczaXXBF_sdX_72y4-cRCitO3iTUxJ9AH9IBDd0qGjnIGj-dK1iinj2MSixLsEQmZClplh6dL2YjDmd3wxbMVG4Z4Wq-Toba8mV1VDRdUFGW58b4eoLQtlZUkGHy-dZbDN1-j8GllKU63JQfFSBael0C2-CqpkyCuaXtTMBwTqYp0Ham1PfKYMW_ZrOLfl64",
  },
  {
    id: "visualcapitalist-f500",
    title: "Fortune 500 Headquarters by State",
    publisher: "Visual Capitalist / Fortune",
    year: "2025",
    category: "Industry & Real Estate",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEfVc8CeBn3j6FjfRbwTkf-HAERqXoSW2i4JEIYMXRuf69RB86V0ne0dQVyuNjwMwVx70y1KJRAKxkyT6bl1RrJR9MW1VfY4sLThL8WvQ0JnlwsoCYzYKonKwvnSSgg91d9B7vArcW8vjri06wVPFoDdsEMkIhYmSce76CIywbXbLiFm7hpIU_aQdAB0fO_gtCb",
  },
  {
    id: "taxfoundation-nj",
    title: "State & Local Tax Burdens by State",
    publisher: "Tax Foundation",
    year: "2024–2025",
    category: "Taxes, Migration & Incentives",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGynXCSdzNG5ECY6_Weagfyrp_zO4yD7M0ZKmC3C6CiGMuxrXujCr_QtwKaVz5Law25RcFhlEOOYC3b-zSjJyPzvFk1K0FWWfjQPFYw7N91DitcZIvfAN63Uy5vKCoAxUNuxpSYSjpwaw-tpxW3oxMAKLAmLFtxsZ2Cr_93A7SxITMLnEXLLeyX7beZktvSqOI=",
  },
  {
    id: "patch-prop-tax",
    title: "New Jersey Average Residential Property Tax Bill",
    publisher: "NJ Dept. of Community Affairs (via Patch)",
    year: "2025",
    category: "Taxes, Migration & Incentives",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEVprO4kylOw-Cl8xBLb69yblySvFyFJF66gWvf4CmZaKjHIS40PNdXHhZ1PtemqyYEFkmriY62USYvVqA4ikG2DNE62Pnwjvnt168bW1xdI2OiwUPgOQUxZ4YQwj4pKmcmuO_z8KcxcxQGuEcBBK9Qerjru5oNGkhNX-D65QuI-gwjhJgV6KHUahsRBuheWizIusM2jg==",
  },
  {
    id: "irs-soi-migration",
    title: "SOI Tax Stats — State-to-State Migration Data",
    publisher: "Internal Revenue Service (IRS)",
    year: "2022–2023 Filing",
    category: "Taxes, Migration & Incentives",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH_Wpv1oo8tFsGRy873DSZRwPwAovalBqL7fvL72gK0hb8_0Qk6YAl7urBH1QEROMx-CgjhatAYg6W_q3GzKSIqXtNPvypzQKyjnYUGcqEcAAFWauYwp6e4OvhDYJkn8FxzF2DOuVge4LwzDHyUr3gYvg==",
  },
  {
    id: "njeda-manufacturing",
    title: "Next New Jersey Manufacturing Program ($500M Tax Credits)",
    publisher: "New Jersey Economic Development Authority (NJEDA)",
    year: "2025",
    category: "Taxes, Migration & Incentives",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEywQau8RIEJ33GpSFSfOhSU6ZOnCcllUF4u0BSq7xVl3Lf9IWuzX0OUo6moJGLoSQHQbHubieizTbWDnMoZN89MmVezqmq87B7ghhfyTCvxu_Njnigdw==",
  },
  {
    id: "njeda-evergreen",
    title: "New Jersey Innovation Evergreen Fund (NJIEF) & Emerge",
    publisher: "New Jersey Economic Development Authority (NJEDA)",
    year: "2024–2025",
    category: "Taxes, Migration & Incentives",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH_zoXRXcBZOVZ7EYn1GLSq0nAaEXC9HnWNbeaP23dNiiuqokDxCBf3W2QEczu7xNu6nIikoJS2uZ60ylZtKPYUKb6BwQXvGZtPzaxOn3p8iP0jRBJd2A==",
  },
];

export const HERO_SIGNALS = [
  {
    label: "Median Household Income",
    nj: "$104,294",
    us: "$81,604",
    spread: "+27.8% vs US",
    tone: "alpha" as const,
    note: "2024 ACS 1-Year",
  },
  {
    label: "Population Density",
    nj: "1,298 / sq mi",
    us: "99 / sq mi",
    spread: "13.1x US (#1)",
    tone: "alpha" as const,
    note: "2025 Census Est.",
  },
  {
    label: "$200k+ Households",
    nj: "22.0%",
    us: "13.7%",
    spread: "1.61x Concentration",
    tone: "alpha" as const,
    note: "770k+ NJ Households",
  },
  {
    label: "Avg. Property Tax Bill",
    nj: "$10,570",
    us: "~2.23% Eff. Rate",
    spread: "#1 Highest in US",
    tone: "friction" as const,
    note: "2025 NJ DCA",
  },
];

export const BENCHMARKS: StatBenchmark[] = [
  {
    id: "median-income",
    category: "wealth",
    label: "Median Household Income",
    njValue: "$104,294",
    usValue: "$81,604",
    delta: "+$22,690 (+27.8%)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 78,
    insight: "Consumer purchasing power sits nearly 28% above the U.S. median, compressing customer acquisition cost for premium B2C and local wealth services.",
    sourceId: "census-nj-profile",
    survey: "2024 ACS 1-Year",
  },
  {
    id: "pcpi",
    category: "wealth",
    label: "Per Capita Personal Income",
    njValue: "$88,223",
    usValue: "$77,028",
    delta: "+$11,195 (+14.5%)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 87,
    insight: "Ranks #8 nationwide in BEA personal income per capita, propelled by dual-metro NYC/Philly executive compensation and pharma/finance equity.",
    sourceId: "bea-pcpi",
    survey: "BEA 2025",
  },
  {
    id: "affluent-200k",
    category: "wealth",
    label: "$200,000+ Households",
    njValue: "22.0%",
    usValue: "13.7%",
    delta: "+8.3 pts (1.61x)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 62,
    insight: "Over 770,000 NJ households earn $200k+ annually. Combined with ~10% millionaire household density, NJ is one of the tightest high-net-worth clusters in America.",
    sourceId: "kiplinger-millionaires",
    survey: "2024 ACS / PMI",
  },
  {
    id: "home-value",
    category: "wealth",
    label: "Median Owner Home Value",
    njValue: "$492,000",
    usValue: "$359,000",
    delta: "+$133,000 (+37.0%)",
    deltaTone: "neutral",
    njBarPct: 100,
    usBarPct: 73,
    insight: "Homeownership sits at 62.9% (vs. 65.3% US), with deep trapped home equity driving high-ticket home services, remodeling, and HELOC demand.",
    sourceId: "americainnumbers-housing",
    survey: "2024 ACS B25077",
  },
  {
    id: "bachelors-plus",
    category: "talent",
    label: "Bachelor's Degree or Higher (25+)",
    njValue: "45.0%",
    usValue: "35.7%",
    delta: "+9.3 pts",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 79,
    insight: "Nearly half of NJ's adult workforce holds a 4-year degree—and 17.5% hold graduate/professional degrees (vs. ~14.5% US)—fueling R&D, finance, and enterprise SaaS hiring.",
    sourceId: "stlouisfed-bachelors-nj",
    survey: "2024 ACS S1501",
  },
  {
    id: "per-pupil",
    category: "talent",
    label: "Public K–12 Per-Pupil Spending",
    njValue: "$27,234",
    usValue: "$17,619",
    delta: "+$9,615 (#4 US)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 65,
    insight: "Ranked #3 overall school system by WalletHub (2025/2026) and Top 2 by U.S. News, acting as the primary magnet retaining high-earning families despite high property taxes.",
    sourceId: "census-school-spending",
    survey: "U.S. Census / WalletHub",
  },
  {
    id: "pop-density",
    category: "demographics",
    label: "Population Density (Per Sq Mi)",
    njValue: "1,298",
    usValue: "99",
    delta: "13.1x US (#1 State)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 8,
    insight: "9.55M residents packed into 8,722 sq mi (#11 total pop, #1 density). Retail, healthcare, and last-mile delivery achieve unmatched unit economics per route mile.",
    sourceId: "nj-almanac-pop",
    survey: "2025 Census Est.",
  },
  {
    id: "foreign-born",
    category: "demographics",
    label: "Foreign-Born Population Share",
    njValue: "23.9%",
    usValue: "14.3%",
    delta: "+9.6 pts (2.24M)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 60,
    insight: "A hyper-diverse, multilingual consumer and STEM talent base (~11% Asian, ~24% Hispanic, ~13% Black, ~49% White) ideal for testing national consumer products.",
    sourceId: "immigrant-map-nj",
    survey: "2024 ACS",
  },
  {
    id: "poverty-rate",
    category: "demographics",
    label: "Official Poverty Rate",
    njValue: "9.2%",
    usValue: "10.6%",
    delta: "-1.4 pts lower",
    deltaTone: "alpha",
    njBarPct: 87,
    usBarPct: 100,
    insight: "Lower headline poverty than the national baseline, though high regional cost of living makes suburban vs. urban bifurcation sharp.",
    sourceId: "njpp-poverty",
    survey: "2024 ACS 1-Year",
  },
  {
    id: "gdp-per-capita",
    category: "industry",
    label: "Nominal GDP Per Capita",
    njValue: "$93,000+",
    usValue: "$85,810",
    delta: "+8.4% (#12 State)",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 92,
    insight: "$888B nominal state GDP (#11 US). Small businesses represent 99.7% of firms (1.05M) and generated 99.5% of net new NJ jobs in the latest SBA profile.",
    sourceId: "usafacts-nj-gdp",
    survey: "BEA / SBA 2025",
  },
  {
    id: "vc-deal-flow",
    category: "industry",
    label: "Venture Capital Rank (H1 2024)",
    njValue: "$9.8B (103 deals)",
    usValue: "#3 State in US",
    delta: "Behind only CA & NY",
    deltaTone: "alpha",
    njBarPct: 100,
    usBarPct: 70,
    insight: "Outpaced Massachusetts ($6.9B) in H1 2024 PitchBook deal volume, anchored by biotech, AI infrastructure, and fintech spinouts.",
    sourceId: "choosenj-vc",
    survey: "PitchBook / Choose NJ",
  },
  {
    id: "tax-burden",
    category: "friction",
    label: "State & Local Tax Burden",
    njValue: "13.2%",
    usValue: "11.6%",
    delta: "+1.6 pts (#45 Rank)",
    deltaTone: "friction",
    njBarPct: 100,
    usBarPct: 88,
    insight: "$9,178 per capita tax collections (vs. $7,038 US) and a 10.75% top marginal income tax rate create real friction—making NJEDA tax credits critical for scaling.",
    sourceId: "taxfoundation-nj",
    survey: "Tax Foundation",
  },
  {
    id: "property-tax",
    category: "friction",
    label: "Average Residential Property Tax",
    njValue: "$10,570 / yr",
    usValue: "~2.23% Eff. Rate",
    delta: "#1 Highest in US",
    deltaTone: "friction",
    njBarPct: 100,
    usBarPct: 45,
    insight: "Crossed $10k in 2024 ($10,095) and hit $10,570 in 2025 (+4.7% YoY). ~63–64% funds local public schools. Drives retirees south while keeping prime-age families anchored.",
    sourceId: "patch-prop-tax",
    survey: "2025 NJ DCA",
  },
  {
    id: "irs-migration",
    category: "friction",
    label: "Net Domestic AGI Migration",
    njValue: "-$2.56B / yr",
    usValue: "-29,871 Residents",
    delta: "#4 Net Loss State",
    deltaTone: "friction",
    njBarPct: 100,
    usBarPct: 25,
    insight: "IRS SOI data shows >$2B net AGI flowing out to Florida alone, partially offset by strong high-income household inflows from New York City/NYS.",
    sourceId: "irs-soi-migration",
    survey: "IRS SOI 2022–2023",
  },
];

export const COUNTY_PROFILES: CountyProfile[] = [
  {
    name: "Hunterdon",
    medianIncome: 141715,
    medianIncomeDisplay: "$141,715",
    vsUsMultiple: "1.74x US",
    corridor: "Central / Corridor",
    primaryEdge: "#1 Wealthiest NJ County",
    keyHubs: "Flemington, Clinton, Raritan Twp",
    targetPlay: "High-net-worth wealth management, equestrian/estate services, executive B2C",
  },
  {
    name: "Somerset",
    medianIncome: 140374,
    medianIncomeDisplay: "$140,374",
    vsUsMultiple: "1.72x US",
    corridor: "Central / Corridor",
    primaryEdge: "Pharma & Telecom HQ Belt",
    keyHubs: "Basking Ridge, Bridgewater, Bedminster",
    targetPlay: "Enterprise B2B, life sciences consulting, corporate headquarters services",
  },
  {
    name: "Morris",
    medianIncome: 137326,
    medianIncomeDisplay: "$137,326",
    vsUsMultiple: "1.68x US",
    corridor: "NYC Metro",
    primaryEdge: "Corporate & R&D Executive Suburb",
    keyHubs: "Morristown, Parsippany, Florham Park",
    targetPlay: "Private equity, legal/advisory, suburban Class A office & medical",
  },
  {
    name: "Bergen",
    medianIncome: 124884,
    medianIncomeDisplay: "$124,884",
    vsUsMultiple: "1.53x US",
    corridor: "NYC Metro",
    primaryEdge: "Largest Pop + Affluent Retail Spine",
    keyHubs: "Paramus, Fort Lee, Ridgewood, Hackensack",
    targetPlay: "High-volume luxury retail, medical aesthetics, NYC commuter services",
  },
  {
    name: "Monmouth",
    medianIncome: 124845,
    medianIncomeDisplay: "$124,845",
    vsUsMultiple: "1.53x US",
    corridor: "NYC Metro",
    primaryEdge: "Coastal Wealth + NYC Ferry/Rail",
    keyHubs: "Red Bank, Holmdel (Bell Works), Colts Neck",
    targetPlay: "Tech/media satellite offices, hospitality, coastal real estate & wealth",
  },
  {
    name: "Hudson (Jersey City)",
    medianIncome: 91000,
    medianIncomeDisplay: "Wall St. West",
    vsUsMultiple: "Fintech Hub",
    corridor: "NYC Metro",
    primaryEdge: "Sub-ms Manhattan Fiber & Transit",
    keyHubs: "Exchange Place, Newport, Hoboken, Secaucus",
    targetPlay: "Fintech, low-latency colocation (Equinix NY2–NY6), NYC-arbitrage talent",
  },
  {
    name: "Middlesex",
    medianIncome: 108000,
    medianIncomeDisplay: "Logistics + R&D",
    vsUsMultiple: "Turnpike Spine",
    corridor: "Central / Corridor",
    primaryEdge: "Rutgers R&D + Exit 8A Warehousing",
    keyHubs: "New Brunswick, Edison, Cranbury, Woodbridge",
    targetPlay: "3PL fulfillment, cold-chain pharma, university spinouts & manufacturing",
  },
];

export const PLAYBOOK_STRATEGIES: PlaybookStrategy[] = [
  {
    id: "corridor-logistics",
    name: "Port & Turnpike Logistics Arbitrage",
    tagline: "Reach 60M+ consumers (~1/3 of U.S. GDP) within a 250-mile radius.",
    targetCorridors: ["Middlesex (Exit 8A)", "Union / Elizabeth", "Hudson / Newark"],
    keyMetrics: [
      { label: "Port of NY & NJ Volume", value: "8.89M TEUs (2025)" },
      { label: "2025 Industrial Leasing", value: "28.8M sq ft (#3 All-Time)" },
      { label: "Industrial Vacancy (Q4 '25)", value: "8.9% (Class A flight)" },
    ],
    incentives: ["Next NJ Manufacturing ($500M pool, 20+ jobs)", "Emerge Job Tax Credits"],
    executionEdge: "With vacancy normalizing to 8.9% and asking rents softening ~3–4% YoY, operators can lock modern Class A distribution space right beside the #2 US loaded container gateway.",
  },
  {
    id: "wall-street-west",
    name: "Wall Street West & Low-Latency Tech",
    tagline: "Manhattan talent and exchange proximity without Manhattan commercial overhead.",
    targetCorridors: ["Jersey City (Exchange Pl.)", "Hoboken", "Secaucus / Weehawken"],
    keyMetrics: [
      { label: "Daily NJ → NY Commuters", value: "450,000–460,000+" },
      { label: "Colocation Footprint", value: "Equinix NY2–NY6, QTS, CoreSite" },
      { label: "NYC Metro Economy", value: "19.9M MSA / $5.8T Corridor" },
    ],
    incentives: ["NJ BASE Global Landing Pad", "NJ Innovation Evergreen Fund (VC Match)"],
    executionEdge: "Capture cross-Hudson commuters at the source (saving 60+ min commutes) while sitting on sub-millisecond fiber rings connecting Secaucus/Jersey City to Manhattan exchanges.",
  },
  {
    id: "pharma-rd",
    name: "Medicine Chest & Deep-Tech R&D",
    tagline: "Plug into 8 of the top 10 global pharma giants and #3 US VC deal flow.",
    targetCorridors: ["Somerset (Bridgewater)", "Mercer (Princeton)", "Middlesex (New Brunswick)"],
    keyMetrics: [
      { label: "Life Sciences Establishments", value: "5,600+ Facilities" },
      { label: "H1 2024 Venture Capital", value: "$9.8B (#3 State in US)" },
      { label: "Adults w/ Bachelor's+", value: "45.0% (17.5% Grad Deg.)" },
    ],
    incentives: ["NJ Innovation Evergreen Fund", "Strategic Innovation Centers ($190M+)", "Emerge"],
    executionEdge: "Princeton (#1/#2 US News), Rutgers (>$830M R&D), Stevens (#59), and NJIT feed specialized STEM talent directly into 15 Fortune 500 headquarters.",
  },
  {
    id: "affluent-b2c",
    name: "High-Ticket Consumer & Wealth Capture",
    tagline: "Sell into the highest population density (#1) and top millionaire concentration in America.",
    targetCorridors: ["Hunterdon / Somerset", "Morris / Bergen", "Monmouth Coast"],
    keyMetrics: [
      { label: "$200k+ Households", value: "22.0% (vs 13.7% US)" },
      { label: "Median Home Value", value: "$492,000 (+37% vs US)" },
      { label: "Small Business Share", value: "99.7% of Firms (1.05M)" },
    ],
    incentives: ["Aspire Mixed-Use Real Estate Gap Credits", "SBA Export Assistance ($16.2B)"],
    executionEdge: "High property taxes ($10,570 avg) fund #3-ranked public schools—keeping peak-earning 35–54-year-old households anchored with massive discretionary spend per square mile.",
  },
];

export const ETHNIC_DEMOGRAPHICS = [
  { group: "White (Non-Hispanic)", nj: 49.5, us: 56.5 },
  { group: "Hispanic or Latino", nj: 23.5, us: 19.5 },
  { group: "Black (Non-Hispanic)", nj: 12.5, us: 12.0 },
  { group: "Asian (Non-Hispanic)", nj: 11.0, us: 6.0 },
  { group: "Two+ Races / Other", nj: 4.5, us: 5.0 },
];
