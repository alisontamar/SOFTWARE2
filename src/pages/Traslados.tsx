import { useState } from 'react';
import { ArrowLeftRight, MapPin, Clock, Users, Calendar, CheckCircle, AlertCircle, Loader, User } from 'lucide-react';
import { traslados, Traslado, internos } from '../data/mockData';

type FiltroEstado = 'todos' | 'completado' | 'transito' | 'programado' | 'cancelado';

export default function Traslados() {
  const [filtro, setFiltro] = useState<FiltroEstado>('todos');
  const [trasladoSeleccionado, setTrasladoSeleccionado] = useState<Traslado | null>(null);

  const filtered = traslados.filter(t => {
    if (filtro === 'todos') return true;
    if (filtro === 'completado') return t.estado === 'Completado';
    if (filtro === 'transito') return t.estado === 'En Tránsito';
    if (filtro === 'programado') return t.estado === 'Programado';
    if (filtro === 'cancelado') return t.estado === 'Cancelado';
    return true;
  });

  const totales = {
    completado: traslados.filter(t => t.estado === 'Completado').length,
    transito: traslados.filter(t => t.estado === 'En Tránsito').length,
    programado: traslados.filter(t => t.estado === 'Programado').length,
    cancelado: traslados.filter(t => t.estado === 'Cancelado').length,
  };

  const getIconoEstado = (estado: string) => {
    switch (estado) {
      case 'Completado':
        return <CheckCircle size={16} className="text-emerald-400" />;
      case 'En Tránsito':
        return <Loader size={16} className="text-blue-400 animate-spin" />;
      case 'Programado':
        return <Calendar size={16} className="text-amber-400" />;
      case 'Cancelado':
        return <AlertCircle size={16} className="text-red-400" />;
      default:
        return <Clock size={16} />;
    }
  };

  const getEstadoBadge = (estado: string) => {
    const estilos = {
      'Completado': 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      'En Tránsito': 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
      'Programado': 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      'Cancelado': 'bg-red-500/20 text-red-400 border border-red-500/30',
    };
    return estilos[estado as keyof typeof estilos] || estilos['Completado'];
  };

  const tabs: { id: FiltroEstado; label: string; count: number }[] = [
    { id: 'todos', label: 'Todos', count: traslados.length },
    { id: 'completado', label: 'Completados', count: totales.completado },
    { id: 'transito', label: 'En Tránsito', count: totales.transito },
    { id: 'programado', label: 'Programados', count: totales.programado },
    { id: 'cancelado', label: 'Cancelados', count: totales.cancelado },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gestión de Traslados</h1>
          <p className="text-sm text-gray-400 mt-1">Control y seguimiento de movimientos de internos entre establecimientos penitenciarios</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <ArrowLeftRight size={15} />
          Registrar Traslado
        </button>
      </div>

      <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setFiltro(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all flex-1 justify-center ${
              filtro === tab.id ? 'bg-gray-800 text-white shadow' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab.label}
            <span className={`text-xs font-bold ${filtro === tab.id ? 'text-blue-400' : 'text-gray-500'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-400" />
              Completados
            </h3>
            <span className="text-2xl font-bold text-emerald-400">{totales.completado}</span>
          </div>
          <p className="text-xs text-gray-500">Traslados ejecutados exitosamente</p>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Loader size={16} className="text-blue-400 animate-spin" />
              En Tránsito
            </h3>
            <span className="text-2xl font-bold text-blue-400">{totales.transito}</span>
          </div>
          <p className="text-xs text-gray-500">Movimientos en proceso actualmente</p>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Calendar size={16} className="text-amber-400" />
              Programados
            </h3>
            <span className="text-2xl font-bold text-amber-400">{totales.programado}</span>
          </div>
          <p className="text-xs text-gray-500">Traslados agendados próximamente</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden flex flex-col">
          <div className="border-b border-gray-800 px-5 py-3.5">
            <h2 className="text-base font-semibold text-white">Historial de Traslados</h2>
            <p className="text-xs text-gray-500 mt-0.5">{filtered.length} traslado(s) en esta categoría</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <ArrowLeftRight size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No hay traslados registrados</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-800">
                {filtered.map(traslado => (
                  <div
                    key={traslado.id}
                    onClick={() => setTrasladoSeleccionado(traslado)}
                    className={`p-4 cursor-pointer transition-colors border-l-2 ${
                      trasladoSeleccionado?.id === traslado.id
                        ? 'bg-gray-800/70 border-blue-500'
                        : 'hover:bg-gray-800/50 border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="mt-1 flex-shrink-0">{getIconoEstado(traslado.estado)}</div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-white truncate">{traslado.nombreInterno}</p>
                          <p className="text-xs text-gray-500">{traslado.id}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded whitespace-nowrap ${getEstadoBadge(traslado.estado)}`}>
                        {traslado.estado}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 ml-7">
                      <MapPin size={12} />
                      <span className="truncate">{traslado.recintoOrigen} → {traslado.recintoDestino}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {trasladoSeleccionado && (
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 flex flex-col">
            <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-800">
              <div>
                <h3 className="text-lg font-bold text-white">{trasladoSeleccionado.nombreInterno}</h3>
                <p className="text-sm text-gray-400 mt-0.5">{trasladoSeleccionado.id}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded ${getEstadoBadge(trasladoSeleccionado.estado)}`}>
                {trasladoSeleccionado.estado}
              </span>
            </div>

            <div className="space-y-4 flex-1">
              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <ArrowLeftRight size={16} className="text-blue-400" />
                  Ruta del Traslado
                </h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Origen</p>
                    <div className="bg-gray-900/50 rounded p-2.5 border border-gray-600/30">
                      <p className="text-sm font-medium text-white">{trasladoSeleccionado.recintoOrigen}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Pab. {trasladoSeleccionado.pabellonOrigen} / Celda {trasladoSeleccionado.celdaOrigen}</p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="text-blue-400 flex flex-col items-center">
                      <div className="w-1 h-4 bg-blue-400/50 mb-1" />
                      <ArrowLeftRight size={18} className="rotate-90" />
                      <div className="w-1 h-4 bg-blue-400/50 mt-1" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Destino</p>
                    <div className="bg-gray-900/50 rounded p-2.5 border border-gray-600/30">
                      <p className="text-sm font-medium text-white">{trasladoSeleccionado.recintoDestino}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Pab. {trasladoSeleccionado.pabellonDestino} / Celda {trasladoSeleccionado.celdaDestino}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Calendar size={16} className="text-amber-400" />
                  Información de Traslado
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Fecha:</span>
                    <span className="text-xs text-gray-300">{trasladoSeleccionado.fecha}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Hora:</span>
                    <span className="text-xs text-gray-300">{trasladoSeleccionado.hora}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Motivo:</span>
                    <span className="text-xs text-gray-300 text-right">{trasladoSeleccionado.motivo}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Users size={16} className="text-emerald-400" />
                  Custodia Asignada
                </h4>
                <div className="space-y-2">
                  {trasladoSeleccionado.custodiaAsignada.split(',').map((custodio, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <User size={12} className="text-emerald-400 flex-shrink-0" />
                      <span>{custodio.trim()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {trasladoSeleccionado.observaciones && (
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                  <h4 className="text-sm font-semibold text-white mb-2">Observaciones</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{trasladoSeleccionado.observaciones}</p>
                </div>
              )}

              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 mt-auto">
                <p className="text-xs text-gray-500 mb-1">Registrado por</p>
                <p className="text-xs text-gray-300">{trasladoSeleccionado.registradoPor}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
