export interface SjSourceRef {
  id: string;
  title: string;
  publisher: string;
  year: string;
  category:
    | "08081 & Local Demographics"
    | "Counties & Property Taxes"
    | "Economic Anchors & CRE"
    | "Transit & Tax Arbitrage";
  url: string;
}

export interface LocalTownProfile {
  name: string;
  county: "Camden" | "Gloucester" | "Burlington";
  driveFrom08081: string;
  medianIncome: number;
  medianIncomeDisplay: string;
  medianHomeValue: number;
  medianHomeDisplay: string;
  priceToIncome: string;
  angle: string;
}

export interface SjCountyRow {
  name: string;
  population: number;
  populationDisplay: string;
  medianIncome: number;
  medianIncomeDisplay: string;
  propertyTaxNote: string;
  role: string;
}

export interface SjAnchor {
  id: string;
  name: string;
  location: string;
  category: "Higher Ed & R&D" | "Healthcare" | "Defense & Aviation" | "Corporate HQ";
  headlineStat: string;
  details: string;
  localEdge: string;
  sourceId: string;
}

export interface SjArbitrageHack {
  id: string;
  title: string;
  subtitle: string;
  headlineMetric: string;
  tone: "alpha" | "corridor" | "friction";
  bullets: string[];
  actionablePlay: string;
  sourceId: string;
}

