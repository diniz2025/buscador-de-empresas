import React from 'react';
import { IconSearch, IconFilter } from './IconComponents';

interface SearchBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
  isLoading: boolean;
  onToggleFilters: () => void;
  areFiltersActive: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch, isLoading, onToggleFilters, areFiltersActive }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="flex items-center w-full bg-slate-800 rounded-full shadow-lg border border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-300">
      <input
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder="Digite o nome da empresa..."
        className="w-full bg-transparent p-4 pl-6 text-lg text-slate-100 placeholder-slate-500 focus:outline-none"
        disabled={isLoading}
      />
      <button
        onClick={onToggleFilters}
        disabled={isLoading}
        className={`relative m-2 p-3 rounded-full transition-colors duration-300 ${areFiltersActive ? 'bg-blue-800/70 text-blue-300 hover:bg-blue-700/70' : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600'}`}
        aria-label="Alternar filtros"
      >
        <IconFilter className="w-6 h-6" />
        {areFiltersActive && (
            <span className="absolute top-0 right-0 block h-3 w-3 rounded-full bg-blue-400 ring-2 ring-slate-800" />
        )}
      </button>
      <button
        onClick={onSearch}
        disabled={isLoading}
        className="m-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold p-3 rounded-full transition-colors duration-300 flex items-center justify-center"
        aria-label="Buscar"
      >
        <IconSearch className="w-6 h-6" />
      </button>
    </div>
  );
};
