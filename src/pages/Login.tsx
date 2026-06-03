import { useState } from 'react';
import { Lock, Mail, Shield, AlertCircle, LogIn } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const iniciarSesion = async () => {
    try {
      setLoading(true);
      setError('');

      if (!email.trim()) {
        setError('Ingresa tu correo electrónico.');
        return;
      }

      if (!password.trim()) {
        setError('Ingresa tu contraseña.');
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError('Correo o contraseña incorrectos.');
        return;
      }
    } catch (err) {
      console.error('Error login:', err);
      setError('No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 text-gray-100">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center mx-auto mb-5">
          <Shield size={26} className="text-white" />
        </div>

        <h1 className="text-2xl font-bold text-white text-center">
          SIGEP
        </h1>

        <p className="text-sm text-gray-400 text-center mt-1">
          Sistema Unificado de Gestión Penitenciaria
        </p>

        {error && (
          <div className="mt-5 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 flex gap-2 text-red-400">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-4 mt-6">
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">
              Correo electrónico
            </label>

            <div className="relative">
              <Mail
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@correo.com"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">
              Contraseña
            </label>

            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') iniciarSesion();
                }}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            onClick={iniciarSesion}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors disabled:opacity-60"
          >
            <LogIn size={16} />
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </div>

        <div className="mt-6 border-t border-gray-800 pt-4">
          <p className="text-xs text-gray-500 text-center">
            Acceso restringido a personal autorizado.
          </p>
        </div>
      </div>
    </div>
  );
}