export const SJ_SOURCES: SjSourceRef[] = [
  {
    id: "cr-08081",
    title: "ZCTA5 08081 (Sicklerville / Erial) Profile — Income, Housing & Demographics",
    publisher: "Census Reporter (U.S. Census Bureau ACS)",
    year: "2024",
    category: "08081 & Local Demographics",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEGisRdAOEOtzRcReaPMdto1jLDt5uL4zDZMzB-mpE4nO8YJlnW1iSFoaaTmyb2yWQs-6cJ_WD4yG-lY1csvWCKE2yEz_AN7Qk41d7cy7Vumtj0Ck8c6hHGSRdlC8sMcKBcQlR1lJ8MjkDNaf0=",
  },
  {
    id: "cr-08081-housing",
    title: "ZCTA5 08081 Owner-Occupied Home Value & Homeownership Rate",
    publisher: "Census Reporter (U.S. Census Bureau ACS)",
    year: "2024",
    category: "08081 & Local Demographics",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHkqkNPfdtGtpabB-tVsboQyIBZK2dNrAe8gC94f2mERwtj_7ITr59xBh-QyfHV9nSQmOPVk_XD_eW1AbyeDmEkafLpxE2PhTxYbWSWfHMisUbsu-rBuoNMgVX_p1WiyjLD93SVAc4AoZGQiw==",
  },
  {
    id: "nj-dca-2025-proptax",
    title: "2025 Average Residential Property Tax Bills by Municipality (MOD IV)",
    publisher: "NJ Dept. of Community Affairs / Division of Taxation",
    year: "2025",
    category: "Counties & Property Taxes",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEZ8RPIQzvgnpK7j5qmJkCXwDPqFE1YRaaGykeeBYE-UE1ADEgHXIeFGWQ0i89ZHqdGGyTpg9HxF9Jj6f6uR8tCtMBaeNJkWnxF-J4DZ4u5hU4nvwgXP8vK2_EBo12oIxaGIDVtsK-Qonsuq5B_RhzMZ5Uj_CBdkWnnDMWl",
  },
  {
    id: "nj-lpt-stats",
    title: "Local Property Tax Statistical Hub (2024 & 2025 Tables)",
    publisher: "NJ Division of Taxation",
    year: "2024–2025",
    category: "Counties & Property Taxes",
    url: "https://www.nj.gov/treasury/taxation/lpt/lpt-stats.shtml",
  },
  {
    id: "census-sj-counties-pop",
    title: "Vintage 2024 County Population Estimates (South Jersey)",
    publisher: "U.S. Census Bureau (via FCC / NJ DOL)",
    year: "2024",
    category: "Counties & Property Taxes",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE-_P-ELSniTN_afLMP3-YED8lsfAO57Z31bnpP72Y1-KPlr1hpmbEpLqoMc6YN-mYuVYCA1ioxbOK-ieVLolTxcDOuFLYEtzwUIxpjz_stAx0kUiDJoVtybalyCFzLStIlEhW3qjmRmiaYizkquiCKzQ==",
  },
  {
    id: "cr-haddonfield",
    title: "Haddonfield Borough Income & Housing Profile",
    publisher: "Census Reporter (ACS)",
    year: "2024",
    category: "08081 & Local Demographics",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE6QQbUFGfKgyRK59br2_7GngSj-5cJlm06h4K3gOGcPA0ESYu9m9cSRcxIE9uFNtssPxuIadPLr6h_XZ3URcmPnHe-BUrz3GySW0EtOD0OxbmPnaJWb0NxQiDmc0sGSRRjYB0Uek-gbrLh2NbwkK5IOpJWf6zD-w==",
  },
  {
    id: "cr-harrison-twp",
    title: "Harrison Township (Mullica Hill) Income & Housing Profile",
    publisher: "Census Reporter (ACS)",
    year: "2024",
    category: "08081 & Local Demographics",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHVKePQ6LqGEXH0a4ftlPiQKUifL-ePx5pHR9_vzWRm2hRzGxU8bjrQb3kZLDrcZ7WIPvWLNqPzLkId25RdLRSzL6IFw09aBPyVLWU416cgpr26kcBY734zl7WnAWw573Dvb4hFeyRrITe8Jva9CVVnKarlPuNORvyFBm2EoN2VF-_Q2dZGcCFNHmDPgzDqckoD",
  },
  {
    id: "rowan-esi-impact",
    title: "Rowan University $2.9B Economic Impact & R2 Research Classification",
    publisher: "Rowan University / Econsult Solutions (ESI)",
    year: "2024–2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFfn_n1K_TUVzHRSn7r2iKMuWaLpbRhiNgkYu85CY4xlvT9EdHUZkuPL_j8zc57s3djLmM2zbrcwSveUXFA7lR2RR10-7Aof8r94lHrdpBwjS4PREJ1YUL_BIcyDp5jGYbU7Rgozd0mc8RKfGs=",
  },
  {
    id: "cooper-project-imagine",
    title: "Cooper University Health Care $3B Project Imagine Expansion",
    publisher: "Cooper University Health Care",
    year: "2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEnUR9JihTDopbqpSONQGGrCWlvbe5LbJMyuoNnlAM2QReFfvPACFhBzVHE7zuDd2-QUlgbTwt_6eXFVrh8eIR9uYohMVqD-0oXnAd3GX_uAteEwhYLv7529BFdkMJ9EsC8BKN-RlO01dQ=",
  },
  {
    id: "virtua-profile",
    title: "Virtua Health System Overview & $500M Camden Tower",
    publisher: "Virtua Health",
    year: "2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGO7eyKfb5VOy1F6PYemCxxKyVh0Twgc75bbIxfEPUiaOZ34eCX623sm27Q-ekrJkETLtvfkbCcEAYYs9TruODkEmFj2x8JSZHT33R9E5LF41C8hKg_uNYdFtlgYvKqwKY1aajw0zLwDcVUYSaIH_Bcn0mLhI3ebTjC1f2lj-LVZjqJWKA8j3J52w==",
  },
  {
    id: "jbmdl-impact",
    title: "Joint Base McGuire-Dix-Lakehurst Economic Impact & Workforce",
    publisher: "JBMDL / NJBIA",
    year: "2024–2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGiXgyIotokXtJZxFCPgx0wNvJPtaGjBdC9nPHbFzDVCmnruiJ-QpLmkMPNFxYO0GwuVv-BKpm0zDjAW3bS5i5ih-xjqdJeYDQYXq7xrjFP95UyrBQNfJPwck12jOyj",
  },
  {
    id: "lockheed-moorestown",
    title: "Lockheed Martin Moorestown Aegis & Defense Hub",
    publisher: "Chamber of Commerce Southern NJ / Lockheed Martin",
    year: "2024–2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEptoAWCETFa7T4eF4R5UsbeiiXtSbtlSCzlrTIoEdN00tXUKlAAO5FpdD2uyDUXykV7lsc6Sbczog0Q1ai5FcIXqkDJvSZ8o1NAqX72HrAuhs18VbiXSTCbRS62KHpxnsXhY877zy291hQay0JVqpRzWXP8hBwo2lTK-_ZJg==",
  },
  {
    id: "cw-sj-industrial",
    title: "Southern New Jersey Industrial MarketBeat (Vacancy, Absorption & Rents)",
    publisher: "Cushman & Wakefield",
    year: "2024–2025",
    category: "Economic Anchors & CRE",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEPwEt3kGYj4q_Oh-RDB_HSNAhnGvQ93TAlet0p0ldhT-1mjZC_lr4UVF4c6FMfNGrp1n0uATmZiQh7XOaLbVp0rJoubw0DKeKCiurefURJ_V66EeaCPw29hv-z6Dlq_rXDEzQUpJhVxSlkxGj_n_bPPlclJLd5adH4mZHNPJY7jcYXELjjICDGUfpodro18ZzDiVjdiqDS6C0FoREwEprRQBfWuHvuGi2c1jK7TWjaRR0Bv_EpiQ0xQWmZoeB7kBOe4t6DPhmvb9LSe0WT1Wkc-PFH_61tSM-dsi6v73lF1VCH0f2pZsCIq6Ingc3D",
  },
  {
    id: "patco-schedules",
    title: "PATCO Speedline Lindenwold–Center City Schedules & 2025 Ridership",
    publisher: "DRPA / PATCO",
    year: "2025",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFbTaR59RB61zqzS3KCNPDEV391Wjf5hAl2eu57C5siXxt_JLzPUO-ALoqA5A0JNUN1ZV4H67WB3gjEL6n65UGdpjmIYmMLyLragCetpauVEleZTFp6ZgsdgX6PJ4RnGoLzHeuAIg==",
  },
  {
    id: "njdot-direct-connection",
    title: "I-295 / I-76 / Route 42 Direct Connection Project (Contract 4)",
    publisher: "New Jersey Dept. of Transportation (NJDOT)",
    year: "2025–2026",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHcAf27DeIYA2Geyv6r7PFc3b_4JbYKwlRLasfX3yNUnBi-QcUKw-o5jm1U9hKvh3rEyGqYPOsAMWPDyxu5BtyEKRfPuPfo7wTlPoojOUf23_Nf4G4nxKDu6R9ccA8g_VlVl_WnuMTGmBRQt2AR3BP_4FsiEad-6AzHsQI=",
  },
  {
    id: "gcl-pe-design",
    title: "Glassboro–Camden Line (GCL) 18-Mile Light Rail Preliminary Engineering",
    publisher: "DRPA / NJ TRANSIT / SJTA",
    year: "2025–2026",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHgKRGgNfFZmfD_rbNUlD8sUL3k06mt_iHAsQGElseo2dkioBHcysgbu5HgnengS8DigBMXz3md8LathZBYB4No3_JC7zc85VykFS14S4ORHPqB_2bvNlfXa4TCK-pnloPuRlu5dQq-",
  },
  {
    id: "phila-wage-tax",
    title: "Philadelphia Non-Resident Wage Tax Rates (2024–2026) & Remote Work Rules",
    publisher: "City of Philadelphia Dept. of Revenue",
    year: "2025–2026",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEv2ha-W4ebEkuPTuPsrD98fRaCGv4rhcGlni2GGZXYMSsnMjSPhTDttP9wocgYRw4Wnv9GuDcaTanDoSzr8Ni-hI2tpHRxxK3iL7jIbvaWGBdoLEFbq2GEL0hzyLqJSwen9H2UhtCNZAcr9Slfzoi7LYFqWnGYrwbQ_Z0I68mEEGqFIBoPm5BGhoyhXfjtBCfOCJPrEABOJPo8P1ww4_B79fTCdtTaY80sH6qCBNw=",
  },
  {
    id: "nj-pa-reciprocity",
    title: "PA–NJ Reciprocal Personal Income Tax Agreement & Credit Rules",
    publisher: "NJ Division of Taxation",
    year: "2025",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHqXa7-BoBcqSiZYo3uY0e88XXt7eSbZtDxpbpu1pynqRUi9nphoKbL4zA8Hp4D0kqe2iXNxJ1LH-JuBXO2naMXKMoCCrDhEmZ3b6hhjBACEHX3oY615HjkXEhLIILm-Z9Z70xfxSaI",
  },
  {
    id: "nj-uez-list",
    title: "NJ Urban Enterprise Zones (3.3125% Half Sales Tax & 37 Municipalities)",
    publisher: "NJ Dept. of Community Affairs / Taxation",
    year: "2025",
    category: "Transit & Tax Arbitrage",
    url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGBKVIX3v4hxxNtPT4r_PgPSal-we_Vf25CskTIk3YcWaKddiX52ettyYLFKkoq1-e0Xli90Gqy8_sgBmKZzjtpQl8nDFTVa90bCqc2rBAxa3XuKWH2c6HWRl5fIsH88KI=",
  },
];

