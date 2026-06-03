import { useState } from 'react';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Internos from './pages/Internos';
import Expediente from './pages/Expediente';
import BeneficiosLegales from './pages/BeneficiosLegales';
import { Interno } from './data/mockData';

type Page = 'dashboard' | 'internos' | 'expediente' | 'beneficios';

export default function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [searchValue, setSearchValue] = useState('');
  const [selectedInterno, setSelectedInterno] = useState<Interno | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleViewExpediente = (interno: Interno) => {
    setSelectedInterno(interno);
    setPage('expediente');
  };

  const handleNavigate = (p: Page) => {
    setPage(p);
    if (p !== 'expediente') setSelectedInterno(null);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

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
    </Layout>
  );
}
