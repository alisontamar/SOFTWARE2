import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Internos from './pages/Internos';
import Expediente from './pages/Expediente';
import BeneficiosLegales from './pages/BeneficiosLegales';
import Documentos from './pages/Documentos';
import Traslados from './pages/Traslados';
import { Interno } from './data/mockData';

type Page = 'dashboard' | 'internos' | 'expediente' | 'beneficios' | 'documentos' | 'traslados';

export default function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [searchValue, setSearchValue] = useState('');
  const [selectedInterno, setSelectedInterno] = useState<Interno | null>(null);

  const handleViewExpediente = (interno: Interno) => {
    setSelectedInterno(interno);
    setPage('expediente');
  };

  const handleNavigate = (p: Page) => {
    setPage(p);
    if (p !== 'expediente') setSelectedInterno(null);
  };

  return (
    <Layout
      currentPage={page}
      onNavigate={handleNavigate}
      searchValue={searchValue}
      onSearch={setSearchValue}
    >
      {page === 'dashboard' && (
        <Dashboard onNavigate={(p) => handleNavigate(p as Page)} />
      )}
      {page === 'internos' && (
        <Internos
          searchValue={searchValue}
          onViewExpediente={handleViewExpediente}
        />
      )}
      {page === 'expediente' && (
        <Expediente
          selected={selectedInterno}
          onBack={() => handleNavigate('internos')}
        />
      )}
      {page === 'beneficios' && (
        <BeneficiosLegales onViewExpediente={handleViewExpediente} />
      )}
      {page === 'documentos' && (
        <Documentos />
      )}
      {page === 'traslados' && (
        <Traslados />
      )}
    </Layout>
  );
}
