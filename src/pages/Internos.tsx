import { useState } from 'react';
import { Eye, Search, Filter, UserPlus, ChevronLeft, ChevronRight } from 'lucide-react';
import { internos, Interno } from '../data/mockData';

interface InternosProps {
  searchValue: string;
  onViewExpediente: (interno: Interno) => void;
}

export default function Internos({ searchValue, onViewExpediente }: InternosProps) {
  const [recinto, setRecinto] = useState('Todos los Recintos');
  const [delito, setDelito] = useState('Todos los Delitos');
  const [situacion, setSituacion] = useState('Todas');
  const [localSearch, setLocalSearch] = useState(searchValue);

  const filtered = internos.filter((i) => {
    const matchSearch = !localSearch ||
      i.nombre.toLowerCase().includes(localSearch.toLowerCase()) ||
      i.ci.includes(localSearch) ||
      i.id.toLowerCase().includes(localSearch.toLowerCase());
    const matchRecinto = recinto === 'Todos los Recintos' || i.recintoActual === recinto;
    const matchSituacion = situacion === 'Todas' || i.situacionJuridica === situacion;
    return matchSearch && matchRecinto && matchSituacion;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Listado General de Internos</h1>
          <p className="text-sm text-gray-400 mt-1">Gestión y consulta centralizada de expedientes judiciales de la población penitenciaria.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <UserPlus size={15} />
          Registrar Interno
        </button>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-48">
            <label className="text-xs text-gray-500 mb-1.5 block">Recinto</label>
            <select
              value={recinto}
              onChange={(e) => setRecinto(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
            >
              <option>Todos los Recintos</option>
              <option>Penitenciaría Central El Abra</option>
              <option>San Sebastián Varones</option>
              <option>Centro Femenino San Pablo</option>
              <option>Unidad de Máxima Seguridad</option>
            </select>
          </div>
          <div className="flex-1 min-w-48">
            <label className="text-xs text-gray-500 mb-1.5 block">Delito</label>
            <select
              value={delito}
              onChange={(e) => setDelito(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
            >
              <option>Todos los Delitos</option>
              <option>Robo con agravantes</option>
              <option>Homicidio</option>
              <option>Tráfico de sustancias controladas</option>
              <option>Estafa agravada</option>
            </select>
          </div>
          <div className="flex-1 min-w-40">
            <label className="text-xs text-gray-500 mb-1.5 block">Situación Jurídica</label>
            <select
              value={situacion}
              onChange={(e) => setSituacion(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
            >
              <option value="Todas">Todas</option>
              <option>Condenado</option>
              <option>Preventivo</option>
              <option>Apelacion</option>
            </select>
          </div>
          <div className="flex-1 min-w-56 relative">
            <label className="text-xs text-gray-500 mb-1.5 block">Buscar</label>
            <Search size={14} className="absolute left-3 bottom-2.5 text-gray-500" />
            <input
              type="text"
              placeholder="Nombre, CI o expediente..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors h-9">
            <Filter size={14} />
            Buscar
          </button>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3.5">Interno</th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3.5">C.I.</th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3.5">Recinto Actual</th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3.5">Situación Jurídica</th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3.5">Estado Beneficio</th>
              <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3.5">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filtered.map((interno) => (
              <tr key={interno.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {interno.nombre.split(',')[0].charAt(0)}{interno.nombre.split(' ')[1]?.charAt(0) || ''}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{interno.nombre}</p>
                      <p className="text-xs text-gray-500">{interno.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-sm text-gray-300">{interno.ci}</td>
                <td className="px-4 py-3.5 text-sm text-gray-300">{interno.recintoActual}</td>
                <td className="px-4 py-3.5">
                  <SituacionBadge value={interno.situacionJuridica} />
                </td>
                <td className="px-4 py-3.5">
                  {interno.estadoBeneficio && <BeneficioBadge value={interno.estadoBeneficio} />}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    onClick={() => onViewExpediente(interno)}
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors text-sm"
                  >
                    <Eye size={14} />
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-3.5 border-t border-gray-800 flex items-center justify-between">
          <p className="text-xs text-gray-500">Mostrando 1 a {filtered.length} de {filtered.length} internos</p>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <ChevronLeft size={14} />
            </button>
            {[1, 2, 3].map(n => (
              <button key={n} className={`w-8 h-8 rounded-lg border text-sm font-medium transition-colors ${n === 1 ? 'bg-blue-600 border-blue-600 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'}`}>
                {n}
              </button>
            ))}
            <button className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SituacionBadge({ value }: { value: string }) {
  if (value === 'Condenado') return <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">Condenado</span>;
  if (value === 'Preventivo') return <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/25">Preventivo</span>;
  return <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25">{value}</span>;
}

function BeneficioBadge({ value }: { value: string }) {
  if (value === 'LISTO PARA INDULTO') return <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-600/20 text-blue-400">Listo para Indulto</span>;
  if (value === 'EN REVISION') return <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-600/20 text-amber-400">En Revisión</span>;
  if (value === 'REQUISITOS COMPLETOS') return <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-600/20 text-emerald-400">Req. Completos</span>;
  if (value === 'OBSERVADO') return <span className="text-xs font-semibold px-2 py-0.5 rounded bg-red-600/20 text-red-400">Observado</span>;
  return null;
}
