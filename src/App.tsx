import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Internos from './pages/Internos';
import Expediente from './pages/Expediente';
import BeneficiosLegales from './pages/BeneficiosLegales';
import Login from './pages/Login';
import { Interno } from './types/database';
import { supabase } from './lib/supabase';

type Page = 'dashboard' | 'internos' | 'expediente' | 'beneficios';

export default function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [searchValue, setSearchValue] = useState('');
  const [selectedInterno, setSelectedInterno] = useState<Interno | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      setAuthLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleViewExpediente = (interno: Interno) => {
    setSelectedInterno(interno);
    setPage('expediente');
  };

  const handleNavigate = (p: Page) => {
    setPage(p);

    if (p !== 'expediente') {
      setSelectedInterno(null);
    }
  };

<<<<<<< HEAD
  const handleLogout = async () => {
    await supabase.auth.signOut();

    setSelectedInterno(null);
    setSearchValue('');
    setPage('dashboard');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-gray-300">
        Verificando sesión...
      </div>
    );
  }

  if (!session) {
    return <Login />;
=======
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
>>>>>>> 59194ab7670288cabf553e0e4ad2f776e7e8da6e
  }

  return (
    <Layout
      currentPage={page}
      onNavigate={handleNavigate}
      searchValue={searchValue}
      onSearch={setSearchValue}
      onLogout={handleLogout}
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