export const ZIP_08081_SIGNALS = [
  {
    label: "08081 Median Income",
    value: "$105,800",
    compare: "NJ: $104,294 | US: $81,604",
    badge: "+29.7% vs US",
    tone: "alpha" as const,
  },
  {
    label: "08081 Median Home Value",
    value: "$286,200",
    compare: "NJ Median: $492,000",
    badge: "-41.8% Cost Basis",
    tone: "alpha" as const,
  },
  {
    label: "08081 Homeownership",
    value: "85.0%",
    compare: "NJ: 62.9% | US: 65.3%",
    badge: "+22.1 pts vs NJ",
    tone: "alpha" as const,
  },
  {
    label: "Local Avg. Property Tax",
    value: "$6,562–$7,920",
    compare: "Winslow / Gloucester Twp ('25)",
    badge: "$2.6k–$4.0k < NJ Avg",
    tone: "corridor" as const,
  },
];

export const ZIP_08081_DEMOGRAPHICS = [
  { group: "White (Non-Hispanic)", pct: 45 },
  { group: "Black / African American", pct: 34 },
  { group: "Hispanic or Latino", pct: 10 },
  { group: "Two or More Races", pct: 5 },
  { group: "Asian", pct: 4 },
  { group: "Other", pct: 1 },
];

