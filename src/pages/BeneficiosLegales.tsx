import { useEffect, useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Eye,
  ArrowLeftRight,
  Shield,
  RefreshCw,
  ClipboardCheck,
} from 'lucide-react';
import { Interno } from '../types/database';
import {
  getInternos,
  RequisitosFormData,
  updateRequisitosInterno,
} from '../services/internosService';
import RequisitosModal from '../components/RequisitosModal';

interface BeneficiosLegalesProps {
  onViewExpediente: (interno: Interno) => void;
}

type FiltroTab = 'todos' | 'listos' | 'revision' | 'observados';

export default function BeneficiosLegales({
  onViewExpediente,
}: BeneficiosLegalesProps) {
  const [internos, setInternos] = useState<Interno[]>([]);
  const [filtro, setFiltro] = useState<FiltroTab>('todos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [requisitosOpen, setRequisitosOpen] = useState(false);
  const [selectedInterno, setSelectedInterno] = useState<Interno | null>(null);

  useEffect(() => {
    cargarInternos();
  }, []);

  const cargarInternos = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getInternos();
      setInternos(data);
    } catch (err) {
      console.error('Error cargando beneficios legales:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudieron cargar los beneficios legales.'
      );
    } finally {
      setLoading(false);
    }
  };

  const abrirRequisitos = (interno: Interno) => {
    setSelectedInterno(interno);
    setRequisitosOpen(true);
  };

  const guardarRequisitos = async (
    internoId: string,
    requisitos: RequisitosFormData
  ) => {
    await updateRequisitosInterno(internoId, requisitos);
    await cargarInternos();
  };

  const filtered = internos.filter((i) => {
    if (filtro === 'listos') {
      return (
        i.estadoBeneficio === 'LISTO PARA INDULTO' ||
        i.estadoBeneficio === 'REQUISITOS COMPLETOS'
      );
    }

    if (filtro === 'revision') {
      return i.estadoBeneficio === 'EN REVISION';
    }

    if (filtro === 'observados') {
      return i.estadoBeneficio === 'OBSERVADO';
    }

    return true;
  });

  const totals = {
    listos: internos.filter(
      (i) =>
        i.estadoBeneficio === 'LISTO PARA INDULTO' ||
        i.estadoBeneficio === 'REQUISITOS COMPLETOS'
    ).length,
    revision: internos.filter((i) => i.estadoBeneficio === 'EN REVISION')
      .length,
    observados: internos.filter((i) => i.estadoBeneficio === 'OBSERVADO')
      .length,
  };

  const tabs: {
    id: FiltroTab;
    label: string;
    count?: number;
    color?: string;
  }[] = [
    {
      id: 'todos',
      label: 'Todos los Internos',
      count: internos.length,
      color: 'text-gray-300',
    },
    {
      id: 'listos',
      label: 'Listos para Indulto',
      count: totals.listos,
      color: 'text-blue-400',
    },
    {
      id: 'revision',
      label: 'En Revisión',
      count: totals.revision,
      color: 'text-amber-400',
    },
    {
      id: 'observados',
      label: 'Casos Observados',
      count: totals.observados,
      color: 'text-red-400',
    },
  ];

  if (loading) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-gray-300">
        Cargando beneficios legales desde la base de datos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900 border border-red-500/30 rounded-xl p-6">
        <p className="text-red-400 font-semibold">
          Error al cargar beneficios legales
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
      <RequisitosModal
        open={requisitosOpen}
        interno={selectedInterno}
        onClose={() => setRequisitosOpen(false)}
        onSave={guardarRequisitos}
      />

      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Panel de Beneficios Legales y Alertas
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              Sistema automatizado de monitoreo de cumplimiento de requisitos para indultos y beneficios penitenciarios según normativa vigente.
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

            <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
              <ArrowLeftRight size={14} />
              Solicitar validación con Órgano Judicial
            </button>
          </div>
        </div>

        <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFiltro(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all flex-1 justify-center ${
                filtro === tab.id
                  ? 'bg-gray-800 text-white shadow'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.label}

              {tab.count !== undefined && (
                <span
                  className={`text-xs font-bold ${
                    filtro === tab.id && tab.color
                      ? tab.color
                      : 'text-gray-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-2 bg-gray-900 rounded-xl border border-gray-800 p-6 text-center text-gray-500">
              No existen internos para este filtro.
            </div>
          ) : (
            filtered.map((interno) => (
              <InternoCard
                key={interno.id}
                interno={interno}
                onViewExpediente={onViewExpediente}
                onEditRequisitos={abrirRequisitos}
              />
            ))
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <SummaryBox
            value={totals.listos}
            label="Listos para Procesar"
            sub="Internos con requisitos completos"
            color="blue"
          />

          <SummaryBox
            value={totals.revision}
            label="En Validación Judicial"
            sub="Casos pendientes de interoperabilidad"
            color="amber"
          />

          <SummaryBox
            value={totals.observados}
            label="Observados"
            sub="Casos con requisitos invalidados o expirados"
            color="red"
          />
        </div>
      </div>
    </>
  );
}

function InternoCard({
  interno,
  onViewExpediente,
  onEditRequisitos,
}: {
  interno: Interno;
  onViewExpediente: (i: Interno) => void;
  onEditRequisitos: (i: Interno) => void;
}) {
  const isListo =
    interno.estadoBeneficio === 'LISTO PARA INDULTO' ||
    interno.estadoBeneficio === 'REQUISITOS COMPLETOS';

  const reqs = interno.requisitos;

  const reqItems = [
    {
      label: 'Sentencia Ejecutoriada',
      value: reqs.sentenciaEjecutoriada,
    },
    {
      label: 'Conducta Buena',
      value: reqs.conductaBuena,
    },
    {
      label: `${reqs.porcentajePenaCumplida}% de la pena cumplida`,
      value: reqs.porcentajePenaCumplida >= 50,
    },
    {
      label: 'Certificado REJAP',
      value: reqs.certificadoREJAP,
    },
  ];

  const badgeStyle: Record<string, string> = {
    'LISTO PARA INDULTO':
      'bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded',
    'EN REVISION':
      'bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold px-2 py-0.5 rounded',
    'REQUISITOS COMPLETOS':
      'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-2 py-0.5 rounded',
    OBSERVADO:
      'bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold px-2 py-0.5 rounded',
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 hover:border-gray-700 transition-colors">
      <div className="flex gap-4">
        <div className="w-14 h-14 rounded-xl bg-gray-700 flex items-center justify-center text-base font-bold text-white flex-shrink-0">
          {obtenerIniciales(interno.nombre)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white">
                {interno.nombre}
              </p>
              <p className="text-xs text-gray-500">
                ID: {interno.id} | Pabellón {interno.pabellon}
              </p>
            </div>

            {interno.estadoBeneficio && (
              <span
                className={
                  badgeStyle[interno.estadoBeneficio] ||
                  'bg-gray-700 text-gray-300 text-xs font-bold px-2 py-0.5 rounded'
                }
              >
                {interno.estadoBeneficio}
              </span>
            )}
          </div>

          <div className="mt-3">
            <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
              Requisitos del Sistema
            </p>

            <div className="grid grid-cols-2 gap-1.5">
              {reqItems.map((r, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  {r.value ? (
                    <CheckCircle
                      size={12}
                      className="text-emerald-400 flex-shrink-0"
                    />
                  ) : (
                    <XCircle
                      size={12}
                      className="text-red-400 flex-shrink-0"
                    />
                  )}

                  <span
                    className={`text-xs leading-tight ${
                      r.value ? 'text-gray-300' : 'text-red-400'
                    }`}
                  >
                    {r.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => onViewExpediente(interno)}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                isListo
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30'
              }`}
            >
              <Shield size={12} />
              {isListo ? 'Iniciar Expediente' : 'Ver Expediente'}
            </button>

            <button
              onClick={() => onEditRequisitos(interno)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 transition-colors"
            >
              <ClipboardCheck size={12} />
              Editar requisitos
            </button>

            <button
              onClick={() => onViewExpediente(interno)}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-200 transition-colors px-2 py-1.5 rounded-lg hover:bg-gray-800"
            >
              <Eye size={12} />
              Ver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryBox({
  value,
  label,
  sub,
  color,
}: {
  value: number;
  label: string;
  sub: string;
  color: 'blue' | 'amber' | 'red';
}) {
  const colors = {
    blue: { val: 'text-blue-400', bg: 'border-blue-500/20' },
    amber: { val: 'text-amber-400', bg: 'border-amber-500/20' },
    red: { val: 'text-red-400', bg: 'border-red-500/20' },
  };

  return (
    <div className={`bg-gray-900 rounded-xl border p-5 ${colors[color].bg}`}>
      <p className={`text-3xl font-bold ${colors[color].val}`}>
        {value}
      </p>
      <p className="text-sm font-medium text-white mt-1">{label}</p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
    </div>
  );
}

function obtenerIniciales(nombre: string) {
  if (!nombre) return 'NN';

  const partes = nombre.replace(',', '').split(' ').filter(Boolean);

  const primera = partes[0]?.charAt(0) || 'N';
  const segunda = partes[1]?.charAt(0) || partes[0]?.charAt(1) || 'N';

  return `${primera}${segunda}`.toUpperCase();
}