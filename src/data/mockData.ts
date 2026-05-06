export type ProcessStatus = 'correcto' | 'ejecucion' | 'error';

export type Process = {
  id: string;
  name: string;
  status: ProcessStatus;
  lastRun: string;
  duration: string;
  owner: string;
  message: string;
};

export type AlertType = 'critico' | 'advertencia' | 'correcto';

export type Alert = {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  time: string;
};

export const summary = {
  activeBots: 8,
  successfulRuns: 24,
  recentErrors: 3,
  runningProcesses: 2
};

export const processes: Process[] = [
  {
    id: 'erp-sync',
    name: 'Sincronizacion ERP',
    status: 'error',
    lastRun: '05/05/2026 20:15',
    duration: '3 min 40 seg',
    owner: 'Equipo automatizacion',
    message: 'Error de conexion con servidor'
  },
  {
    id: 'orders-load',
    name: 'Carga de pedidos',
    status: 'correcto',
    lastRun: '05/05/2026 19:58',
    duration: '1 min 18 seg',
    owner: 'Equipo operaciones',
    message: 'Proceso finalizado sin incidentes'
  },
  {
    id: 'reports',
    name: 'Generacion de reportes',
    status: 'ejecucion',
    lastRun: '05/05/2026 20:20',
    duration: 'En curso',
    owner: 'Equipo BI',
    message: 'Generando reporte diario'
  },
  {
    id: 'backup-bot',
    name: 'Bot de respaldo',
    status: 'correcto',
    lastRun: '05/05/2026 18:30',
    duration: '5 min 02 seg',
    owner: 'Infraestructura',
    message: 'Respaldo completado correctamente'
  }
];

export const alerts: Alert[] = [
  {
    id: 'a1',
    type: 'critico',
    title: 'Error critico: Sincronizacion ERP',
    description: 'No fue posible conectar con el servidor principal.',
    time: '20:15'
  },
  {
    id: 'a2',
    type: 'advertencia',
    title: 'Reporte diario demoro mas de lo esperado',
    description: 'La ejecucion supera el tiempo promedio configurado.',
    time: '20:08'
  },
  {
    id: 'a3',
    type: 'correcto',
    title: 'Carga de pedidos finalizada',
    description: 'Se procesaron los pedidos pendientes sin errores.',
    time: '19:58'
  }
];
