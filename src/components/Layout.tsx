import { ReactNode } from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  Shield,
  Bell,
  Settings,
  Search,
  ChevronRight,
  Wifi,
  LogOut,
  FileStack,
  ArrowLeftRight,
} from 'lucide-react';

type Page = 'dashboard' | 'internos' | 'expediente' | 'beneficios' | 'documentos' | 'traslados';

interface LayoutProps {
  children: ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  searchValue?: string;
  onSearch?: (v: string) => void;
}

const navItems = [
  { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'internos' as Page, label: 'Internos', icon: Users },
  { id: 'expediente' as Page, label: 'Expediente Único', icon: FileText },
  { id: 'beneficios' as Page, label: 'Beneficios Legales', icon: Shield },
  { id: 'documentos' as Page, label: 'Gestión Documental', icon: FileStack },
  { id: 'traslados' as Page, label: 'Traslados', icon: ArrowLeftRight },
];

export default function Layout({ children, currentPage, onNavigate, searchValue = '', onSearch }: LayoutProps) {
  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <aside className="w-64 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col">
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">SIGEP</p>
              <p className="text-xs text-gray-400 leading-tight">Gestión Penitenciaria</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3 px-2">Principal</p>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                currentPage === id
                  ? 'bg-blue-600/20 text-blue-400 font-medium'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-100'
              }`}
            >
              <Icon size={17} />
              <span>{label}</span>
              {currentPage === id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-900/30 border border-emerald-800/40">
            <Wifi size={13} className="text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Interoperabilidad Activa</span>
          </div>
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">Admin. Central</p>
              <p className="text-xs text-gray-500">El Abra</p>
            </div>
            <button className="text-gray-500 hover:text-gray-300 transition-colors">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center px-6 gap-4 flex-shrink-0">
          <div className="flex-1 relative max-w-md">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar interno o expediente..."
              value={searchValue}
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