export const LOCAL_AFFLUENT_RING: LocalTownProfile[] = [
  {
    name: "Haddonfield",
    county: "Camden",
    driveFrom08081: "~20 min",
    medianIncome: 200400,
    medianIncomeDisplay: "$200,400",
    medianHomeValue: 755300,
    medianHomeDisplay: "$755,300",
    priceToIncome: "3.77x",
    angle: "Ultra-affluent PATCO main-street wealth; premier target for luxury home services, wealth advisory & boutique B2C.",
  },
  {
    name: "Harrison Twp (Mullica Hill)",
    county: "Gloucester",
    driveFrom08081: "~20 min",
    medianIncome: 165927,
    medianIncomeDisplay: "$165,927",
    medianHomeValue: 511300,
    medianHomeDisplay: "$511,300",
    priceToIncome: "3.08x",
    angle: "Fast-growing executive exurb near Rowan & Inspira Medical Center; newer estate housing stock.",
  },
  {
    name: "Moorestown",
    county: "Burlington",
    driveFrom08081: "~25 min",
    medianIncome: 159700,
    medianIncomeDisplay: "$159,700",
    medianHomeValue: 697200,
    medianHomeDisplay: "$697,200",
    priceToIncome: "4.37x",
    angle: "Lockheed Martin engineering wealth + corporate executives; high willingness to pay for premium services.",
  },
  {
    name: "Medford",
    county: "Burlington",
    driveFrom08081: "~22 min",
    medianIncome: 157969,
    medianIncomeDisplay: "$157,969",
    medianHomeValue: 514800,
    medianHomeDisplay: "$514,800",
    priceToIncome: "3.26x",
    angle: "Large-lot wooded properties & lake communities; strong demand for outdoor living, trades & private services.",
  },
  {
    name: "Cherry Hill",
    county: "Camden",
    driveFrom08081: "~20 min",
    medianIncome: 121257,
    medianIncomeDisplay: "$121,257",
    medianHomeValue: 434500,
    medianHomeDisplay: "$434,500",
    priceToIncome: "3.58x",
    angle: "South Jersey's commercial & retail spine (Rt 70 / Rt 38); high-volume medical, legal & B2B density.",
  },
  {
    name: "Washington Twp",
    county: "Gloucester",
    driveFrom08081: "~8–12 min",
    medianIncome: 114249,
    medianIncomeDisplay: "$114,249",
    medianHomeValue: 337600,
    medianHomeDisplay: "$337,600",
    priceToIncome: "2.95x",
    angle: "Direct neighbor across the Rt 42 / Cross Keys border; dense suburban family market + Jefferson Health hub.",
  },
  {
    name: "Voorhees",
    county: "Camden",
    driveFrom08081: "~12 min",
    medianIncome: 105473,
    medianIncomeDisplay: "$105,473",
    medianHomeValue: 429700,
    medianHomeDisplay: "$429,700",
    priceToIncome: "4.07x",
    angle: "Virtua Voorhees Hospital anchor + Ashland PATCO access; high medical-professional concentration.",
  },
  {
    name: "08081 (Sicklerville / Erial)",
    county: "Camden",
    driveFrom08081: "Home Base",
    medianIncome: 105800,
    medianIncomeDisplay: "$105,800",
    medianHomeValue: 286200,
    medianHomeDisplay: "$286,200",
    priceToIncome: "2.71x",
    angle: "Highest income-to-home-price efficiency in the ring (2.71x), 85% homeownership, ACE + Rt 42 + Lindenwold PATCO access.",
  },
];

