export const STORES = {
  AMAZON_UK: { id: 'amazon-uk', name: 'Amazon UK', color: '#FF9900' },
  EBAY_UK: { id: 'ebay-uk', name: 'eBay UK', color: '#0064D2' },
  COTSWOLD_OUTDOOR: { id: 'cotswold-outdoor', name: 'Cotswold Outdoor', color: '#2C5234' },
  GO_OUTDOORS: { id: 'go-outdoors', name: 'Go Outdoors', color: '#E30613' },
  SURVIVAL_AIDS: { id: 'survival-aids', name: 'SurvivalAids', color: '#4A4A4A' },
  PREPPERS_SHOP: { id: 'preppers-shop', name: 'PreppersShop UK', color: '#8B4513' },
};

export const SCENARIOS = [
  {
    slug: 'grid-collapse',
    name: 'Grid Collapse',
    tagline: 'The UK power grid will fall. Be ready before the lights go out.',
    color: 'red',
    icon: '⚡',
  },
  {
    slug: 'supply-chain-collapse',
    name: 'Supply Chain Collapse',
    tagline: 'Supermarkets will empty in 72 hours. Stock what matters now.',
    color: 'amber',
    icon: '📦',
  },
  {
    slug: 'communications-failure',
    name: 'Communications Failure',
    tagline: 'When the internet dies, how will you reach your family?',
    color: 'blue',
    icon: '📡',
  },
];

export const SITE_NAME = 'Survivalite';
export const SITE_DESCRIPTION = 'UK preppers preparing for grid collapse, supply chain failure, and asymmetric threats.';
export const AFFILIATE_TAG = 'survivalite-21';
export const AMAZON_BASE_URL = 'https://amazon.co.uk';
