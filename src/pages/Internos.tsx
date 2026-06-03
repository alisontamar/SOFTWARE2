import { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Search,
  Filter,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Pencil,
  Trash2,
} from 'lucide-react';
import { Interno } from '../types/database';
import {
  createInterno,
  deleteInterno,
  getInternos,
  InternoFormData,
  updateInterno,
} from '../services/internosService';
import InternoFormModal from '../components/InternoFormModal';

interface InternosProps {
  searchValue: string;
  onViewExpediente: (interno: Interno) => void;
}

export default function Internos({
  searchValue,
  onViewExpediente,
}: InternosProps) {
  const [internos, setInternos] = useState<Interno[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [recinto, setRecinto] = useState('Todos los Recintos');
  const [delito, setDelito] = useState('Todos los Delitos');
  const [situacion, setSituacion] = useState('Todas');
  const [localSearch, setLocalSearch] = useState(searchValue);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedInterno, setSelectedInterno] = useState<Interno | null>(null);

  useEffect(() => {
    cargarInternos();
  }, []);

  useEffect(() => {
    setLocalSearch(searchValue);
  }, [searchValue]);

  const cargarInternos = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getInternos();
      setInternos(data);
    } catch (err) {
      console.error('Error cargando internos:', err);
      setError(err instanceof Error ? err.message : 'Error al cargar internos.');
    } finally {
      setLoading(false);
    }
  };

  const abrirCrear = () => {
    setSelectedInterno(null);
    setModalMode('create');
    setModalOpen(true);
  };

  const abrirEditar = (interno: Interno) => {
    setSelectedInterno(interno);
    setModalMode('edit');
    setModalOpen(true);
  };

  const guardarInterno = async (form: InternoFormData) => {
    if (modalMode === 'create') {
      await createInterno(form);
    } else if (selectedInterno) {
      await updateInterno(selectedInterno.id, form);
    }

    await cargarInternos();
  };

  const eliminarInterno = async (interno: Interno) => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar a ${interno.nombre}?`
    );

    if (!confirmar) return;

    try {
      await deleteInterno(interno.id);
      await cargarInternos();
    } catch (err) {
      console.error('Error eliminando interno:', err);
      alert(err instanceof Error ? err.message : 'Error al eliminar interno.');
    }
  };

  const recintosDisponibles = useMemo(() => {
    const valores = internos.map((i) => i.recintoActual).filter(Boolean);

    return ['Todos los Recintos', ...Array.from(new Set(valores))];
  }, [internos]);

  const delitosDisponibles = useMemo(() => {
    const valores = internos.map((i) => i.delitoPrincipal).filter(Boolean);

    return ['Todos los Delitos', ...Array.from(new Set(valores))];
  }, [internos]);

  const filtered = useMemo(() => {
    return internos.filter((i) => {
      const textoBusqueda = localSearch.trim().toLowerCase();

      const matchSearch =
        !textoBusqueda ||
        i.nombre.toLowerCase().includes(textoBusqueda) ||
        i.ci.toLowerCase().includes(textoBusqueda) ||
        i.id.toLowerCase().includes(textoBusqueda);

      const matchRecinto =
        recinto === 'Todos los Recintos' || i.recintoActual === recinto;

      const matchDelito =
        delito === 'Todos los Delitos' || i.delitoPrincipal === delito;

      const matchSituacion =
        situacion === 'Todas' || i.situacionJuridica === situacion;

      return matchSearch && matchRecinto && matchDelito && matchSituacion;
    });
  }, [internos, localSearch, recinto, delito, situacion]);

  if (loading) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-gray-300">
        Cargando internos desde la base de datos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900 border border-red-500/30 rounded-xl p-6">
        <p className="text-red-400 font-semibold">
          Error al cargar internos
        </p>

        <p className="text-sm text-gray-400 mt-2">{error}</p>

        <button
          onClick={cargarInternos}
          className="mt-4 flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-sm px-4 py-2 rounded-lg transition-colors"
        >
          <RefreshCw size={15} />
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <>
      <InternoFormModal
        open={modalOpen}
        mode={modalMode}
        interno={selectedInterno}
        onClose={() => setModalOpen(false)}
        onSave={guardarInterno}
      />

      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Listado General de Internos
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              Gestión y consulta centralizada de expedientes judiciales de la población penitenciaria.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={cargarInternos}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <RefreshCw size={15} />
              Actualizar
            </button>

            <button
              onClick={abrirCrear}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <UserPlus size={15} />
              Registrar Interno
            </button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-48">
              <label className="text-xs text-gray-500 mb-1.5 block">
                Recinto
              </label>

              <select
                value={recinto}
                onChange={(e) => setRecinto(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              >
                {recintosDisponibles.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="flex-1 min-w-48">
              <label className="text-xs text-gray-500 mb-1.5 block">
                Delito
              </label>

              <select
                value={delito}
                onChange={(e) => setDelito(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              >
                {delitosDisponibles.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="flex-1 min-w-48">
              <label className="text-xs text-gray-500 mb-1.5 block">
                Situación jurídica
              </label>

              <select
                value={situacion}
                onChange={(e) => setSituacion(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              >
                <option>Todas</option>
                <option>Condenado</option>
                <option>Preventivo</option>
                <option>Apelacion</option>
              </select>
            </div>

            <div className="flex-1 min-w-64 relative">
              <label className="text-xs text-gray-500 mb-1.5 block">
                Buscar
              </label>

              <Search
                size={15}
                className="absolute left-3 bottom-2.5 text-gray-500"
              />

              <input
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Nombre, CI o ID"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm px-4 py-2 rounded-lg">
              <Filter size={15} />
              Filtrar
            </button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[1050px]">
              <thead className="bg-gray-800 text-gray-400 text-xs uppercase">
                <tr>
                  <th className="text-left px-4 py-3">Interno</th>
                  <th className="text-left px-4 py-3">CI</th>
                  <th className="text-left px-4 py-3">Recinto</th>
                  <th className="text-left px-4 py-3">Situación</th>
                  <th className="text-left px-4 py-3">Delito</th>
                  <th className="text-left px-4 py-3">Riesgo</th>
                  <th className="text-left px-4 py-3">Acciones</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-800">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      No se encontraron internos con los filtros seleccionados.
                    </td>
                  </tr>
                ) : (
                  filtered.map((interno) => (
                    <tr
                      key={interno.id}
                      className="hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-white">
                          {interno.nombre}
                        </p>
                        <p className="text-xs text-gray-500">
                          {interno.id}
                        </p>
                      </td>

                      <td className="px-4 py-3 text-gray-300">
                        {interno.ci}
                      </td>

                      <td className="px-4 py-3 text-gray-300">
                        {interno.recintoActual}
                      </td>

                      <td className="px-4 py-3 text-gray-300">
                        {interno.situacionJuridica}
                      </td>

                      <td className="px-4 py-3 text-gray-300">
                        {interno.delitoPrincipal}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded ${
                            interno.nivelRiesgo === 'ALTO'
                              ? 'bg-red-500/20 text-red-400'
                              : interno.nivelRiesgo === 'MEDIO'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-emerald-500/20 text-emerald-400'
                          }`}
                        >
                          {interno.nivelRiesgo}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => onViewExpediente(interno)}
                            className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs font-medium"
                          >
                            <Eye size={14} />
                            Ver
                          </button>

                          <button
                            onClick={() => abrirEditar(interno)}
                            className="flex items-center gap-1 text-amber-400 hover:text-amber-300 text-xs font-medium"
                          >
                            <Pencil size={14} />
                            Editar
                          </button>

                          <button
                            onClick={() => eliminarInterno(interno)}
                            className="flex items-center gap-1 text-red-400 hover:text-red-300 text-xs font-medium"
                          >
                            <Trash2 size={14} />
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center px-4 py-3 border-t border-gray-800 text-xs text-gray-500">
            <span>
              Mostrando {filtered.length} de {internos.length} registros
            </span>

            <div className="flex gap-2">
              <button className="p-1.5 rounded bg-gray-800 hover:bg-gray-700">
                <ChevronLeft size={14} />
              </button>

              <button className="p-1.5 rounded bg-gray-800 hover:bg-gray-700">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}