export const SJ_SEVEN_COUNTIES: SjCountyRow[] = [
  {
    name: "Camden County",
    population: 533988,
    populationDisplay: "533,988",
    medianIncome: 92666,
    medianIncomeDisplay: "$92,666",
    propertyTaxNote: "~$7,766–$8,063 avg (2.83–3.08% eff. rate)",
    role: "Home county (08081); PATCO corridor, Cooper/Virtua healthcare, Camden corporate waterfront.",
  },
  {
    name: "Burlington County",
    population: 475515,
    populationDisplay: "475,515",
    medianIncome: 107484,
    medianIncomeDisplay: "$107,484",
    propertyTaxNote: "$8,179 avg (2025); lowest county-purpose tax in NJ",
    role: "Highest median income in SJ; JBMDL defense base, Lockheed Martin, TD Bank HQ, Turnpike Exit 4–5 logistics.",
  },
  {
    name: "Gloucester County",
    population: 311783,
    populationDisplay: "311,783",
    medianIncome: 105630,
    medianIncomeDisplay: "$105,630",
    propertyTaxNote: "~$7,662–$7,964 avg (2.24–2.81% eff. rate)",
    role: "Fast-growing residential & industrial spine; Rowan University (Glassboro), Logan Twp mega-warehouses.",
  },
  {
    name: "Atlantic County",
    population: 279114,
    populationDisplay: "279,114",
    medianIncome: 76500,
    medianIncomeDisplay: "$75,109–$78,050",
    propertyTaxNote: "Lower inland basis; AC resort commercial base",
    role: "FAA Tech Center & NARTP aviation/aerospace hub (Egg Harbor Twp), hospitality, Stockton Univ., AC Expressway.",
  },
  {
    name: "Cumberland County",
    population: 155678,
    populationDisplay: "155,678",
    medianIncome: 68067,
    medianIncomeDisplay: "$68,067",
    propertyTaxNote: "Lowest housing & land basis in metro fringe",
    role: "Agriculture, food processing, glass/manufacturing; UEZ half-sales-tax zones in Vineland, Millville & Bridgeton.",
  },
  {
    name: "Cape May County",
    population: 93875,
    populationDisplay: "93,875",
    medianIncome: 97249,
    medianIncomeDisplay: "$97,249",
    propertyTaxNote: "Very low effective tax rates due to shore valuations",
    role: "High-net-worth second-home & seasonal tourism economy; massive summer contractor/hospitality spend.",
  },
  {
    name: "Salem County",
    population: 65874,
    populationDisplay: "65,874",
    medianIncome: 81600,
    medianIncomeDisplay: "$79,960–$83,376",
    propertyTaxNote: "Energy/utility ratables cushion local basis",
    role: "Delaware Memorial Bridge gateway to DE/MD/DC; nuclear energy & emerging I-295/Turnpike Exit 1–2 logistics.",
  },
];

