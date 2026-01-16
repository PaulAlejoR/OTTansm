/**
 * UpcomingReleaseCard - Tarjeta de próximo estreno
 */

'use client';

import { Clock } from 'lucide-react';

export interface UpcomingReleaseCardProps {
  id: string | number;
  title: string;
  date: string;
  category?: string;
  thumbnailUrl?: string;
  onReminder?: (id: string | number) => void;
}

export function UpcomingReleaseCard({
  id,
  title,
  date,
  category,
  onReminder,
}: UpcomingReleaseCardProps) {
  // Separar día y mes del string de fecha (ej: "15 Enero")
  const dateParts = date.split(' ');
  const day = dateParts[0] || '';
  const month = dateParts[1] || '';

  const handleReminder = () => {
    if (onReminder) {
      onReminder(id);
    }
  };

  return (
    <div className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/50 sm:rounded-2xl sm:p-6">
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Date Badge */}
        <div className="min-w-[60px] rounded-xl border-2 border-blue-600 bg-blue-600/20 p-3 text-center sm:min-w-[80px] sm:p-4">
          <div className="text-xl font-bold text-blue-400 sm:text-2xl">{day}</div>
          <div className="text-xs text-zinc-400 sm:text-sm">{month}</div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="mb-1 text-base font-bold transition-colors group-hover:text-blue-400 sm:mb-2 sm:text-lg">
            {title}
          </h3>
          {category && <p className="text-xs text-zinc-400 sm:text-sm">{category}</p>}
          <button
            onClick={handleReminder}
            className="mt-3 flex items-center gap-1 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300 sm:mt-4 sm:text-sm"
          >
            Recordarme
            <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpcomingReleaseCard;
