import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  User, Scale, Heart, Star, Download, RefreshCw, ArrowLeftRight,
  MapPin, Fingerprint, Calendar, Flag, CheckCircle, XCircle, ChevronLeft,
  AlertTriangle,
} from 'lucide-react';
import { internos } from '../data/mockData';
import { NivelRiesgoBadge } from '../utils/badges';

type Tab = 'general' | 'juridica' | 'medica' | 'conducta';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'general', label: 'Datos Generales', icon: <User size={14} /> },
  { id: 'juridica', label: 'Situación Jurídica', icon: <Scale size={14} /> },
  { id: 'medica', label: 'Historial Médico', icon: <Heart size={14} /> },
  { id: 'conducta', label: 'Conducta y Rehab.', icon: <Star size={14} /> },
];

export default function Expediente() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('general');

  const interno = internos.find((i) => i.id === id);

  if (!interno) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <AlertTriangle size={32} className="text-amber-400" />
        <p className="text-gray-300 font-medium">Interno no encontrado.</p>
        <button
          onClick={() => navigate('/internos')}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
        >
          <ChevronLeft size={16} />
          Volver al listado
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <ChevronLeft size={16} />
          Volver
        </button>
        <div className="h-4 w-px bg-gray-700" />
        <div>
          <h1 className="text-xl font-bold text-white">Expediente Único</h1>
          <p className="text-xs text-gray-400">Sistema de Gestión Penitenciaria</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-sm px-3.5 py-2 rounded-lg transition-colors">
            <Download size={14} />
            Exportar
          </button>
          <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-sm px-3.5 py-2 rounded-lg transition-colors">
            <RefreshCw size={14} />
            Actualizar
          </button>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3.5 py-2 rounded-lg transition-colors">
            <ArrowLeftRight size={14} />
            Traslado
          </button>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-xl bg-gray-700 flex items-center justify-center text-xl font-bold text-white flex-shrink-0">
            {interno.nombre.charAt(0)}
            {interno.nombre.split(' ')[1]?.charAt(0) ?? ''}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-bold text-white">{interno.nombre}</h2>
              <span className="text-xs font-mono text-gray-400 bg-gray-800 px-2.5 py-1 rounded-lg">
                #{interno.id}
              </span>
              <span className="text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                Activo
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              {interno.recintoActual} — Pab. {interno.pabellon} / Celda {interno.celda}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-gray-500 mb-1">Expediente Cumplido</p>
            <div className="flex items-center gap-2 justify-end">
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${interno.expedienteCumplido}%` }}
                />
              </div>
              <span className="text-sm font-bold text-blue-400">{interno.expedienteCumplido}%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Verificado hoy, 08:30 AM</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        <div className="flex border-b border-gray-800">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'general' && <TabGeneral interno={interno} />}
          {activeTab === 'juridica' && <TabJuridica interno={interno} />}
          {activeTab === 'medica' && <TabMedica interno={interno} />}
          {activeTab === 'conducta' && <TabConducta interno={interno} />}
        </div>
      </div>
    </div>
  );
}

type InternalProps = { interno: ReturnType<typeof internos[0]['constructor']> } & { interno: typeof internos[0] };

function TabGeneral({ interno }: { interno: typeof internos[0] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <InfoCard icon={<Calendar size={16} />} label="Fecha Nac." value={interno.fechaNac} />
        <InfoCard icon={<Flag size={16} />} label="Nacionalidad" value={interno.nacionalidad} />
        <InfoCard
          icon={<Fingerprint size={16} />}
          label="Huella Digital"
          value={interno.huellaBiometrica ? 'Registrada' : 'Pendiente'}
          status={interno.huellaBiometrica ? 'ok' : 'warn'}
        />
        <InfoCard
          icon={<MapPin size={16} />}
          label="Pabellón / Celda"
          value={`${interno.pabellon}-${interno.celda}`}
        />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-3">Información de Seguridad</h3>
          <table className="w-full">
            <tbody className="divide-y divide-gray-700/50">
              <InfoRow label="Nivel de Riesgo" value={interno.nivelRiesgo} riesgo={interno.nivelRiesgo} />
              <InfoRow label="Fecha de Ingreso" value={interno.fechaIngreso} />
              <InfoRow label="Delito Principal" value={interno.delitoPrincipal} />
              <InfoRow label="Condena" value={interno.condena} />
            </tbody>
          </table>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-3">Geolocalización</h3>
          <div className="h-32 bg-gray-900 rounded-lg border border-gray-700 flex flex-col items-center justify-center gap-2">
            <MapPin size={24} className="text-gray-600" />
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
              {interno.recintoActual.split(' ').slice(-2).join(' ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabJuridica({ interno }: { interno: typeof internos[0] }) {
  const reqs = interno.requisitos;
  const items = [
    { label: 'Sentencia Ejecutoriada', value: reqs.sentenciaEjecutoriada },
    { label: 'Conducta Buena/Muy Buena', value: reqs.conductaBuena },
    { label: `${reqs.porcentajePenaCumplida}% de la pena cumplida`, value: reqs.porcentajePenaCumplida >= 50 },
    { label: 'Certificado REJAP vigente', value: reqs.certificadoREJAP },
    { label: 'Sin Deuda de Daños', value: reqs.sinDeudaDanos },
    { label: 'Certificado de Domicilio', value: reqs.certificadoDomicilio },
  ];
  const cumplidos = items.filter((i) => i.value).length;

  const badgeMap: Record<string, string> = {
    'LISTO PARA INDULTO': 'bg-blue-600/20 text-blue-400 border border-blue-500/30',
    'REQUISITOS COMPLETOS': 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30',
    'EN REVISION': 'bg-amber-600/20 text-amber-400 border border-amber-500/30',
    OBSERVADO: 'bg-red-600/20 text-red-400 border border-red-500/30',
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
        <div>
          <p className="text-sm font-semibold text-white">Estado de Beneficio Legal</p>
          <p className="text-xs text-gray-400 mt-0.5">
            Situación jurídica:{' '}
            <span className="text-gray-200">{interno.situacionJuridica}</span>
          </p>
        </div>
        {interno.estadoBeneficio && (
          <span
            className={`text-sm font-bold px-4 py-2 rounded-lg ${
              badgeMap[interno.estadoBeneficio] ?? ''
            }`}
          >
            {interno.estadoBeneficio}
          </span>
        )}
      </div>
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Requisitos del Sistema</h3>
          <span className="text-xs text-gray-400">
            {cumplidos}/{items.length} cumplidos
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {items.map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                item.value ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'
              }`}
            >
              {item.value ? (
                <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
              ) : (
                <XCircle size={16} className="text-red-400 flex-shrink-0" />
              )}
              <span className={`text-xs ${item.value ? 'text-emerald-300' : 'text-red-300'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TabMedica({ interno }: { interno: typeof internos[0] }) {
  return (
    <div className="grid grid-cols-2 gap-5">
      <div className="space-y-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-3">Datos Médicos</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Grupo Sanguíneo</span>
              <span className="text-white font-medium">{interno.historiaClinica.grupoSanguineo}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Última Revisión</span>
              <span className="text-white">{interno.historiaClinica.ultimaRevision}</span>
            </div>
          </div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-3">Alergias</h3>
          {interno.historiaClinica.alergias.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {interno.historiaClinica.alergias.map((a) => (
                <span
                  key={a}
                  className="text-xs px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/25"
                >
                  {a}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500">Sin alergias registradas</p>
          )}
        </div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
        <h3 className="text-sm font-semibold text-white mb-3">Enfermedades / Condiciones</h3>
        {interno.historiaClinica.enfermedades.length > 0 ? (
          <div className="space-y-2">
            {interno.historiaClinica.enfermedades.map((e) => (
              <div
                key={e}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20"
              >
                <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                <span className="text-xs text-amber-300">{e}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">Sin condiciones médicas registradas</p>
        )}
      </div>
    </div>
  );
}

function TabConducta({ interno }: { interno: typeof internos[0] }) {
  const calColor: Record<string, string> = {
    'Muy Buena': 'text-emerald-400 bg-emerald-500/15 border-emerald-500/25',
    Buena: 'text-blue-400 bg-blue-500/15 border-blue-500/25',
    Regular: 'text-amber-400 bg-amber-500/15 border-amber-500/25',
    Mala: 'text-red-400 bg-red-500/15 border-red-500/25',
  };
  return (
    <div className="grid grid-cols-2 gap-5">
      <div className="space-y-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-white mb-3">Calificación de Conducta</h3>
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-bold px-3 py-1.5 rounded-lg border ${
                calColor[interno.conducta.calificacion] ?? ''
              }`}
            >
              {interno.conducta.calificacion}
            </span>
            <div>
              <p className="text-xs text-gray-400">Incidentes registrados</p>
              <p className="text-lg font-bold text-white">{interno.conducta.incidentes}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
        <h3 className="text-sm font-semibold text-white mb-3">Actividades de Reinserción</h3>
        {interno.conducta.actividadesReinsercion.length > 0 ? (
          <div className="space-y-2">
            {interno.conducta.actividadesReinsercion.map((a) => (
              <div
                key={a}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
              >
                <CheckCircle size={13} className="text-emerald-400 flex-shrink-0" />
                <span className="text-xs text-emerald-300">{a}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">Sin actividades registradas</p>
        )}
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  status,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  status?: 'ok' | 'warn';
}) {
  return (
    <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
      <div className="flex items-center gap-2 mb-2 text-blue-400">
        {icon}
        <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
      </div>
      <p
        className={`text-sm font-semibold ${
          status === 'ok' ? 'text-emerald-400' : status === 'warn' ? 'text-amber-400' : 'text-white'
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function InfoRow({
  label,
  value,
  riesgo,
}: {
  label: string;
  value: string;
  riesgo?: string;
}) {
  return (
    <tr>
      <td className="py-2 text-xs text-gray-500 pr-4">{label}</td>
      <td className="py-2 text-right">
        {riesgo ? <NivelRiesgoBadge value={value} /> : <span className="text-xs text-gray-200">{value}</span>}
      </td>
    </tr>
  );
}
