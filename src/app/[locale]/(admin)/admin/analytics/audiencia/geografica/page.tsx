'use client';

import { MapPin, Globe } from 'lucide-react';

export default function GeograficaPage() {
  const countries = [
    { country: 'España', users: 12500, percentage: 45, cities: ['Madrid', 'Barcelona', 'Valencia'] },
    { country: 'México', users: 8300, percentage: 30, cities: ['Ciudad de México', 'Guadalajara', 'Monterrey'] },
    { country: 'Argentina', users: 4200, percentage: 15, cities: ['Buenos Aires', 'Córdoba', 'Rosario'] },
    { country: 'Colombia', users: 2800, percentage: 10, cities: ['Bogotá', 'Medellín', 'Cali'] },
  ];

  const topCities = [
    { city: 'Madrid', country: 'España', users: 4200 },
    { city: 'Ciudad de México', country: 'México', users: 3100 },
    { city: 'Barcelona', country: 'España', users: 2800 },
    { city: 'Buenos Aires', country: 'Argentina', users: 2100 },
    { city: 'Bogotá', country: 'Colombia', users: 1800 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Distribución Geográfica</h1>
        <p className="mt-1 text-zinc-400">Países y ciudades principales</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Countries */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Por País</h2>
          <div className="space-y-4">
            {countries.map((country, index) => (
              <div key={country.country} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600/20 font-bold text-green-400">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{country.country}</span>
                      <span className="text-sm font-medium text-green-400">{country.percentage}%</span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-2">{country.users.toLocaleString()} usuarios</p>
                    <div className="flex flex-wrap gap-2">
                      {country.cities.map(city => (
                        <span key={city} className="rounded-full bg-zinc-700 px-2 py-0.5 text-xs text-zinc-300">
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Cities */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Ciudades Principales</h2>
          <div className="space-y-3">
            {topCities.map((city, index) => (
              <div key={city.city} className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/20 font-bold text-blue-400">
                  {index + 1}
                </div>
                <MapPin className="h-5 w-5 text-zinc-500" />
                <div className="flex-1">
                  <p className="font-medium text-white">{city.city}</p>
                  <p className="text-sm text-zinc-400">{city.country}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-white">{city.users.toLocaleString()}</p>
                  <p className="text-xs text-zinc-500">usuarios</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
