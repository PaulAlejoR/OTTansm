'use client';

import { Clock, Calendar, TrendingUp } from 'lucide-react';

export default function ComportamientoPage() {
  const hourlyActivity = [
    { hour: '00:00', activity: 15 },
    { hour: '04:00', activity: 8 },
    { hour: '08:00', activity: 35 },
    { hour: '12:00', activity: 65 },
    { hour: '16:00', activity: 80 },
    { hour: '20:00', activity: 95 },
    { hour: '23:00', activity: 45 },
  ];

  const weeklyActivity = [
    { day: 'Lun', sessions: 3200 },
    { day: 'Mar', sessions: 3400 },
    { day: 'Mié', sessions: 3100 },
    { day: 'Jue', sessions: 3600 },
    { day: 'Vie', sessions: 4200 },
    { day: 'Sáb', sessions: 5100 },
    { day: 'Dom', sessions: 4800 },
  ];

  const deviceUsage = [
    { device: 'Desktop', percentage: 45, sessions: 12420 },
    { device: 'Mobile', percentage: 35, sessions: 9660 },
    { device: 'Tablet', percentage: 15, sessions: 4140 },
    { device: 'Smart TV', percentage: 5, sessions: 1380 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Comportamiento de Usuarios</h1>
        <p className="mt-1 text-zinc-400">Hábitos y patrones de uso</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Hourly Activity */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Actividad por Hora</h2>
          <div className="flex items-end justify-between gap-2" style={{ height: '200px' }}>
            {hourlyActivity.map((hour) => {
              return (
                <div key={hour.hour} className="flex flex-1 flex-col items-center gap-2">
                  <div className="relative w-full">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-600"
                      style={{ height: `${hour.activity * 2}px` }}
                    />
                  </div>
                  <p className="text-xs text-zinc-500">{hour.hour}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Actividad Semanal</h2>
          <div className="flex items-end justify-between gap-2" style={{ height: '200px' }}>
            {weeklyActivity.map((day) => {
              const maxSessions = Math.max(...weeklyActivity.map(d => d.sessions));
              const height = (day.sessions / maxSessions) * 100;
              
              return (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="relative w-full">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-purple-600 to-pink-600"
                      style={{ height: `${height * 1.6}px` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-white">{(day.sessions / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-zinc-500">{day.day}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Device Usage */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Uso por Dispositivo</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {deviceUsage.map((device) => (
            <div key={device.device} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <p className="text-sm font-medium text-zinc-400">{device.device}</p>
              <p className="mt-2 text-2xl font-bold text-white">{device.percentage}%</p>
              <p className="mt-1 text-sm text-zinc-500">{device.sessions.toLocaleString()} sesiones</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-700">
                <div
                  className="h-full bg-gradient-to-r from-green-600 to-emerald-600"
                  style={{ width: `${device.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
