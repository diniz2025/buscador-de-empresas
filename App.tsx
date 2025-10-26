import React, { useState, useEffect, useCallback } from 'react';
import { CompanyData, GeolocationPosition, MonitoredCompany, SearchFilters } from './types';
import { findCompanyInfo } from './services/geminiService';
import { SearchBar } from './components/SearchBar';
import { CompanyCard } from './components/CompanyCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Footer } from './components/Footer';
import { AlertsPanel } from './components/AlertsPanel';
import { FilterPanel } from './components/FilterPanel';
import { IconBuilding, IconError, IconInfo, IconBell } from './components/IconComponents';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<GeolocationPosition | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  
  const [monitoredCompanies, setMonitoredCompanies] = useState<MonitoredCompany[]>([]);
  const [isAlertsPanelOpen, setIsAlertsPanelOpen] = useState(false);
  
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({ cnae: '', activity: '' });
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [lastSearchDescription, setLastSearchDescription] = useState<string>('');

  useEffect(() => {
    try {
      const storedCompanies = localStorage.getItem('monitoredCompanies');
      if (storedCompanies) {
        setMonitoredCompanies(JSON.parse(storedCompanies));
      }
    } catch (e) {
      console.error("Failed to parse monitored companies from localStorage", e);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError(null);
      },
      (err) => {
        console.error("Geolocation error:", err);
        setLocationError('Não foi possível obter sua localização. A busca funcionará, mas os resultados podem ser menos precisos para empresas locais.');
      }
    );
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('monitoredCompanies', JSON.stringify(monitoredCompanies));
    } catch (e) {
      console.error("Failed to save monitored companies to localStorage", e);
    }
  }, [monitoredCompanies]);

  const buildSearchDescription = (name: string, filters: SearchFilters): string => {
    const parts = [];
    if (name) parts.push(`"${name}"`);
    if (filters.cnae) parts.push(`CNAE: ${filters.cnae}`);
    if (filters.activity) parts.push(`Atuação: ${filters.activity}`);
    return parts.join(' com ');
  };
  
  const triggerSearch = useCallback(async (searchTerm: string, filters: SearchFilters) => {
    if (!searchTerm.trim() && !filters.cnae.trim() && !filters.activity.trim()) {
      setError('Por favor, digite o nome de uma empresa ou use os filtros.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setCompanyData(null);
    setLastSearchDescription(buildSearchDescription(searchTerm, filters));

    try {
      const data = await findCompanyInfo(searchTerm, filters, userLocation);
      setCompanyData(data);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Ocorreu um erro ao buscar as informações. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [userLocation]);

  const handleMonitorToggle = (companyName: string) => {
    setMonitoredCompanies(prev => {
      const isMonitored = prev.some(c => c.name.toLowerCase() === companyName.toLowerCase());
      if (isMonitored) {
        return prev.filter(c => c.name.toLowerCase() !== companyName.toLowerCase());
      } else {
        if (!prev.some(c => c.name.toLowerCase() === companyName.toLowerCase())) {
          return [...prev, { name: companyName }];
        }
      }
      return prev;
    });
  };

  const handleRemoveMonitored = (companyName: string) => {
     setMonitoredCompanies(prev => prev.filter(c => c.name.toLowerCase() !== companyName.toLowerCase()));
  };

  const handleRecheck = (companyName: string) => {
    setQuery(companyName);
    setSearchFilters({ cnae: '', activity: '' });
    setIsAlertsPanelOpen(false);
    triggerSearch(companyName, { cnae: '', activity: '' });
  };
  
  const handleClearFilters = () => {
      setSearchFilters({ cnae: '', activity: '' });
  }

  const areFiltersActive = searchFilters.cnae.trim() !== '' || searchFilters.activity.trim() !== '';

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-10 bg-slate-800/50 rounded-lg">
          <LoadingSpinner />
          <p className="mt-4 text-slate-300 animate-pulse">Buscando por {lastSearchDescription}...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg flex items-center" role="alert">
          <IconError className="w-6 h-6 mr-3" />
          <span className="block sm:inline">{error}</span>
        </div>
      );
    }
    if (companyData) {
      const companyIdentifier = query || searchFilters.cnae || searchFilters.activity;
      const isMonitored = monitoredCompanies.some(c => c.name.toLowerCase() === companyIdentifier.toLowerCase());
      return <CompanyCard 
        data={companyData} 
        companyName={companyIdentifier}
        isMonitored={isMonitored}
        onMonitorToggle={handleMonitorToggle}
      />;
    }
    return (
      <div className="text-center p-10 bg-slate-800/50 rounded-lg">
        <IconBuilding className="w-16 h-16 mx-auto text-slate-500" />
        <h2 className="mt-4 text-xl font-semibold text-slate-300">Pronto para começar?</h2>
        <p className="mt-2 text-slate-400">Digite o nome da empresa ou use os filtros para uma busca avançada.</p>
      </div>
    );
  };
  
  return (
    <>
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans p-4">
         <header className="w-full max-w-4xl mx-auto text-center my-8 md:my-12">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
            Buscador de Empresas PRO
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            Encontre dados públicos de empresas, contatos e diretores com a ajuda da IA.
          </p>
        </header>

        <main className="flex-grow w-full max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-full sticky top-4 z-10 p-2 bg-slate-900/80 backdrop-blur-sm rounded-xl">
             <SearchBar
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onSearch={() => triggerSearch(query, searchFilters)}
                isLoading={isLoading}
                onToggleFilters={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
                areFiltersActive={areFiltersActive}
              />
            {isFilterPanelOpen && (
              <FilterPanel 
                filters={searchFilters}
                onFilterChange={setSearchFilters}
                onClearFilters={handleClearFilters}
              />
            )}
            {locationError && !isFilterPanelOpen && (
               <div className="mt-3 bg-yellow-900/50 border border-yellow-700 text-yellow-200 px-4 py-2 rounded-lg text-sm flex items-center" role="alert">
                <IconInfo className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>{locationError}</span>
              </div>
            )}
          </div>
         
          <div className="w-full mt-8">
            {renderContent()}
          </div>
        </main>
        
        <Footer />
      </div>

      <button
        onClick={() => setIsAlertsPanelOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-500 text-white rounded-full p-4 shadow-lg z-30 transform transition-transform hover:scale-110"
        aria-label="Abrir painel de alertas"
      >
        <IconBell className="w-7 h-7" />
        {monitoredCompanies.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {monitoredCompanies.length}
          </span>
        )}
      </button>

      <AlertsPanel
        isOpen={isAlertsPanelOpen}
        onClose={() => setIsAlertsPanelOpen(false)}
        companies={monitoredCompanies}
        onRecheck={handleRecheck}
        onRemove={handleRemoveMonitored}
      />
    </>
  );
};

export default App;
