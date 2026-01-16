/**
 * SearchBar - Barra de búsqueda con sugerencias
 */

'use client';

import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
  suggestions?: string[];
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  suggestions = [],
  placeholder = 'Buscar...',
  autoFocus = false,
  className,
}: SearchBarProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      onChange(newValue);
      setShowSuggestions(newValue.length > 0);
    },
    [onChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && value.trim()) {
        onSearch(value);
        setShowSuggestions(false);
      }
      if (e.key === 'Escape') {
        setShowSuggestions(false);
      }
    },
    [value, onSearch]
  );

  const handleSuggestionClick = useCallback(
    (suggestion: string) => {
      onChange(suggestion);
      onSearch(suggestion);
      setShowSuggestions(false);
    },
    [onChange, onSearch]
  );

  const handleClear = useCallback(() => {
    onChange('');
    setShowSuggestions(false);
  }, [onChange]);

  const handleSearchClick = useCallback(() => {
    if (value.trim()) {
      onSearch(value);
      setShowSuggestions(false);
    }
  }, [value, onSearch]);

  const filteredSuggestions = suggestions
    .filter((s) => s.toLowerCase().includes(value.toLowerCase()))
    .slice(0, 5);

  return (
    <div className={cn('relative', className)}>
      <div className="group relative">
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 blur-xl transition-opacity group-hover:opacity-50 sm:rounded-2xl" />

        {/* Input Container */}
        <div className="relative flex items-center overflow-hidden rounded-xl border-2 border-zinc-800 bg-zinc-900 transition-all duration-300 group-hover:border-purple-500/50 sm:rounded-2xl">
          <Search className="ml-3 h-5 w-5 text-gray-400 sm:ml-5 sm:h-6 sm:w-6" />

          <input
            type="text"
            value={value}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => value && setShowSuggestions(true)}
            placeholder={placeholder}
            className="w-full bg-transparent px-2 py-3 text-base text-white placeholder-gray-500 focus:outline-none sm:px-4 sm:py-4 sm:text-lg"
            autoFocus={autoFocus}
          />

          {value && (
            <button
              onClick={handleClear}
              className="px-2 text-gray-400 transition-colors hover:text-white sm:px-3"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          )}

          <button
            onClick={handleSearchClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-purple-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:px-8 sm:py-4 sm:text-base"
            disabled={!value.trim()}
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl sm:rounded-2xl">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-gray-300 transition-colors hover:bg-zinc-800 hover:text-white sm:gap-3 sm:px-6 sm:text-base"
            >
              <Search className="h-4 w-4 text-gray-500 sm:h-5 sm:w-5" />
              <span className="flex-1">{suggestion}</span>
              <svg
                className="h-4 w-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