export const SJ_ANCHORS: SjAnchor[] = [
  {
    id: "rowan",
    name: "Rowan University",
    location: "Glassboro / Stratford / Camden (~15 min from 08081)",
    category: "Higher Ed & R&D",
    headlineStat: "$2.9B Impact • 22,058 Students • R2 Research",
    details:
      "Designated Carnegie R2 ($81M+ sponsored research) with both an M.D. school (Cooper Medical) and D.O. school (Rowan-Virtua SOM) plus a Veterinary school. Targeting 38,500 students by 2033.",
    localEdge:
      "Direct feeder of engineering, med-tech, and student housing/service demand 15 minutes west of Sicklerville.",
    sourceId: "rowan-esi-impact",
  },
  {
    id: "cooper",
    name: "Cooper University Health Care",
    location: "Camden & Regional Network (~25 min via Rt 42)",
    category: "Healthcare",
    headlineStat: "$3.0B Project Imagine • 8,800+ Employees",
    details:
      "Multi-phase Health Sciences Campus expansion in downtown Camden. Phase 1 broke ground January 2025 (10-story, 345,000 sq ft tower; full vision up to 3 towers / 745 private beds).",
    localEdge:
      "Multi-year institutional capex wave pulling medical contractors, specialty clinicians, and B2B health vendors into Camden County.",
    sourceId: "cooper-project-imagine",
  },
  {
    id: "virtua",
    name: "Virtua Health",
    location: "Marlton / Voorhees / Camden (~12 min from 08081)",
    category: "Healthcare",
    headlineStat: "15,000–16,000 Colleagues • 400+ Care Sites",
    details:
      "South Jersey's largest not-for-profit health system (5 hospitals, ~3,000 clinicians) including a $500M, 200,000 sq ft patient tower at Virtua Our Lady of Lourdes in Camden.",
    localEdge:
      "Virtua Voorhees sits just 12 minutes from 08081, anchoring high-income medical households across Voorhees, Erial, and Berlin.",
    sourceId: "virtua-profile",
  },
  {
    id: "jbmdl",
    name: "Joint Base McGuire-Dix-Lakehurst",
    location: "Burlington / Ocean Counties (~45 min)",
    category: "Defense & Aviation",
    headlineStat: "$3.0B Annual Impact • 62k–65.5k+ Jobs (#2 in NJ)",
    details:
      "The DoD's only tri-service mega-base (~100,000 authorized personnel). Roughly 63% of base contracts are awarded to small businesses.",
    localEdge:
      "Recession-resistant federal contracting & defense-tech ecosystem accessible to South Jersey small businesses.",
    sourceId: "jbmdl-impact",
  },
  {
    id: "lockheed-hq",
    name: "Lockheed Martin + Corporate Corridor",
    location: "Moorestown / Mount Laurel / Camden Waterfront",
    category: "Corporate HQ",
    headlineStat: "Lockheed (5k–6k Staff) • TD Bank • Subaru • Campbell's",
    details:
      "Lockheed Martin's Moorestown Aegis hub, TD Bank's unified U.S. HQ in Mount Laurel, plus Camden's corporate waterfront (Subaru of America, American Water, Campbell's, Holtec) and FAA Tech Center / NARTP in Egg Harbor Twp.",
    localEdge:
      "High-salaried corporate & defense payrolls concentrated within 20–35 minutes of 08081 without North Jersey congestion.",
    sourceId: "lockheed-moorestown",
  },
];

