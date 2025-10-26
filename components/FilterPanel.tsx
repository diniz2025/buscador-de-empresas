import React from 'react';
import { SearchFilters } from '../types';
import { IconX } from './IconComponents';

interface FilterPanelProps {
  filters: SearchFilters;
  onFilterChange: (newFilters: SearchFilters) => void;
  onClearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange, onClearFilters }) => {

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="w-full bg-slate-800/60 p-4 rounded-b-xl border border-t-0 border-slate-700 animate-fade-in-down">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cnae" className="block text-sm font-medium text-slate-400 mb-1">
            CNAE
          </label>
          <input
            type="text"
            id="cnae"
            name="cnae"
            value={filters.cnae}
            onChange={handleInputChange}
            placeholder="Ex: 47.81-4-00"
            className="w-full bg-slate-700/50 p-2 rounded-md text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
        <div>
          <label htmlFor="activity" className="block text-sm font-medium text-slate-400 mb-1">
            Área de Atuação
          </label>
          <input
            type="text"
            id="activity"
            name="activity"
            value={filters.activity}
            onChange={handleInputChange}
            placeholder="Ex: Tecnologia"
            className="w-full bg-slate-700/50 p-2 rounded-md text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={onClearFilters}
          className="flex items-center text-sm text-slate-400 hover:text-white transition-colors"
        >
            <IconX className="w-4 h-4 mr-1" />
            Limpar Filtros
        </button>
      </div>
    </div>
  );
};
