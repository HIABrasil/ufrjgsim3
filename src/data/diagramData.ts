export type NodeColor = 'coppe' | 'green' | 'blue' | 'cyan' | 'yellow' | 'purple';
export type NodeSize = 'hero' | 'xl' | 'lg' | 'md' | 'sm' | 'xs';

export interface DiagramNode {
  id: string;
  title: string;
  level: 0 | 1 | 2 | 3;
  color: NodeColor;
  size: NodeSize;
  parentId?: string;
  children?: string[];
  position: { x: number; y: number }; // Percentages for responsive positioning
}

export interface Connection {
  from: string;
  to: string;
  color: string;
}

// Node definitions with carefully positioned layout to prevent overlap
export const nodes: DiagramNode[] = [
  // CENTRAL NODE - Level 0
  {
    id: 'central',
    title: 'Centro de Soluções de Baixo Carbono da COPPE',
    level: 0,
    color: 'coppe',
    size: 'hero',
    position: { x: 50, y: 50 },
    children: ['eor', 'ccus', 'renewable', 'materials', 'credits', 'electrification', 'bess', 'digital', 'planning']
  },

  // MAIN CATEGORIES - Level 1 (arranged in circle around center)
  {
    id: 'eor',
    title: 'EOR',
    level: 1,
    color: 'blue',
    size: 'xl',
    parentId: 'central',
    position: { x: 12, y: 25 },
    children: ['wag', 'simulation']
  },
  {
    id: 'ccus',
    title: 'CCUS',
    level: 1,
    color: 'green',
    size: 'xl',
    parentId: 'central',
    position: { x: 25, y: 12 },
    children: ['ccs', 'ccus-ops', 'ccus-products']
  },
  {
    id: 'renewable',
    title: 'Energias Renováveis',
    level: 1,
    color: 'green',
    size: 'xl',
    parentId: 'central',
    position: { x: 50, y: 8 },
    children: ['hydrogen', 'bioenergy', 'metocean']
  },
  {
    id: 'materials',
    title: 'Materiais Avançados',
    level: 1,
    color: 'blue',
    size: 'xl',
    parentId: 'central',
    position: { x: 75, y: 12 },
    children: ['mof', 'solar-cells', 'graphene', 'nanocells']
  },
  {
    id: 'credits',
    title: 'Créditos de Compensação de Carbono',
    level: 1,
    color: 'blue',
    size: 'xl',
    parentId: 'central',
    position: { x: 88, y: 25 },
    children: ['co2-quant', 'market-analysis', 'nature-preservation', 'reforestation']
  },
  {
    id: 'electrification',
    title: 'Eletrificação',
    level: 1,
    color: 'blue',
    size: 'xl',
    parentId: 'central',
    position: { x: 90, y: 50 },
    children: ['nuclear', 'underwater', 'fpso-new', 'h2-solar', 'decommission']
  },
  {
    id: 'bess',
    title: 'BESS',
    level: 1,
    color: 'yellow',
    size: 'lg',
    parentId: 'central',
    position: { x: 50, y: 88 }
  },
  {
    id: 'digital',
    title: 'Transformação Digital',
    level: 1,
    color: 'purple',
    size: 'xl',
    parentId: 'central',
    position: { x: 15, y: 80 }
  },
  {
    id: 'planning',
    title: 'Planejamento Ambiental e Energético',
    level: 1,
    color: 'coppe',
    size: 'xl',
    parentId: 'central',
    position: { x: 85, y: 80 },
    children: ['carbon-inventory', 'subsea']
  },

  // LEVEL 2 NODES - EOR Children
  {
    id: 'wag',
    title: 'WAG',
    level: 2,
    color: 'cyan',
    size: 'lg',
    parentId: 'eor',
    position: { x: 6, y: 38 },
    children: ['co2-injection', 'h2o-injection']
  },
  {
    id: 'simulation',
    title: 'Simulação e Monitoramento com Sísmica 4D',
    level: 2,
    color: 'coppe',
    size: 'lg',
    parentId: 'eor',
    position: { x: 6, y: 55 }
  },

  // LEVEL 2 - CCUS Children
  {
    id: 'ccs',
    title: 'CCS',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'ccus',
    position: { x: 12, y: 28 },
    children: ['storage-eval', 'geo-reservoirs', 'depleted-wells', 'salt-caves', 'basalt']
  },
  {
    id: 'ccus-ops',
    title: 'Operações de Captura',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'ccus',
    position: { x: 24, y: 28 },
    children: ['dac', 'industrial-capture', 'oil-co2', 'fpso-capture']
  },
  {
    id: 'ccus-products',
    title: 'CCUS Produtos',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'ccus',
    position: { x: 36, y: 24 },
    children: ['low-carbon-products']
  },

  // LEVEL 2 - Energias Renováveis Children
  {
    id: 'hydrogen',
    title: 'Hidrogênio',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'renewable',
    position: { x: 38, y: 22 },
    children: ['natural-systems', 'green-blue', 'storage-transport', 'mobility']
  },
  {
    id: 'bioenergy',
    title: 'Bioenergia',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'renewable',
    position: { x: 50, y: 22 },
    children: ['biofuels', 'biorefinery', 'organic-waste']
  },
  {
    id: 'metocean',
    title: 'Metoceano',
    level: 2,
    color: 'green',
    size: 'lg',
    parentId: 'renewable',
    position: { x: 62, y: 22 },
    children: ['wind', 'solar', 'ocean', 'otec']
  },

  // LEVEL 2 - Materiais Avançados Children
  {
    id: 'mof',
    title: 'MOF',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'materials',
    position: { x: 70, y: 4 }
  },
  {
    id: 'solar-cells',
    title: 'Células Solares',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'materials',
    position: { x: 82, y: 4 }
  },
  {
    id: 'graphene',
    title: 'Grafeno em Baterias',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'materials',
    position: { x: 70, y: 24 }
  },
  {
    id: 'nanocells',
    title: 'Nanocélulas',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'materials',
    position: { x: 82, y: 24 }
  },

  // LEVEL 2 - Créditos Children
  {
    id: 'co2-quant',
    title: 'Quantificação de CO2',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'credits',
    position: { x: 78, y: 35 }
  },
  {
    id: 'market-analysis',
    title: 'Análise de Mercado',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'credits',
    position: { x: 92, y: 35 }
  },
  {
    id: 'nature-preservation',
    title: 'Preservação da Natureza',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'credits',
    position: { x: 95, y: 18 }
  },
  {
    id: 'reforestation',
    title: 'Reflorestamento',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'credits',
    position: { x: 95, y: 32 }
  },

  // LEVEL 2 - Eletrificação Children
  {
    id: 'nuclear',
    title: 'Reatores Nucleares',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'electrification',
    position: { x: 95, y: 42 }
  },
  {
    id: 'underwater',
    title: 'Instalações Subaquáticas',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'electrification',
    position: { x: 95, y: 54 }
  },
  {
    id: 'fpso-new',
    title: 'FPSO Novas Energias',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'electrification',
    position: { x: 95, y: 66 }
  },
  {
    id: 'h2-solar',
    title: 'H2 Solar/Verde',
    level: 2,
    color: 'green',
    size: 'md',
    parentId: 'electrification',
    position: { x: 92, y: 76 }
  },
  {
    id: 'decommission',
    title: 'Descomissionamento',
    level: 2,
    color: 'blue',
    size: 'md',
    parentId: 'electrification',
    position: { x: 82, y: 70 }
  },

  // LEVEL 2 - Planning Children
  {
    id: 'carbon-inventory',
    title: 'Inventário de Carbono',
    level: 2,
    color: 'coppe',
    size: 'md',
    parentId: 'planning',
    position: { x: 78, y: 90 }
  },
  {
    id: 'subsea',
    title: 'Subsea',
    level: 2,
    color: 'coppe',
    size: 'md',
    parentId: 'planning',
    position: { x: 92, y: 90 }
  },

  // LEVEL 3 NODES - WAG Children
  {
    id: 'co2-injection',
    title: 'Injeção de CO2',
    level: 3,
    color: 'cyan',
    size: 'sm',
    parentId: 'wag',
    position: { x: 4, y: 45 }
  },
  {
    id: 'h2o-injection',
    title: 'Injeção de H2O',
    level: 3,
    color: 'cyan',
    size: 'sm',
    parentId: 'wag',
    position: { x: 4, y: 32 }
  },

  // LEVEL 3 - CCS Children
  {
    id: 'storage-eval',
    title: 'Avaliação de Armazenamento',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccs',
    position: { x: 5, y: 18 }
  },
  {
    id: 'geo-reservoirs',
    title: 'Reservatórios Geológicos',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccs',
    position: { x: 12, y: 42 }
  },
  {
    id: 'depleted-wells',
    title: 'Poços Depletados',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccs',
    position: { x: 5, y: 42 }
  },
  {
    id: 'salt-caves',
    title: 'Cavernas de Sal',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccs',
    position: { x: 18, y: 18 }
  },
  {
    id: 'basalt',
    title: 'Basalto',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccs',
    position: { x: 18, y: 42 }
  },

  // LEVEL 3 - CCUS-Ops Children
  {
    id: 'dac',
    title: 'DAC',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccus-ops',
    position: { x: 22, y: 40 }
  },
  {
    id: 'industrial-capture',
    title: 'Captura Industrial',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccus-ops',
    position: { x: 30, y: 40 }
  },
  {
    id: 'oil-co2',
    title: 'CO2 do Petróleo',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccus-ops',
    position: { x: 26, y: 18 }
  },
  {
    id: 'fpso-capture',
    title: 'Captura em FPSO',
    level: 3,
    color: 'green',
    size: 'xs',
    parentId: 'ccus-ops',
    position: { x: 34, y: 18 }
  },

  // LEVEL 3 - CCUS Products Children
  {
    id: 'low-carbon-products',
    title: 'Produtos de Baixo Carbono',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'ccus-products',
    position: { x: 42, y: 18 }
  },

  // LEVEL 3 - Hydrogen Children
  {
    id: 'natural-systems',
    title: 'Sistemas Naturais',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'hydrogen',
    position: { x: 30, y: 32 }
  },
  {
    id: 'green-blue',
    title: 'Verde/Azul',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'hydrogen',
    position: { x: 32, y: 38 }
  },
  {
    id: 'storage-transport',
    title: 'Armazenagem',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'hydrogen',
    position: { x: 42, y: 32 }
  },
  {
    id: 'mobility',
    title: 'Mobilidade',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'hydrogen',
    position: { x: 42, y: 38 }
  },

  // LEVEL 3 - Bioenergy Children
  {
    id: 'biofuels',
    title: 'Biocombustíveis',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'bioenergy',
    position: { x: 48, y: 32 }
  },
  {
    id: 'biorefinery',
    title: 'Biorrefinaria',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'bioenergy',
    position: { x: 48, y: 38 }
  },
  {
    id: 'organic-waste',
    title: 'Resíduos Orgânicos',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'bioenergy',
    position: { x: 55, y: 35 }
  },

  // LEVEL 3 - Metocean Children
  {
    id: 'wind',
    title: 'Eólica',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'metocean',
    position: { x: 58, y: 32 }
  },
  {
    id: 'solar',
    title: 'Solar',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'metocean',
    position: { x: 66, y: 32 }
  },
  {
    id: 'ocean',
    title: 'Oceano',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'metocean',
    position: { x: 58, y: 38 }
  },
  {
    id: 'otec',
    title: 'OTEC',
    level: 3,
    color: 'green',
    size: 'sm',
    parentId: 'metocean',
    position: { x: 66, y: 38 }
  },
];

