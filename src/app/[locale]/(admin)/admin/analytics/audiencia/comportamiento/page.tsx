'use client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip as RechartsTooltip,
  TooltipProps,
} from 'recharts';
import {
  Users,
  Clock,
  Calendar,
  TrendingUp,
  Radio,
  Film,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Globe,
  Monitor,
  Smartphone,
  Tv,
} from 'lucide-react';

// --- Componentes auxiliares ---
// Tooltip personalizado para mantener el estilo dark/glass
/*const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/95 p-3 shadow-xl backdrop-blur-sm">
        <p className="mb-1 text-sm font-semibold text-zinc-200">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs text-zinc-400">
            {entry.name}: <span className="font-medium text-white">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};*/

interface CustomPayload {
  name: string;
  value?: number | string;
}
const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CustomPayload[];
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/95 p-3 shadow-xl backdrop-blur-sm">
        {' '}
        <p className="mb-1 text-sm font-semibold text-zinc-200">{label}</p>{' '}
        {payload.map((entry, index) => (
          <p key={index} className="text-xs text-zinc-400">
            {' '}
            {entry.name}:{' '}
            <span className="font-medium text-white">
              {' '}
              {typeof entry.value === 'number'
                ? entry.value.toLocaleString()
                : (entry.value ?? '')}{' '}
            </span>{' '}
          </p>
        ))}{' '}
      </div>
    );
  }
  return null;
};

{
  /* Componente para la grafica de usuarios */
}
const TrendIndicator = ({ value }: { value: number }) => {
  if (value > 0.5) {
    return (
      <div className="flex items-center text-xs text-emerald-400">
        <ArrowUpRight className="mr-1 h-3 w-3" /> +{value}% esta semana
      </div>
    );
  }
  if (value < -0.5) {
    return (
      <div className="flex items-center text-xs text-red-400">
        <ArrowDownRight className="mr-1 h-3 w-3" /> {value}% esta semana
      </div>
    );
  }
  return (
    <div className="flex items-center text-xs text-zinc-500">
      <Minus className="mr-1 h-3 w-3" /> Estable
    </div>
  );
};

