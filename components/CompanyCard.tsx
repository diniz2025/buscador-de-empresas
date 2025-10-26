import React from 'react';
import { CompanyData } from '../types';
import { IconLink, IconBell, IconBellSolid, IconBuilding } from './IconComponents';

// A lightweight markdown-to-react converter to avoid a full library dependency.
// This supports basic markdown features like bold, lists, and headings.
const SimpleMarkdown: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');

  const elements = lines.map((line, index) => {
    // Headings
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-lg font-semibold mt-4 mb-2">{line.substring(4)}</h3>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-xl font-bold mt-6 mb-3 border-b border-slate-700 pb-2">{line.substring(3)}</h2>;
    }
    if (line.startsWith('# ')) {
      return <h1 key={index} className="text-2xl font-bold mt-6 mb-4">{line.substring(2)}</h1>;
    }

    // List items
    if (line.trim().startsWith('- ')) {
      const formattedLine = line.trim().substring(2).replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>');
      return <li key={index} className="ml-5 list-disc" dangerouslySetInnerHTML={{ __html: formattedLine }} />;
    }

    // Paragraphs with bold
    if (line.trim() === '') {
        return <br key={index} />;
    }
    
    const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>');
    return <p key={index} className="mb-2" dangerouslySetInnerHTML={{ __html: formattedLine }} />;
  });

  return <div className="prose prose-invert max-w-none text-slate-300">{elements}</div>;
};


interface CompanyCardProps {
    data: CompanyData;
    companyName: string;
    isMonitored: boolean;
    onMonitorToggle: (companyName: string) => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ data, companyName, isMonitored, onMonitorToggle }) => {
  const hasSources = data.sources && data.sources.length > 0;

  return (
    <div className="bg-slate-800/70 rounded-xl shadow-2xl border border-slate-700 backdrop-blur-sm animate-fade-in">
      <header className="p-4 md:p-6 border-b border-slate-700 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-100 flex items-center">
            <IconBuilding className="w-8 h-8 mr-4 text-slate-400"/>
            <span className="truncate">{companyName}</span>
        </h2>
        <button
          onClick={() => onMonitorToggle(companyName)}
          className={`p-2 rounded-full transition-all duration-200 ${isMonitored ? 'text-blue-400 bg-blue-900/50 hover:bg-blue-800/60' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
          title={isMonitored ? "Parar de monitorar" : "Monitorar alterações"}
        >
          {isMonitored ? <IconBellSolid className="w-6 h-6" /> : <IconBell className="w-6 h-6" />}
        </button>
      </header>

      <div className="p-6 md:p-8">
        <div className="text-content">
          <SimpleMarkdown content={data.textContent} />
        </div>

        {hasSources && (
          <div className="mt-8 pt-6 border-t border-slate-700">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Fontes de Dados</h3>
            <ul className="space-y-2">
              {data.sources.map((source, index) => {
                const sourceInfo = source.maps || source.web;
                if (!sourceInfo) return null;
                
                return (
                  <li key={index} className="flex items-start">
                    <IconLink className="w-4 h-4 mr-3 mt-1 text-blue-400 flex-shrink-0" />
                    <a
                      href={sourceInfo.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 hover:underline transition-colors duration-200 break-all"
                    >
                      {sourceInfo.title || 'Fonte de dados'}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