// Connection definitions
export const connections = {
  level1: [
    { from: 'central', to: 'eor', color: '#F9A825' },
    { from: 'central', to: 'ccus', color: '#F9A825' },
    { from: 'central', to: 'renewable', color: '#F9A825' },
    { from: 'central', to: 'materials', color: '#F9A825' },
    { from: 'central', to: 'credits', color: '#F9A825' },
    { from: 'central', to: 'electrification', color: '#F9A825' },
    { from: 'central', to: 'bess', color: '#F9A825' },
    { from: 'central', to: 'digital', color: '#F9A825' },
    { from: 'central', to: 'planning', color: '#F9A825' }
  ],
  level2: {
    'eor': [
      { from: 'eor', to: 'wag', color: '#0097A7' },
      { from: 'eor', to: 'simulation', color: '#8B1538' }
    ],
    'ccus': [
      { from: 'ccus', to: 'ccs', color: '#2E7D32' },
      { from: 'ccus', to: 'ccus-ops', color: '#2E7D32' },
      { from: 'ccus', to: 'ccus-products', color: '#2E7D32' }
    ],
    'renewable': [
      { from: 'renewable', to: 'hydrogen', color: '#2E7D32' },
      { from: 'renewable', to: 'bioenergy', color: '#2E7D32' },
      { from: 'renewable', to: 'metocean', color: '#2E7D32' }
    ],
    'materials': [
      { from: 'materials', to: 'mof', color: '#1565C0' },
      { from: 'materials', to: 'solar-cells', color: '#1565C0' },
      { from: 'materials', to: 'graphene', color: '#1565C0' },
      { from: 'materials', to: 'nanocells', color: '#1565C0' }
    ],
    'credits': [
      { from: 'credits', to: 'co2-quant', color: '#1565C0' },
      { from: 'credits', to: 'market-analysis', color: '#1565C0' },
      { from: 'credits', to: 'nature-preservation', color: '#1565C0' },
      { from: 'credits', to: 'reforestation', color: '#1565C0' }
    ],
    'electrification': [
      { from: 'electrification', to: 'nuclear', color: '#1565C0' },
      { from: 'electrification', to: 'underwater', color: '#1565C0' },
      { from: 'electrification', to: 'fpso-new', color: '#1565C0' },
      { from: 'electrification', to: 'h2-solar', color: '#2E7D32' },
      { from: 'electrification', to: 'decommission', color: '#1565C0' }
    ],
    'planning': [
      { from: 'planning', to: 'carbon-inventory', color: '#8B1538' },
      { from: 'planning', to: 'subsea', color: '#8B1538' }
    ]
  },
  level3: {
    'wag': [
      { from: 'wag', to: 'co2-injection', color: '#0097A7' },
      { from: 'wag', to: 'h2o-injection', color: '#0097A7' }
    ],
    'ccs': [
      { from: 'ccs', to: 'storage-eval', color: '#2E7D32' },
      { from: 'ccs', to: 'geo-reservoirs', color: '#2E7D32' },
      { from: 'ccs', to: 'depleted-wells', color: '#2E7D32' },
      { from: 'ccs', to: 'salt-caves', color: '#2E7D32' },
      { from: 'ccs', to: 'basalt', color: '#2E7D32' }
    ],
    'ccus-ops': [
      { from: 'ccus-ops', to: 'dac', color: '#2E7D32' },
      { from: 'ccus-ops', to: 'industrial-capture', color: '#2E7D32' },
      { from: 'ccus-ops', to: 'oil-co2', color: '#2E7D32' },
      { from: 'ccus-ops', to: 'fpso-capture', color: '#2E7D32' }
    ],
    'ccus-products': [
      { from: 'ccus-products', to: 'low-carbon-products', color: '#2E7D32' }
    ],
    'hydrogen': [
      { from: 'hydrogen', to: 'natural-systems', color: '#2E7D32' },
      { from: 'hydrogen', to: 'green-blue', color: '#2E7D32' },
      { from: 'hydrogen', to: 'storage-transport', color: '#2E7D32' },
      { from: 'hydrogen', to: 'mobility', color: '#2E7D32' }
    ],
    'bioenergy': [
      { from: 'bioenergy', to: 'biofuels', color: '#2E7D32' },
      { from: 'bioenergy', to: 'biorefinery', color: '#2E7D32' },
      { from: 'bioenergy', to: 'organic-waste', color: '#2E7D32' }
    ],
    'metocean': [
      { from: 'metocean', to: 'wind', color: '#2E7D32' },
      { from: 'metocean', to: 'solar', color: '#2E7D32' },
      { from: 'metocean', to: 'ocean', color: '#2E7D32' },
      { from: 'metocean', to: 'otec', color: '#2E7D32' }
    ]
  }
};

// Helper to get node by ID
export const getNodeById = (id: string): DiagramNode | undefined => {
  return nodes.find(node => node.id === id);
};

// Helper to get children nodes
export const getChildrenNodes = (parentId: string): DiagramNode[] => {
  const parent = getNodeById(parentId);
  if (!parent?.children) return [];
  return parent.children.map(id => getNodeById(id)).filter(Boolean) as DiagramNode[];
};
