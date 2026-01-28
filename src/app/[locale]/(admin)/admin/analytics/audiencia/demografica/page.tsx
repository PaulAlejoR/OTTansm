'use client';

import { Users, Globe, Smartphone, MonitorPlay, Activity, MapPin } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';

// --- Datos Mockeados ---

const dataCountries = [
  { name: 'México', value: 4500, code: 'MX' },
  { name: 'Colombia', value: 3200, code: 'CO' },
  { name: 'Argentina', value: 2800, code: 'AR' },
  { name: 'España', value: 2100, code: 'ES' },
  { name: 'USA', value: 1500, code: 'US' },
];

const dataDevices = [
  { name: 'Móvil', value: 55, color: '#8b5cf6' }, // Violeta
  { name: 'Desktop', value: 30, color: '#3b82f6' }, // Azul
  { name: 'Smart TV', value: 15, color: '#ec4899' }, // Rosa
];

const dataActivity = [
  { time: '00:00', usuarios: 1200 },
  { time: '04:00', usuarios: 800 },
  { time: '08:00', usuarios: 2500 },
  { time: '12:00', usuarios: 5000 },
  { time: '16:00', usuarios: 7800 },
  { time: '20:00', usuarios: 12500 },
  { time: '23:59', usuarios: 9000 },
];

const ageGroups = [
  { age: '18-24', male: 35, female: 40, total: 11300 },
  { age: '25-34', male: 45, female: 38, total: 15800 },
  { age: '35-44', male: 30, female: 28, total: 9000 },
  { age: '45-54', male: 18, female: 22, total: 5400 },
  { age: '55+', male: 12, female: 15, total: 3600 },
];

const interests = [
  { name: 'Tecnología', percentage: 45, users: 20340 },
  { name: 'Entretenimiento', percentage: 35, users: 15820 },
  { name: 'Educación', percentage: 25, users: 11300 },
  { name: 'Gaming', percentage: 20, users: 9040 },
  { name: 'Música', percentage: 18, users: 8136 },
];

// --- Componente de Tooltip Personalizado ---
interface CustomPayload {
  name: string;
  value?: number | string;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomPayload[];
  label?: string;
}
const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900 p-3 shadow-xl">
        {' '}
        <p className="mb-1 font-semibold text-zinc-100"> {label || payload[0].name} </p>{' '}
        <p className="text-sm text-indigo-400">
          {' '}
          {typeof payload[0].value === 'number'
            ? payload[0].value.toLocaleString()
            : payload[0].value}{' '}
          usuarios{' '}
        </p>{' '}
      </div>
    );
  }
  return null;
};

export default function DemograficaPage() {
  return (
    <div className="min-h-screen space-y-6 bg-black p-6 text-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Análisis Demográfico</h1>
          <p className="mt-1 flex items-center gap-2 text-zinc-400">
            <Users className="h-4 w-4" />
            Insights de audiencia en tiempo real
          </p>
        </div>
        <div className="hidden gap-3 md:flex">
          <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
            Últimos 30 días
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Age Distribution (Tu componente original mejorado visualmente) */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Users className="h-5 w-5 text-indigo-500" />
              Edad y Género
            </h2>
          </div>
          <div className="space-y-5">
            {ageGroups.map((group) => (
              <div key={group.age}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-300">{group.age} años</span>
                  <span className="text-zinc-500">{group.total.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-3">
                  {/* Male Bar */}
                  <div className="group relative flex flex-1 justify-end">
                    <div className="flex h-2 w-full justify-end overflow-hidden rounded-l-full bg-zinc-800">
                      <div
                        className="h-full bg-indigo-500/80 transition-all group-hover:bg-indigo-400"
                        style={{ width: `${group.male}%` }}
                      />
                    </div>
                    <span className="absolute -top-4 right-0 text-[10px] text-indigo-400 opacity-0 transition-opacity group-hover:opacity-100">
                      H: {group.male}%
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-4 w-px bg-zinc-700"></div>

                  {/* Female Bar */}
                  <div className="group relative flex-1">
                    <div className="h-2 w-full overflow-hidden rounded-r-full bg-zinc-800">
                      <div
                        className="h-full bg-pink-500/80 transition-all group-hover:bg-pink-400"
                        style={{ width: `${group.female}%` }}
                      />
                    </div>
                    <span className="absolute -top-4 left-0 text-[10px] text-pink-400 opacity-0 transition-opacity group-hover:opacity-100">
                      M: {group.female}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <div className="mt-4 flex justify-center gap-6 text-xs text-zinc-500">
              <span className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-indigo-500"></div> Hombres
              </span>
              <span className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-pink-500"></div> Mujeres
              </span>
            </div>
          </div>
        </div>

        {/* 2. Geographic Distribution (NUEVO - Recharts) */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Globe className="h-5 w-5 text-emerald-500" />
            Top Países
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={dataCountries} margin={{ left: 0, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="code"
                  type="category"
                  tick={{ fill: '#a1a1aa' }}
                  width={30}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
                <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} barSize={32}>
                  {/* Gradiente en las barras */}
                  {dataCountries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 2 ? '#10b981' : '#059669'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Interests (Estilo Lista Mejorado) */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Activity className="h-5 w-5 text-purple-500" />
            Intereses Principales
          </h2>
          <div className="space-y-4">
            {interests.map((interest, index) => (
              <div
                key={interest.name}
                className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/80 p-3 transition-all hover:border-zinc-700"
              >
                {/* Background Progress Bar effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ width: `${interest.percentage}%` }}
                />

                <div className="relative flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-sm font-bold text-purple-400">
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-medium text-zinc-200">{interest.name}</span>
                      <span className="font-mono text-xs text-zinc-500">
                        {interest.users.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                        style={{ width: `${interest.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Devices (NUEVO - Recharts Donut) */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <Smartphone className="h-5 w-5 text-orange-500" />
            Dispositivos
          </h2>
          <div className="flex h-[300px] items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataDevices}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {dataDevices.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-white text-xl font-bold"
                >
                  Total
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Custom Legend */}
          <div className="mt-[-20px] flex justify-center gap-4">
            {dataDevices.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs text-zinc-400">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                {d.name} ({d.value}%)
              </div>
            ))}
          </div>
        </div>

        {/* 5. Activity Trends (NUEVO - Full Width - Area Chart) */}
        <div className="col-span-1 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-2">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
            <MonitorPlay className="h-5 w-5 text-blue-500" />
            Actividad de Usuarios (24h)
          </h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataActivity}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 12 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    color: '#fff',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area
                  type="monotone"
                  dataKey="usuarios"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