export default function ComportamientoPage() {
  // Actividad por Hora
  const hourlyActivity = [
    { hour: '00:00', activity: 15 },
    { hour: '04:00', activity: 8 },
    { hour: '08:00', activity: 35 },
    { hour: '12:00', activity: 65 },
    { hour: '16:00', activity: 80 },
    { hour: '20:00', activity: 95 },
    { hour: '23:00', activity: 45 },
  ];

  // Actividad semanal
  const weeklyActivity = [
    { day: 'Lun', sessions: 3200 },
    { day: 'Mar', sessions: 3400 },
    { day: 'Mié', sessions: 3100 },
    { day: 'Jue', sessions: 3600 },
    { day: 'Vie', sessions: 4200 },
    { day: 'Sáb', sessions: 5100 },
    { day: 'Dom', sessions: 4800 },
  ];

  // 3. NUEVO: Contenido por Género y Duración Promedio
  const genreData = [
    { name: 'Acción', views: 4500, avgDuration: 120, color: '#ef4444' }, // red
    { name: 'Drama', views: 3200, avgDuration: 145, color: '#3b82f6' }, // blue
    { name: 'Comedia', views: 2800, avgDuration: 95, color: '#eab308' }, // yellow
    { name: 'Sci-Fi', views: 3900, avgDuration: 130, color: '#8b5cf6' }, // violet
    { name: 'Documental', views: 1500, avgDuration: 60, color: '#10b981' }, // emerald
  ];

  // Espectadores en vivo (timeline)
  const liveViewersData = [
    { time: '18:00', viewers: 1200 },
    { time: '19:00', viewers: 1800 },
    { time: '20:00', viewers: 3500 }, // Pico
    { time: '21:00', viewers: 3100 },
    { time: '22:00', viewers: 2400 },
    { time: '23:00', viewers: 1500 },
  ];

  // Top programas en vivo
  const topLivePrograms = [
    { title: 'Noticias Nocturnas', genre: 'Noticias', viewers: 1200 },
    { title: 'Final de Temporada: X', genre: 'Entretenimiento', viewers: 980 },
    { title: 'Liga de E-Sports', genre: 'Deportes', viewers: 850 },
    { title: 'Cocina en Vivo', genre: 'Lifestyle', viewers: 600 },
  ];

  // Uso por dispositivo
  const deviceUsage = [
    {
      id: 'web',
      label: 'Página',
      icon: Globe,
      percentage: 45,
      sessions: 12420,
      trend: +2.5,
      color: '#3b82f6',
    }, // Azul
    {
      id: 'desktop',
      label: 'Ordenador',
      icon: Monitor,
      percentage: 25,
      sessions: 7100,
      trend: -1.2,
      color: '#a855f7',
    }, // Morado
    {
      id: 'mobile',
      label: 'Móvil',
      icon: Smartphone,
      percentage: 20,
      sessions: 5680,
      trend: +5.8,
      color: '#10b981',
    }, // Verde
    {
      id: 'tv',
      label: 'Smart TV',
      icon: Tv,
      percentage: 10,
      sessions: 2840,
      trend: +0.5,
      color: '#f59e0b',
    }, // Naranja
  ];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white">Comportamiento de Usuarios</h1>
        <p className="mt-1 text-zinc-400">Hábitos y patrones de uso</p>
      </div>

      {/* Actividad por hora */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Hourly Activity */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Clock className="h-5 w-5 text-blue-500" /> Actividad por Hora
          </h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyActivity}>
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={1} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="hour"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
                <Bar
                  dataKey="activity"
                  name="Actividad"
                  fill="url(#blueGradient)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Users className="h-5 w-5 text-purple-500" /> Actividad Semanal
          </h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9333ea" stopOpacity={1} />
                    <stop offset="100%" stopColor="#db2777" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
                <Bar
                  dataKey="sessions"
                  name="Sesiones"
                  fill="url(#purpleGradient)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Consumo por genero */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
          <Film className="h-5 w-5 text-emerald-500" /> Consumo por Género
        </h2>

        {/* Ajuste: Cambié gap-8 a gap-6 y aumenté la altura general */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Gráfico Circular: Distribución de Vistas */}
          {/* Ajuste: Aumentado a h-[300px] para que quepa la leyenda sin salirse */}
          <div className="flex h-[300px] w-full flex-col">
            <p className="mb-2 text-center text-sm font-medium text-zinc-400">
              Cuota de Mercado (Vistas)
            </p>
            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genreData}
                    cx="50%"
                    cy="45%" // Ajuste: Lo subimos un poco para dejar espacio abajo
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="views"
                    nameKey="name"
                  >
                    {genreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  {/* Ajuste: WrapperStyle asegura que la leyenda no se corte */}
                  <Legend
                    verticalAlign="bottom"
                    height={70}
                    iconType="circle"
                    wrapperStyle={{ paddingTop: '10px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Gráfico de Barras: Duración Promedio */}
          {/* Ajuste: Aumentado a h-[300px] para alinear con el vecino */}
          <div className="col-span-2 flex h-[300px] w-full flex-col">
            <p className="mb-2 text-sm font-medium text-zinc-400">
              Retención de Audiencia (Minutos Promedio)
            </p>
            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={genreData}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                  <XAxis type="number" stroke="#71717a" fontSize={12} unit=" min" />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="#e4e4e7"
                    fontSize={12}
                    width={80}
                    tick={{ fill: '#a1a1aa' }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
                  <Bar
                    dataKey="avgDuration"
                    name="Minutos Promedio"
                    fill="#3b82f6"
                    radius={[0, 4, 4, 0]}
                    barSize={24} // Barras un poco más gruesas
                  >
                    {/* Opcional: Colorear las barras igual que el pie chart */}
                    {genreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido en vivo */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Línea de Tiempo: Espectadores en Vivo */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-2">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Radio className="h-5 w-5 animate-pulse text-red-500" /> Actividad En Vivo (Live)
          </h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={liveViewersData}>
                <defs>
                  <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="time"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="viewers"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRed)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lista: Top Programas en Vivo */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Top Programas Ahora</h2>
          <div className="space-y-4">
            {topLivePrograms.map((prog, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b border-zinc-800 pb-3 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-200">{prog.title}</p>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500">
                    {prog.genre}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-400">{prog.viewers}</p>
                  <p className="text-[10px] text-zinc-500">espectadores</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Device Usage */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Distribución por Plataforma</h2>
        <div className="flex flex-col items-center gap-8 lg:flex-row">
          {/* Parte Izquierda: Gráfico */}
          <div className="relative h-[220px] w-[220px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceUsage}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="percentage"
                  stroke="none"
                >
                  {deviceUsage.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      className="transition-opacity hover:opacity-80"
                    />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                  }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number | string) => `${value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Texto central del donut */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">Total</span>
              <span className="text-xs text-zinc-500">Plataformas</span>
            </div>
          </div>

          {/* Parte Derecha: Leyenda y Detalles */}
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {deviceUsage.map((device) => (
              <div
                key={device.id}
                className="flex items-start gap-3 rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-3 transition-colors hover:bg-zinc-800/50"
              >
                <div
                  className="shrink-0 rounded-md p-2"
                  style={{ backgroundColor: `${device.color}20` }}
                >
                  <device.icon className="h-5 w-5" style={{ color: device.color }} />
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-sm font-medium text-zinc-200">{device.label}</p>
                    <p className="text-lg font-bold" style={{ color: device.color }}>
                      {device.percentage}%
                    </p>
                  </div>
                  <p className="mb-2 text-xs text-zinc-500">
                    {device.sessions.toLocaleString()} sesiones
                  </p>
                  {/* Propuesta de mejora: Indicador de tendencia */}
                  <TrendIndicator value={device.trend} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
