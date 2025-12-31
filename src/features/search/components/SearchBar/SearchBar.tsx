'use client';

import React from 'react';
interface SearchBarProps {
  initialValue?: string;
  onSearch: (value: string) => void;
}

export const SearchBar = ({ initialValue = '', onSearch }: SearchBarProps) => {
  const [value, setValue] = React.useState(initialValue);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-gradient-to-b from-[#0f1419]/95 to-[#0f1419]/80 backdrop-blur-md border-b border-gray-700/30 py-3 sm:py-4">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="relative w-full">
          <input
            type="text"
            placeholder="Encuentra películas, series y más"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            className="w-full py-2.5 sm:py-3 px-4 sm:px-5 bg-[#1a1f26] text-white text-xs sm:text-sm rounded-lg border border-gray-600/50 focus:border-blue-500 focus:bg-[#252b35] focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-all duration-200 placeholder-gray-500 shadow-md hover:border-gray-500/70"
            aria-label="Buscar"
          />
        </form>
      </div>
    </div>
  );
};