export const SJ_ARBITRAGE_HACKS: SjArbitrageHack[] = [
  {
    id: "industrial-spread",
    title: "20%–35% Industrial & Warehouse Rent Arbitrage",
    subtitle: "I-295 / NJ Turnpike Exits 2–5 (Logan Twp, Woolwich, Bellmawr) vs. North Jersey",
    headlineMetric: "$11–$14 PSF vs. $16–$18+ NNJ",
    tone: "alpha",
    bullets: [
      "Southern NJ captured ~64% of Greater Philadelphia's industrial occupancy gains in 2024 (+127% YoY net absorption).",
      "Vacancy normalized to 10.1%–11.2% after speculative deliveries—giving tenants rare concession & TI leverage.",
      "Direct access to Philly bridges, Port of Philadelphia/Paulsboro, and NJ Turnpike without Exit 8A–14 pricing.",
    ],
    actionablePlay:
      "If you run e-commerce, 3PL, trades, or light manufacturing from 08081, Bellmawr/Deptford/Logan Twp gives you Class A space at a 20–35% discount to North/Central NJ.",
    sourceId: "cw-sj-industrial",
  },
  {
    id: "philly-tax-hack",
    title: "PA–NJ Reciprocity & Philly Wage Tax Arbitrage",
    subtitle: "Keep NJ residency, skip PA state tax, and avoid the 3.43% Philly Wage Tax",
    headlineMetric: "3.425%–3.43% Saved on Remote/NJ Work",
    tone: "alpha",
    bullets: [
      "Under the PA–NJ Reciprocal Agreement, NJ residents working in PA do NOT pay PA state income tax (only NJ).",
      "Philadelphia's Non-Resident Wage Tax (3.43% in FY26 → 3.425% July 2026) applies ONLY to days physically worked in Philly.",
      "Employer-required remote days worked from 08081 (or working for suburban PA / NJ employers) are exempt—and over-withheld tax can be petitioned for refund.",
    ],
    actionablePlay:
      "Negotiate employer-required remote status or target Cherry Hill/Mt Laurel/King of Prussia roles to capture Philly metro compensation while eliminating the ~3.43% city wage drag.",
    sourceId: "phila-wage-tax",
  },
  {
    id: "transit-catalysts",
    title: "08081 Corridor & Transit Catalysts",
    subtitle: "PATCO Lindenwold + $900M+ Direct Connection + $1.8B GCL",
    headlineMetric: "22–27 Min PATCO to Center City",
    tone: "corridor",
    bullets: [
      "Lindenwold PATCO terminus (~10–12 min from 08081) runs 24/7 into Center City Philly in 22–27 minutes (5.86M rides in 2025).",
      "NJDOT's $180M Rt 42/I-295 Missing Moves finished May 2024; the $900M–$943M Direct Connection is in final Contract 4.",
      "The $1.8B, 18-mile Glassboro–Camden Line (GCL) is in Preliminary Engineering—a long-term appreciation catalyst along the Rt 42/Glassboro spine.",
    ],
    actionablePlay:
      "08081 sits at the exact hinge of AC Expressway, Rt 42, and Lindenwold PATCO—giving you 25–30 min Philly access AND 45–50 min Shore access from a $286k median home base.",
    sourceId: "njdot-direct-connection",
  },
  {
    id: "uez-half-tax",
    title: "South Jersey UEZ Half Sales Tax (3.3125%)",
    subtitle: "Legally cut NJ's 6.625% sales tax in half across certified South Jersey zones",
    headlineMetric: "3.3125% vs. 6.625% Statewide",
    tone: "corridor",
    bullets: [
      "Certified in-person retail & B2B equipment purchases inside NJ Urban Enterprise Zones charge 3.3125% sales tax (50% off).",
      "Verified South Jersey UEZ municipalities: Camden, Gloucester City, Mount Holly, Pemberton Twp, Vineland, Millville, Bridgeton, Pleasantville, and the Wildwoods.",
      "Excludes motor vehicles, alcohol, cigarettes, and most services—applies to qualified in-person goods & business supplies.",
    ],
    actionablePlay:
      "For local operators buying materials/equipment or siting a brick-and-mortar storefront, Gloucester City, Camden, and Mount Holly offer immediate 3.3125% point-of-sale pricing advantages.",
    sourceId: "nj-uez-list",
  },
];
