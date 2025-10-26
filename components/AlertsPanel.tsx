import React from 'react';
import { MonitoredCompany } from '../types';
import { IconBell, IconSearch, IconTrash } from './IconComponents';

interface AlertsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  companies: MonitoredCompany[];
  onRecheck: (companyName: string) => void;
  onRemove: (companyName: string) => void;
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({
  isOpen,
  onClose,
  companies,
  onRecheck,
  onRemove,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex justify-center items-center p-4 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl w-full max-w-md max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-100 flex items-center">
            <IconBell className="w-6 h-6 mr-3 text-blue-400" />
            Empresas Monitoradas
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors rounded-full p-1"
            aria-label="Fechar painel de alertas"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="p-2 overflow-y-auto">
            <div className="px-3 py-4 bg-slate-900/50 rounded-lg text-sm text-slate-400 mb-2">
                <p>Aqui você pode reverificar os dados de uma empresa ou removê-la da sua lista.</p>
                <p className="mt-2 text-xs opacity-80">
                    <strong>Nota:</strong> Este sistema não envia e-mails. A verificação de atualizações é feita manualmente ao clicar em "Reverificar".
                </p>
            </div>
          {companies.length > 0 ? (
            <ul className="divide-y divide-slate-700">
              {companies.map((company) => (
                <li key={company.name} className="flex items-center justify-between p-3">
                  <span className="font-medium text-slate-200 truncate pr-2">{company.name}</span>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <button
                      onClick={() => onRecheck(company.name)}
                      className="p-2 text-slate-300 hover:text-white bg-slate-700 hover:bg-blue-600 rounded-full transition-all"
                      title="Reverificar dados"
                    >
                      <IconSearch className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => onRemove(company.name)}
                      className="p-2 text-slate-300 hover:text-white bg-slate-700 hover:bg-red-600 rounded-full transition-all"
                      title="Remover alerta"
                    >
                      <IconTrash className="w-5 h-5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-12 px-4">
              <p className="text-slate-400">Você ainda não está monitorando nenhuma empresa.</p>
              <p className="text-sm text-slate-500 mt-2">Use o ícone de sino <IconBell className="w-4 h-4 inline-block -mt-1"/> nos resultados da busca para adicionar uma.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
