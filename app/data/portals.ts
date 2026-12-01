export type Region = 'Asia' | 'EU';

export type PortalCategory =
  | 'Buy'
  | 'Rent'
  | 'Commercial'
  | 'New Launches'
  | 'Expat-Friendly'
  | 'Rural / Villas';

export interface RealEstatePortal {
  id: string;
  name: string;
  url: string;
  region: Region;
  country: string;
  flag: string;
  description: string;
  categories: PortalCategory[];
  languages: string[];
  englishSupport: boolean;
  highlight?: string;
}

export const PORTALS: RealEstatePortal[] = [
  // ASIA - Japan
  {
    id: 'suumo-jp',
    name: 'SUUMO',
    url: 'https://suumo.jp',
    region: 'Asia',
    country: 'Japan',
    flag: '🇯🇵',
    description:
      'Japan’s #1 real estate portal covering rentals, land, second-hand homes, and brand-new developments nationwide.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['Japanese'],
    englishSupport: false,
    highlight: 'Market Leader',
  },
  {
    id: 'lifull-homes-jp',
    name: 'LIFULL HOME’S',
    url: 'https://www.homes.co.jp',
    region: 'Asia',
    country: 'Japan',
    flag: '🇯🇵',
    description:
      'Major Japanese portal featuring detailed neighborhood comparisons and a dedicated section for Akiya (vacant rural homes).',
    categories: ['Buy', 'Rent', 'Rural / Villas'],
    languages: ['Japanese'],
    englishSupport: false,
  },
  {
    id: 'gaijinpot-jp',
    name: 'GaijinPot Apartments',
    url: 'https://apartments.gaijinpot.com',
    region: 'Asia',
    country: 'Japan',
    flag: '🇯🇵',
    description:
      'English-language platform tailored for expats and foreigners looking for foreigner-friendly rentals in Tokyo and major hubs.',
    categories: ['Rent', 'Expat-Friendly'],
    languages: ['English', 'Japanese'],
    englishSupport: true,
    highlight: 'Expat Favorite',
  },

  // ASIA - Singapore
  {
    id: 'propertyguru-sg',
    name: 'PropertyGuru Singapore',
    url: 'https://www.propertyguru.com.sg',
    region: 'Asia',
    country: 'Singapore',
    flag: '🇸🇬',
    description:
      'Singapore’s dominant property portal for HDB flats, private condos, landed properties, and commercial spaces.',
    categories: ['Buy', 'Rent', 'Commercial', 'New Launches'],
    languages: ['English'],
    englishSupport: true,
    highlight: 'Market Leader',
  },
  {
    id: '99co-sg',
    name: '99.co',
    url: 'https://www.99.co',
    region: 'Asia',
    country: 'Singapore',
    flag: '🇸🇬',
    description:
      'Tech-forward, map-driven property portal with integrated valuation tools and clean filtering for buyers and renters.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['English'],
    englishSupport: true,
  },
  {
    id: 'edgeprop-sg',
    name: 'EdgeProp Singapore',
    url: 'https://www.edgeprop.sg',
    region: 'Asia',
    country: 'Singapore',
    flag: '🇸🇬',
    description:
      'Data-driven portal popular with investors, offering historical transaction trends and analytics alongside listings.',
    categories: ['Buy', 'Commercial', 'New Launches'],
    languages: ['English'],
    englishSupport: true,
    highlight: 'Data & Analytics',
  },

  // ASIA - Thailand
  {
    id: 'ddproperty-th',
    name: 'DDproperty',
    url: 'https://www.ddproperty.com',
    region: 'Asia',
    country: 'Thailand',
    flag: '🇹🇭',
    description:
      'Thailand’s leading mainstream portal (part of PropertyGuru Group) for residential sales, rentals, and agent connections.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['English', 'Thai'],
    englishSupport: true,
    highlight: 'Market Leader',
  },
  {
    id: 'fazwaz-th',
    name: 'FazWaz',
    url: 'https://www.fazwaz.com',
    region: 'Asia',
    country: 'Thailand',
    flag: '🇹🇭',
    description:
      'Tech-enabled brokerage and portal widely used by international buyers for Bangkok condos, Phuket villas, and virtual tours.',
    categories: ['Buy', 'Rent', 'Expat-Friendly', 'Rural / Villas'],
    languages: ['English', 'Thai', 'Chinese'],
    englishSupport: true,
    highlight: 'Expat Favorite',
  },
  {
    id: 'hipflat-th',
    name: 'Hipflat',
    url: 'https://www.hipflat.co.th',
    region: 'Asia',
    country: 'Thailand',
    flag: '🇹🇭',
    description:
      'Data-centric Thai property platform providing historical price trends and statistical breakdowns for condominium buildings.',
    categories: ['Buy', 'Rent'],
    languages: ['English', 'Thai'],
    englishSupport: true,
  },

  // ASIA - Malaysia
  {
    id: 'propertyguru-my',
    name: 'PropertyGuru Malaysia',
    url: 'https://www.propertyguru.com.my',
    region: 'Asia',
    country: 'Malaysia',
    flag: '🇲🇾',
    description:
      'Most-visited property portal in Malaysia with the largest volume of sub-sale, new launch, and rental listings.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['English', 'Malay'],
    englishSupport: true,
    highlight: 'Market Leader',
  },
  {
    id: 'iproperty-my',
    name: 'iProperty Malaysia',
    url: 'https://www.iproperty.com.my',
    region: 'Asia',
    country: 'Malaysia',
    flag: '🇲🇾',
    description:
      'Established Malaysian portal strong in new property launches, developer projects, and residential rentals.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['English', 'Malay'],
    englishSupport: true,
  },

  // EU - Germany
  {
    id: 'immoscout24-de',
    name: 'ImmoScout24',
    url: 'https://www.immobilienscout24.de',
    region: 'EU',
    country: 'Germany',
    flag: '🇩🇪',
    description:
      'The undisputed giant of German real estate, featuring the vast majority of residential and commercial properties.',
    categories: ['Buy', 'Rent', 'Commercial'],
    languages: ['German'],
    englishSupport: false,
    highlight: 'Market Leader',
  },
  {
    id: 'immowelt-de',
    name: 'Immowelt',
    url: 'https://www.immowelt.de',
    region: 'EU',
    country: 'Germany',
    flag: '🇩🇪',
    description:
      'Germany’s second-largest property portal offering strong regional coverage for apartments, houses, and commercial spaces.',
    categories: ['Buy', 'Rent', 'Commercial'],
    languages: ['German'],
    englishSupport: false,
  },
  {
    id: 'wg-gesucht-de',
    name: 'WG-Gesucht',
    url: 'https://www.wg-gesucht.de',
    region: 'EU',
    country: 'Germany',
    flag: '🇩🇪',
    description:
      'Essential German platform for shared apartments (WGs), rooms, and short-to-long-term rentals popular with expats and students.',
    categories: ['Rent', 'Expat-Friendly'],
    languages: ['English', 'German'],
    englishSupport: true,
    highlight: 'Expat Favorite',
  },

  // EU - France
  {
    id: 'seloger-fr',
    name: 'SeLoger',
    url: 'https://www.seloger.com',
    region: 'EU',
    country: 'France',
    flag: '🇫🇷',
    description:
      'France’s most comprehensive real estate platform for traditional residential sales, rentals, and luxury properties.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['French'],
    englishSupport: false,
    highlight: 'Market Leader',
  },
  {
    id: 'bienici-fr',
    name: 'Bien’ici',
    url: 'https://www.bienici.com',
    region: 'EU',
    country: 'France',
    flag: '🇫🇷',
    description:
      'Modern French portal known for its 3D map-based search interface, neighborhood insights, and transit overlays.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['French', 'English'],
    englishSupport: true,
  },
  {
    id: 'leboncoin-fr',
    name: 'Leboncoin Immobilier',
    url: 'https://www.leboncoin.fr/c/ventes_immobilieres',
    region: 'EU',
    country: 'France',
    flag: '🇫🇷',
    description:
      'France’s massive classifieds site where many private sellers and local agents list properties directly.',
    categories: ['Buy', 'Rent'],
    languages: ['French'],
    englishSupport: false,
  },

  // EU - Spain
  {
    id: 'idealista-es',
    name: 'Idealista Spain',
    url: 'https://www.idealista.com',
    region: 'EU',
    country: 'Spain',
    flag: '🇪🇸',
    description:
      'The absolute market leader in Spain with the deepest inventory of resales, rentals, and coastal properties.',
    categories: ['Buy', 'Rent', 'Commercial', 'Expat-Friendly'],
    languages: ['English', 'Spanish', 'German', 'French'],
    englishSupport: true,
    highlight: 'Market Leader',
  },
  {
    id: 'fotocasa-es',
    name: 'Fotocasa',
    url: 'https://www.fotocasa.es',
    region: 'EU',
    country: 'Spain',
    flag: '🇪🇸',
    description:
      'Spain’s primary alternative portal offering a massive database of homes for purchase and long-term rent.',
    categories: ['Buy', 'Rent', 'New Launches'],
    languages: ['Spanish'],
    englishSupport: false,
  },

  // EU - Italy
  {
    id: 'immobiliare-it',
    name: 'Immobiliare.it',
    url: 'https://www.immobiliare.it',
    region: 'EU',
    country: 'Italy',
    flag: '🇮🇹',
    description:
      'Italy’s leading real estate portal trusted for comprehensive residential, commercial, and auction listings.',
    categories: ['Buy', 'Rent', 'Commercial'],
    languages: ['English', 'Italian'],
    englishSupport: true,
    highlight: 'Market Leader',
  },
  {
    id: 'idealista-it',
    name: 'Idealista Italy',
    url: 'https://www.idealista.it',
    region: 'EU',
    country: 'Italy',
    flag: '🇮🇹',
    description:
      'Highly popular Italian portal with a sleek map interface and extensive coverage across cities and rural regions.',
    categories: ['Buy', 'Rent', 'Expat-Friendly'],
    languages: ['English', 'Italian'],
    englishSupport: true,
  },

  // EU - Netherlands
  {
    id: 'funda-nl',
    name: 'Funda',
    url: 'https://www.funda.nl',
    region: 'EU',
    country: 'Netherlands',
    flag: '🇳🇱',
    description:
      'The definitive Dutch real estate portal—almost all properties listed by certified NVM agents appear here.',
    categories: ['Buy', 'Rent', 'Expat-Friendly'],
    languages: ['English', 'Dutch'],
    englishSupport: true,
    highlight: 'Market Leader',
  },

  // EU - Cross-Border
  {
    id: 'kyero-eu',
    name: 'Kyero',
    url: 'https://www.kyero.com',
    region: 'EU',
    country: 'Cross-Border',
    flag: '🇪🇺',
    description:
      'English-language portal geared toward expats and second-home buyers looking across Spain, Portugal, France, and Italy.',
    categories: ['Buy', 'Expat-Friendly', 'Rural / Villas'],
    languages: ['English', 'Spanish', 'French', 'German'],
    englishSupport: true,
    highlight: 'Cross-Border',
  },
  {
    id: 'green-acres-eu',
    name: 'Green-Acres',
    url: 'https://www.green-acres.com',
    region: 'EU',
    country: 'Cross-Border',
    flag: '🇪🇺',
    description:
      'Specialized in rural properties, country homes, and farmhouses across France, Spain, Italy, Portugal, and Greece.',
    categories: ['Buy', 'Rural / Villas', 'Expat-Friendly'],
    languages: ['English', 'French', 'Spanish', 'Italian'],
    englishSupport: true,
  },
];
