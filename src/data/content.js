// ============================================================
//  SEMUA ISI WEB ADA DI FILE INI.
//  Edit teks, tambah proyek, atau ganti kontak cukup dari sini.
//  Gambar disimpan di folder  public/images/
// ============================================================

export const profile = {
  name: "Hi I'm Purwantiningrum",
  role: 'GIS Analyst',
  tagline: 'Spatial Planning . Environmental Analyst . Ecosystem Services',
  headline: ['Mapping the ground truth,', 'planning what comes next.'],
  location: 'Bogor, Indonesia',
  photo: 'images/arum.png',
  heroImage: 'images/hero.jpg',
  contactImage: 'images/contact.jpg',
  phone: '08995525603',
  whatsapp: '628995525603',
  email: 'ningrumarum10@gmail.com',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

// logo: bisa URL (https://...) atau path file di public/, misalnya 'images/tools/qgis.png'.
// Jika logo kosong / gagal dimuat, otomatis dipakai badge singkatan (short).
export const tools = [
  { name: 'QGIS', short: 'Q', color: 'bg-emerald-700', logo: 'https://cdn.simpleicons.org/qgis' },
  { name: 'ArcGIS Pro', short: 'A', color: 'bg-sky-600', logo: 'images/tools/arcgis-pro.png' },
  { name: 'ArcMap 10.8', short: 'AM', color: 'bg-cyan-700', logo: 'images/tools/arcmap.png' },
  { name: 'Python', short: 'Py', color: 'bg-yellow-600', logo: 'https://cdn.simpleicons.org/python' },
  { name: 'R', short: 'R', color: 'bg-blue-700', logo: 'https://cdn.simpleicons.org/r' },
  { name: 'InVEST Workbench', short: 'IV', color: 'bg-green-700', logo: 'images/tools/invest.png' },
  { name: 'KLab Control Center', short: 'K', color: 'bg-slate-900', logo: 'images/tools/klab.png' },
  { name: 'Canva', short: 'Ca', color: 'bg-violet-600', logo: 'images/tools/canva.png' },
]

export const about = {
  paragraphs: [
    "Hi, I'm Purwantiningrum — Geospatial & Regional Planning Analyst based in Bogor, Indonesia. I turn field and spatial data into decisions that support urban resilience, ecosystem services, and sustainable land-use policy.",
    'My path began in soil science and grew into a deeper interest in how land, people, and policy interact. I work across the full spatial workflow, from field surveys and GIS-based modelling to thematic mapping and technical reporting, so complex spatial data becomes insight that policymakers and communities can act on.',
  ],
  workflow: [
    'Field surveys',
    'Spatial data collection',
    'GIS-based modelling',
    'Thematic mapping',
    'Technical reporting',
  ],
}

export const education = [
  {
    school: 'IPB University',
    logo: 'images/logo_ipb.png',
    period: '2023 – 2025',
    degree: "Master's, City/Urban, Community & Regional Planning",
    place: 'Bogor, Indonesia',
  },
  {
    school: 'University of Ostrava',
    logo: 'images/logo_ostrava.png',
    period: 'Feb – May 2023',
    degree: 'Erasmus+ Exchange, Human Geography & Regional Development',
    place: 'Czechia',
  },
  {
    school: 'UPN Veteran Yogyakarta',
    logo: 'images/logo_upn.png',
    period: '2016 – 2020',
    degree: 'Bachelor of Agriculture, Soil Science & Agronomy',
    place: 'Yogyakarta, Indonesia',
  },
]

export const skills = [
  {
    title: 'Regional Planning',
    text: 'Development potential, land-use alignment, regional hierarchy and strategic planning.',
    icon: 'map',
  },
  {
    title: 'Spatial Analysis',
    text: 'Network analysis, spatial regression, clustering and thematic mapping.',
    icon: 'layers',
  },
  {
    title: 'GIS Modelling',
    text: 'InVEST, CA-Markov, Random Forest, MCDM, AHP and TOPSIS in GIS workflows.',
    icon: 'cpu',
  },
  {
    title: 'Climate Resilience',
    text: 'Social and spatial vulnerability, climate hazard exposure and urban resilience.',
    icon: 'cloud',
  },
  {
    title: 'Sustainable Land Use',
    text: 'Land-use change, ecosystem service trade-offs and nature-based solutions.',
    icon: 'leaf',
  },
  {
    title: 'Policy Recommendation',
    text: 'Turning spatial evidence into incentives, instruments and actionable strategies.',
    icon: 'file',
  },
]

export const projectCategories = [
  'All',
  'Spatial Analysis',
  'Regional Planning',
  'Ecosystem Services',
  'Resilience & Policy',
  'AI & Technology',
]

export const projects = [
  {
    id: 'yogyakarta-accessibility',
    category: 'Spatial Analysis',
    title: 'Accessibility Analysis of Hotel Areas to Tourist Attractions in Yogyakarta City Using Network Analysis',
    short:
      'Network analysis of optimal routes connecting hotel zones with key tourism destinations in Yogyakarta City.',
    description:
      'This map visualizes the accessibility of hotel zones to major tourist attractions across Yogyakarta City using Network Analysis. The red lines represent the optimal routes connecting hotels with key tourism destinations, highlighting areas with high connectivity and ease of access for visitors.',
    image: 'images/p-yogyakarta.jpg',
    tags: ['Network Analysis', 'Accessibility', 'Tourism'],
  },
  {
    id: 'ostrava-business-services',
    category: 'Spatial Analysis',
    title: 'Mapping Business Services in Mariánské Hory and Hulváky, Ostrava',
    short:
      'GIS mapping of business service sectors (finance, insurance, legal, real estate) in two Ostrava districts.',
    description:
      'This project analyzes the spatial distribution of various business service sectors in the Mariánské Hory and Hulváky districts of Ostrava using GIS. It maps service categories such as finance, insurance, employment, legal, and real estate, helping to identify patterns and concentrations of economic activity. The output supports urban planning and policy decisions by highlighting local business dynamics within the city.',
    image: 'images/p-ostrava.jpg',
    tags: ['GIS', 'Thematic Mapping', 'Urban Economy'],
  },
  {
    id: 'dengue-gwr',
    category: 'Spatial Analysis',
    title: 'Spatial Factor Analysis of Dengue Fever Incidence Using Geographically Weighted Regression Approach in Pekanbaru City, Riau Province',
    short:
      'GWR analysis of how population, health facilities, housing density and elevation shape local dengue incidence.',
    description:
      'The analysis examines how factors such as population under 15 years old, availability of health facilities, housing density, and elevation influence local dengue incidence rates. The results highlight spatially varying relationships and emphasize the need for location-specific interventions in disease prevention.',
    image: 'images/p-dengue.jpg',
    tags: ['GWR', 'Spatial Regression', 'Public Health'],
    badge: 'Published · 2023',
    publication: 'Jurnal Ilmu Lingkungan (Journal of Environmental Science), Diponegoro University, Volume 22, Issue 1, 2023.',
  },
  {
    id: 'sukabumi-agropastoral',
    category: 'Regional Planning',
    title: 'Assessment of Agropastoral Area Facilities and Infrastructure Using the TOPSIS Approach in Sukabumi',
    short:
      "Spatial function assessment of Sukabumi's beef cattle agropastoral area across 13 districts.",
    description:
      "This study assessed the spatial function of Sukabumi's beef cattle agropastoral area by integrating comparative advantage, land potential, and supporting infrastructure. The analysis identified functional differences across 13 districts and revealed gaps between designated zones, actual production advantages, and PSU availability, providing a basis for more targeted spatial planning and infrastructure provision.",
    image: 'images/p-sukabumi.jpg',
    tags: ['TOPSIS', 'Agropastoral', 'Infrastructure'],
  },
  {
    id: 'kulon-progo',
    category: 'Regional Planning',
    title: 'Strategic Regional Development Planning: Kulon Progo Regency',
    short:
      'Development potential and strategic issues for aerotropolis development around Yogyakarta International Airport.',
    description:
      'Conducted a comprehensive regional planning analysis to identify development potential and strategic issues in Kulon Progo Regency. The project integrated spatial, socioeconomic, land-use, and agricultural suitability analyses using GIS and quantitative methods, including Random Forest, CA-Markov, MCDM, LQ-DS, A’WOT, and AHP. Key outputs included land-use change and 2045 projection, RTRW alignment assessment, agricultural land suitability, regional development hierarchy, and strategic policy recommendations for aerotropolis development around Yogyakarta International Airport (YIA).',
    image: 'images/p-kulonprogo.jpg',
    tags: ['Random Forest', 'CA-Markov', 'AHP', 'A’WOT', 'LQ-DS'],
  },
  {
    id: 'mamminasata-resilience',
    category: 'Resilience & Policy',
    title: 'Urban Resilience Assessment in Metropolitan Mamminasata',
    short:
      'Social and spatial vulnerability of urban communities in the Mamminasata Metropolitan Area, South Sulawesi.',
    description:
      'This project analyzes the social and spatial vulnerability of urban communities in the Mamminasata Metropolitan Area (South Sulawesi) using geospatial data. It identifies key risks related to population growth, limited green open space, and exposure to climate hazards—especially in coastal zones of Makassar, Takalar, and Gowa. The study supports strategies for building urban resilience and sustainable city planning.',
    image: 'images/p-mamminasata.jpg',
    tags: ['Urban Resilience', 'Climate Hazards', 'Vulnerability'],
  },
  {
    id: 'jabodetabek-ecosystem-services',
    category: 'Ecosystem Services',
    title: 'Mapping the spatial pattern of ecosystem services in Jabodetabek Metropolitan Areas: Could peri-urban zones support the urban core?',
    short:
      'Spatial distribution of regulating ecosystem services and how peri-urban areas can support the urban core.',
    description:
      'This study analyzes the spatial distribution of regulating ecosystem services in the Jabodetabek region to explore how peri-urban areas can support the urban core. Using spatial modeling, it identifies ecological disparities and highlights the importance of integrating nature-based solutions into metropolitan planning.',
    image: 'images/p-jabodetabek-es.jpg',
    tags: ['Ecosystem Services', 'Spatial Modelling', 'Nature-based Solutions'],
    badge: 'Published · Q1 Journal',
    publication: 'Published in Regional Sustainability (Q1).',
    link: 'https://doi.org/10.1016/j.regsus.2025.100276',
  },
  {
    id: 'rimba-incentive',
    category: 'Ecosystem Services',
    title: 'Incentives, Disincentives & Ecosystem-Service Compensation in Spatial Planning: RIMBA Corridor',
    short:
      'Integrating incentives, disincentives and ecosystem-service compensation into spatial planning across the RIMBA Corridor.',
    description:
      'This study examines how incentives, disincentives, and ecosystem-service compensation can be integrated into spatial planning across the RIMBA Corridor. The work focuses on identifying key environmental functions, mapping areas with high and low ecological value, and assessing how planning instruments can encourage sustainable land use while reducing ecosystem degradation. The analysis combines spatial data, policy review, and stakeholder insights to propose practical mechanisms that local governments can adopt to strengthen environmental governance in the region.',
    image: 'images/p-rimba-policy.jpg',
    tags: ['Spatial Clustering', 'Ecosystem Services', 'Environmental Governance'],
  },
  {
    id: 'rimba-communication',
    category: 'Resilience & Policy',
    title: 'RIMBA Corridor: Research Communication & Technical Documentation',
    short:
      'Research posters, presentation materials and technical documentation for the RIMBA Corridor assessment.',
    description:
      'Contributed to the preparation of visual communication materials and spatial analysis outputs for the RIMBA Corridor ecosystem services assessment project. Responsibilities included developing research posters, preparing presentation materials, organizing spatial datasets, and assisting in technical documentation of project reports. The role also involved participating in research discussions and translating complex spatial analysis results into clear visual outputs for policy and stakeholder communication.',
    image: 'images/p-rimba-comms.jpg',
    tags: ['Visual Communication', 'Posters', 'Technical Reporting'],
  },
  {
    id: 'jabodetabek-agent-based',
    category: 'Ecosystem Services',
    title: 'Integrating Agent-Based Mobility Modeling and Quantitative Zoning for Assessing Ecosystem Service Trade-Offs in Urban Green Spaces: A Case of Jabodetabek',
    short:
      'InVEST, AutoOD agent-based mobility simulation and RQZM to find high-demand / low-supply green space areas.',
    description:
      'Assessed ecosystem service trade-offs and green space accessibility across the Jabodetabek Metropolitan Area by integrating InVEST ecosystem service modeling, AutoOD agent-based mobility simulation, and Rustiadi’s Quantitative Zoning Method (RQZM). The analysis linked ecological capacity, human mobility, and spatial accessibility to identify high-demand/low-supply areas and support more equitable and resilient urban green infrastructure planning.',
    image: 'images/p-jabodetabek-agent.jpg',
    tags: ['InVEST', 'Agent-Based Model', 'RQZM', 'Green Space'],
  },
  {
    id: 'optimal-ipb',
    category: 'AI & Technology',
    title: 'OPTIMAL-IPB: AI-Based Oil Palm Mapping & Monitoring',
    short:
      'Pre-feasibility study of an AI-based geospatial technology for automated oil palm mapping from satellite imagery.',
    description:
      'Conducted a pre-feasibility study for OPTIMAL-IPB, an AI-based geospatial technology for automated oil palm identification and mapping using satellite imagery. The study assessed technology readiness, market potential, business model, commercialization strategy, stakeholder partnerships, and investment feasibility to support the transition toward commercial implementation.',
    image: 'images/p-optimal.jpg',
    tags: ['AI', 'Satellite Imagery', 'Feasibility Study'],
  },
]
