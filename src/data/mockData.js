export const overviewStats = [
  {
    id: 1,
    title: 'Usuários Ativos',
    value: 8547,
    suffix: '',
    color: '#00FFFF',
    trend: '+12.5%',
  },
  {
    id: 2,
    title: 'Tráfego Mensal',
    value: 245,
    suffix: 'TB',
    color: '#8A2BE2',
    trend: '+8.2%',
  },
  {
    id: 3,
    title: 'Eficiência Energética',
    value: 94,
    suffix: '%',
    color: '#FF00CC',
    trend: '+3.1%',
  },
];

export const performanceData = [
  { name: 'Seg', value: 65, capacity: 80 },
  { name: 'Ter', value: 78, capacity: 85 },
  { name: 'Qua', value: 82, capacity: 90 },
  { name: 'Qui', value: 75, capacity: 88 },
  { name: 'Sex', value: 88, capacity: 92 },
  { name: 'Sáb', value: 70, capacity: 75 },
  { name: 'Dom', value: 62, capacity: 70 },
];

export const resourceUsageData = [
  { name: 'CPU', usage: 72, color: '#00FFFF' },
  { name: 'RAM', usage: 68, color: '#8A2BE2' },
  { name: 'GPU', usage: 85, color: '#FF00CC' },
  { name: 'Rede', usage: 54, color: '#FFD700' },
  { name: 'Disco', usage: 45, color: '#C0C0C0' },
];

export const energyDistributionData = [
  { name: 'Processamento', value: 35, color: '#00FFFF' },
  { name: 'Armazenamento', value: 25, color: '#8A2BE2' },
  { name: 'Rede', value: 20, color: '#FF00CC' },
  { name: 'Refrigeração', value: 15, color: '#FFD700' },
  { name: 'Reserva', value: 5, color: '#C0C0C0' },
];

export const initialLogs = [
  { id: 1, time: '13:42', message: 'Servidor A — OK', status: 'success' },
  { id: 2, time: '13:43', message: 'Núcleo Neural — Recalibrando', status: 'warning' },
  { id: 3, time: '13:44', message: 'Rede Externa — Interferência Detectada', status: 'error' },
  { id: 4, time: '13:45', message: 'Sistema de Backup — Ativo', status: 'success' },
  { id: 5, time: '13:46', message: 'Protocolo de Segurança — Atualizado', status: 'success' },
];

export const controlActions = [
  { id: 1, name: 'Ativar Protocolo', color: '#00FFFF', action: 'protocol' },
  { id: 2, name: 'Scan Network', color: '#8A2BE2', action: 'scan' },
  { id: 3, name: 'Reiniciar Núcleo', color: '#FF00CC', action: 'restart' },
  { id: 4, name: 'Liberar Energia', color: '#FFD700', action: 'energy' },
];

// Systems Data
export const systemsData = [
  {
    id: 1,
    name: 'AI Core',
    status: 'online',
    integrity: 98,
    color: '#00FFFF',
    lastUpdate: '2 min ago',
    logs: [
      'Neural network optimization complete',
      'Deep learning model updated',
      'AI response time: 0.3ms',
    ],
  },
  {
    id: 2,
    name: 'Energy Grid',
    status: 'online',
    integrity: 92,
    color: '#FFD700',
    lastUpdate: '5 min ago',
    logs: [
      'Power distribution stable',
      'Battery backup at 100%',
      'Solar panel efficiency: 94%',
    ],
  },
  {
    id: 3,
    name: 'Security Net',
    status: 'degraded',
    integrity: 76,
    color: '#FF00CC',
    lastUpdate: '1 min ago',
    logs: [
      'Firewall active',
      'Warning: Unusual traffic detected',
      'Intrusion prevention enabled',
    ],
  },
  {
    id: 4,
    name: 'Neural Sync',
    status: 'online',
    integrity: 88,
    color: '#8A2BE2',
    lastUpdate: '3 min ago',
    logs: [
      'Brain-computer interface stable',
      'Sync latency: 12ms',
      'Cognitive load: Normal',
    ],
  },
  {
    id: 5,
    name: 'Data Stream',
    status: 'online',
    integrity: 95,
    color: '#00FFFF',
    lastUpdate: '30 sec ago',
    logs: [
      'Bandwidth usage: 78%',
      'Data integrity verified',
      'Streaming protocols active',
    ],
  },
  {
    id: 6,
    name: 'Cooling System',
    status: 'online',
    integrity: 100,
    color: '#4ADE80',
    lastUpdate: '1 min ago',
    logs: [
      'Temperature optimal: 22°C',
      'All fans operational',
      'Liquid cooling flow normal',
    ],
  },
];

// Control Sliders Default Values
export const controlDefaults = {
  energyFlow: 70,
  cpuOverclock: 65,
  coolingSystem: 75,
  shieldModulation: 80,
};

// Log Messages Pool
export const logMessages = {
  info: [
    'Neural sync stable',
    'System diagnostics complete',
    'Data backup successful',
    'Network connection optimal',
    'AI algorithms updated',
    'Security scan passed',
    'Energy levels nominal',
    'Cache cleared successfully',
    'Quantum processor synchronized',
    'Holographic display calibrated',
  ],
  warning: [
    'Data stream overloaded',
    'CPU temperature rising',
    'Memory usage at 85%',
    'Network latency detected',
    'Battery level below 30%',
    'Unusual access pattern detected',
    'Cache fragmentation detected',
    'Cooling system stress',
  ],
  alert: [
    'Security breach attempt blocked',
    'Critical system error detected',
    'Power surge detected',
    'Emergency protocol activated',
    'System overload warning',
    'Unauthorized access denied',
  ],
};

// Power Core Data
export const powerCoreData = {
  temperature: 68,
  energyOutput: 87,
  syncRate: 99.2,
  status: 'STABLE',
};
