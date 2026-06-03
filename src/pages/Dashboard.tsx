import { useEffect, useMemo, useState } from 'react';
import {
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Activity,
  Building2,
  RefreshCw,
  AlertCircle,
  ShieldAlert,
  Scale,
  HeartPulse,
  Fingerprint,
  BarChart3,
} from 'lucide-react';
import { getInternos } from '../services/internosService';
import { getAlertasRecientes, getRecintos } from '../services/dashboardService';
import { AlertaReciente, Interno, Recinto } from '../types/database';

interface DashboardProps {
  onNavigate: (page: 'internos' | 'beneficios' | 'expediente') => void;
}

type AlertaDashboard = {
  id: string;
  tipo: string;
  mensaje: string;
  fecha: string;
  urgencia: 'alta' | 'media' | 'baja';
  origen: 'automatica' | 'manual';
};

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [internos, setInternos] = useState<Interno[]>([]);
  const [recintos, setRecintos] = useState<Recinto[]>([]);
  const [alertasRecientes, setAlertasRecientes] = useState<AlertaReciente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarDashboard();
  }, []);

  const cargarDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const [internosData, recintosData, alertasData] = await Promise.all([
        getInternos(),
        getRecintos(),
        getAlertasRecientes(),
      ]);

      setInternos(internosData);
      setRecintos(recintosData);
      setAlertasRecientes(alertasData);
    } catch (err) {
      console.error('Error cargando dashboard:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo cargar la información del dashboard desde la base de datos.'
      );
    } finally {
      setLoading(false);
    }
  };

  const totalInternos = internos.length;

  const listosIndulto = internos.filter(
    (i) =>
      i.estadoBeneficio === 'LISTO PARA INDULTO' ||
      i.estadoBeneficio === 'REQUISITOS COMPLETOS'
  ).length;

  const enRevision = internos.filter(
    (i) => i.estadoBeneficio === 'EN REVISION'
  ).length;

  const observados = internos.filter(
    (i) => i.estadoBeneficio === 'OBSERVADO'
  ).length;

  const preventivos = internos.filter(
    (i) => i.situacionJuridica === 'Preventivo'
  ).length;

  const condenados = internos.filter(
    (i) => i.situacionJuridica === 'Condenado'
  ).length;

  const riesgoAlto = internos.filter((i) => i.nivelRiesgo === 'ALTO').length;

  const sinHuella = internos.filter((i) => !i.huellaBiometrica).length;

  const alertasAutomaticas = useMemo(() => {
    return generarAlertasAutomaticas(internos, recintos);
  }, [internos, recintos]);

  const alertasCombinadas: AlertaDashboard[] = useMemo(() => {
    const manuales: AlertaDashboard[] = alertasRecientes.map((a) => ({
      id: a.id,
      tipo: a.tipo,
      mensaje: a.mensaje,
      fecha: a.fecha,
      urgencia: a.urgencia,
      origen: 'manual',
    }));

    return [...alertasAutomaticas, ...manuales].slice(0, 10);
  }, [alertasAutomaticas, alertasRecientes]);

  const chartRiesgo = [
    {
      label: 'Bajo',
      value: internos.filter((i) => i.nivelRiesgo === 'BAJO').length,
      color: 'emerald' as const,
    },
    {
      label: 'Medio',
      value: internos.filter((i) => i.nivelRiesgo === 'MEDIO').length,
      color: 'amber' as const,
    },
    {
      label: 'Alto',
      value: internos.filter((i) => i.nivelRiesgo === 'ALTO').length,
      color: 'red' as const,
    },
  ];

  const chartSituacion = [
    {
      label: 'Condenado',
      value: condenados,
      color: 'blue' as const,
    },
    {
      label: 'Preventivo',
      value: preventivos,
      color: 'amber' as const,
    },
    {
      label: 'Apelación',
      value: internos.filter((i) => i.situacionJuridica === 'Apelacion').length,
      color: 'emerald' as const,
    },
  ];

  const chartBeneficios = [
    {
      label: 'Listos',
      value: listosIndulto,
      color: 'blue' as const,
    },
    {
      label: 'Revisión',
      value: enRevision,
      color: 'amber' as const,
    },
    {
      label: 'Observados',
      value: observados,
      color: 'red' as const,
    },
  ];

  const chartRecintos = recintos.map((r) => ({
    label: r.nombre,
    value: r.poblacion,
    sub: `Capacidad: ${r.capacidad}`,
    color:
      r.capacidad > 0 && r.poblacion / r.capacidad > 4
        ? ('red' as const)
        : r.capacidad > 0 && r.poblacion / r.capacidad > 2
        ? ('amber' as const)
        : ('emerald' as const),
  }));

  if (loading) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-gray-300">
        Cargando dashboard desde la base de datos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900 border border-red-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 text-red-400">
          <AlertCircle size={18} />
          <p className="font-semibold">Error al cargar dashboard</p>
        </div>

        <p className="text-sm text-gray-400 mt-2">{error}</p>

        <button
          onClick={cargarDashboard}
          className="mt-4 flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-sm px-4 py-2 rounded-lg transition-colors"
        >
          <RefreshCw size={15} />
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Panel de Control</h1>
          <p className="text-sm text-gray-400 mt-1">
            Sistema Unificado de Gestión Penitenciaria — Cochabamba
          </p>
        </div>

        <button
          onClick={cargarDashboard}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <RefreshCw size={15} />
          Actualizar
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          icon={<Users size={20} />}
          label="Total Internos"
          value={totalInternos.toString()}
          sub="Registrados en la base de datos"
          color="blue"
        />

        <StatCard
          icon={<CheckCircle size={20} />}
          label="Listos para Proceso"
          value={listosIndulto.toString()}
          sub="Requisitos completos"
          color="emerald"
        />

        <StatCard
          icon={<Clock size={20} />}
          label="En Validación Judicial"
          value={enRevision.toString()}
          sub="Pendientes de revisión"
          color="amber"
        />

        <StatCard
          icon={<AlertTriangle size={20} />}
          label="Casos Observados"
          value={observados.toString()}
          sub="Requieren atención"
          color="red"
        />
      </div>

      <div className="grid grid-cols-4 gap-4">
        <MiniMetric
          icon={<Scale size={17} />}
          label="Preventivos"
          value={preventivos}
          color="amber"
        />

        <MiniMetric
          icon={<CheckCircle size={17} />}
          label="Condenados"
          value={condenados}
          color="blue"
        />

        <MiniMetric
          icon={<ShieldAlert size={17} />}
          label="Riesgo alto"
          value={riesgoAlto}
          color="red"
        />

        <MiniMetric
          icon={<Fingerprint size={17} />}
          label="Sin huella"
          value={sinHuella}
          color="red"
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Building2 size={16} className="text-blue-400" />
                Capacidad por Recinto
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Nivel de hacinamiento actual
              </p>
            </div>

            <button
              onClick={() => onNavigate('internos')}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver internos
            </button>
          </div>

          <div className="space-y-4">
            {recintos.length === 0 ? (
              <p className="text-sm text-gray-500">
                No existen recintos registrados.
              </p>
            ) : (
              recintos.map((r) => {
                const pct =
                  r.capacidad > 0
                    ? Math.round((r.poblacion / r.capacidad) * 100)
                    : 0;

                const color =
                  pct > 400
                    ? 'bg-red-500'
                    : pct > 200
                    ? 'bg-amber-500'
                    : 'bg-emerald-500';

                const textColor =
                  pct > 400
                    ? 'text-red-400'
                    : pct > 200
                    ? 'text-amber-400'
                    : 'text-emerald-400';

                return (
                  <div key={r.id}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-gray-300">{r.nombre}</span>
                      <span className={`text-xs font-bold ${textColor}`}>
                        {pct}% ocupado
                      </span>
                    </div>

                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${color} transition-all`}
                        style={{ width: `${Math.min(pct / 6, 100)}%` }}
                      />
                    </div>

                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-600">
                        Capacidad: {r.capacidad}
                      </span>
                      <span className="text-xs text-gray-400">
                        Población: {r.poblacion}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <Activity size={16} className="text-amber-400" />
              Alertas del Sistema
            </h2>

            <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full font-medium">
              {alertasCombinadas.length} activas
            </span>
          </div>

          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {alertasCombinadas.length === 0 ? (
              <p className="text-sm text-gray-500">
                No hay alertas registradas ni automáticas.
              </p>
            ) : (
              alertasCombinadas.map((a) => (
                <AlertaItem key={a.id} alerta={a} />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <ChartCard
          title="Internos por Riesgo"
          icon={<ShieldAlert size={16} className="text-red-400" />}
          data={chartRiesgo}
        />

        <ChartCard
          title="Situación Jurídica"
          icon={<Scale size={16} className="text-amber-400" />}
          data={chartSituacion}
        />

        <ChartCard
          title="Beneficios Legales"
          icon={<CheckCircle size={16} className="text-emerald-400" />}
          data={chartBeneficios}
        />
      </div>

      <ChartCard
        title="Población por Recinto"
        icon={<BarChart3 size={16} className="text-blue-400" />}
        data={chartRecintos}
        wide
      />

      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-400" />
            Accesos Rápidos
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <QuickAction
            title="Registrar nuevo interno"
            desc="Crear expediente electrónico"
            color="blue"
            onClick={() => onNavigate('internos')}
          />

          <QuickAction
            title="Revisar beneficios legales"
            desc="Panel de indultos y amnistías"
            color="emerald"
            onClick={() => onNavigate('beneficios')}
          />

          <QuickAction
            title="Consultar expediente"
            desc="Buscar por CI o nombre"
            color="amber"
            onClick={() => onNavigate('internos')}
          />
        </div>
      </div>
    </div>
  );
}

function generarAlertasAutomaticas(
  internos: Interno[],
  recintos: Recinto[]
): AlertaDashboard[] {
  const alertas: AlertaDashboard[] = [];

  internos.forEach((interno) => {
    if (
      interno.estadoBeneficio === 'LISTO PARA INDULTO' ||
      interno.estadoBeneficio === 'REQUISITOS COMPLETOS'
    ) {
      alertas.push({
        id: `beneficio-${interno.id}`,
        tipo: 'BENEFICIO',
        mensaje: `${interno.nombre} cumple condiciones para revisión de beneficio legal.`,
        fecha: 'Automática',
        urgencia: 'alta',
        origen: 'automatica',
      });
    }

    if (interno.estadoBeneficio === 'OBSERVADO') {
      alertas.push({
        id: `observado-${interno.id}`,
        tipo: 'OBSERVADO',
        mensaje: `${interno.nombre} tiene requisitos observados o incompletos.`,
        fecha: 'Automática',
        urgencia: 'media',
        origen: 'automatica',
      });
    }

    if (interno.nivelRiesgo === 'ALTO') {
      alertas.push({
        id: `riesgo-${interno.id}`,
        tipo: 'RIESGO',
        mensaje: `${interno.nombre} está clasificado con nivel de riesgo alto.`,
        fecha: 'Automática',
        urgencia: 'alta',
        origen: 'automatica',
      });
    }

    if (!interno.huellaBiometrica) {
      alertas.push({
        id: `huella-${interno.id}`,
        tipo: 'BIOMETRÍA',
        mensaje: `${interno.nombre} no tiene huella biométrica registrada.`,
        fecha: 'Automática',
        urgencia: 'media',
        origen: 'automatica',
      });
    }

    if (interno.conducta.incidentes >= 3) {
      alertas.push({
        id: `incidentes-${interno.id}`,
        tipo: 'CONDUCTA',
        mensaje: `${interno.nombre} registra ${interno.conducta.incidentes} incidentes disciplinarios.`,
        fecha: 'Automática',
        urgencia: 'alta',
        origen: 'automatica',
      });
    }

    if (
      !interno.historiaClinica.ultimaRevision ||
      interno.historiaClinica.ultimaRevision === 'Pendiente'
    ) {
      alertas.push({
        id: `salud-${interno.id}`,
        tipo: 'SALUD',
        mensaje: `${interno.nombre} tiene revisión médica pendiente.`,
        fecha: 'Automática',
        urgencia: 'media',
        origen: 'automatica',
      });
    }
  });

  recintos.forEach((recinto) => {
    const ocupacion =
      recinto.capacidad > 0
        ? Math.round((recinto.poblacion / recinto.capacidad) * 100)
        : 0;

    if (ocupacion >= 400) {
      alertas.push({
        id: `hacinamiento-${recinto.id}`,
        tipo: 'HACINAMIENTO',
        mensaje: `${recinto.nombre} registra ${ocupacion}% de ocupación.`,
        fecha: 'Automática',
        urgencia: 'alta',
        origen: 'automatica',
      });
    }
  });

  const prioridad = {
    alta: 1,
    media: 2,
    baja: 3,
  };

  return alertas.sort((a, b) => prioridad[a.urgencia] - prioridad[b.urgencia]);
}

function AlertaItem({ alerta }: { alerta: AlertaDashboard }) {
  return (
    <div className="flex gap-3 p-3 rounded-lg bg-gray-800/60 hover:bg-gray-800 transition-colors">
      <div
        className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
          alerta.urgencia === 'alta'
            ? 'bg-red-500'
            : alerta.urgencia === 'media'
            ? 'bg-amber-500'
            : 'bg-blue-500'
        }`}
      />

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-[11px] font-semibold text-gray-500 uppercase">
            {alerta.tipo}
          </p>

          {alerta.origen === 'automatica' && (
            <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded">
              AUTO
            </span>
          )}
        </div>

        <p className="text-xs text-gray-200 leading-snug mt-0.5">
          {alerta.mensaje}
        </p>

        <p className="text-xs text-gray-500 mt-0.5">{alerta.fecha}</p>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  icon,
  data,
  wide = false,
}: {
  title: string;
  icon: React.ReactNode;
  data: {
    label: string;
    value: number;
    sub?: string;
    color: 'blue' | 'emerald' | 'amber' | 'red';
  }[];
  wide?: boolean;
}) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      className={`bg-gray-900 rounded-xl border border-gray-800 p-5 ${
        wide ? 'w-full' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          {icon}
          {title}
        </h2>
      </div>

      <div className={wide ? 'grid grid-cols-2 gap-4' : 'space-y-4'}>
        {data.length === 0 ? (
          <p className="text-sm text-gray-500">Sin datos para graficar.</p>
        ) : (
          data.map((item) => (
            <BarItem
              key={item.label}
              label={item.label}
              value={item.value}
              sub={item.sub}
              maxValue={maxValue}
              color={item.color}
            />
          ))
        )}
      </div>
    </div>
  );
}

function BarItem({
  label,
  value,
  sub,
  maxValue,
  color,
}: {
  label: string;
  value: number;
  sub?: string;
  maxValue: number;
  color: 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const colors = {
    blue: 'bg-blue-500 text-blue-400',
    emerald: 'bg-emerald-500 text-emerald-400',
    amber: 'bg-amber-500 text-amber-400',
    red: 'bg-red-500 text-red-400',
  };

  const [barColor, textColor] = colors[color].split(' ');

  const width = maxValue > 0 ? Math.max((value / maxValue) * 100, 5) : 0;

  return (
    <div>
      <div className="flex justify-between items-center gap-3 mb-1.5">
        <div>
          <p className="text-sm text-gray-300">{label}</p>
          {sub && <p className="text-xs text-gray-600">{sub}</p>}
        </div>

        <span className={`text-sm font-bold ${textColor}`}>{value}</span>
      </div>

      <div className="h-2.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${barColor}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function MiniMetric({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
      <div className={`inline-flex p-2 rounded-lg border ${colors[color]}`}>
        {icon}
      </div>

      <p className="text-2xl font-bold text-white mt-3">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  color: 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
      <div className={`inline-flex p-2.5 rounded-lg border ${colors[color]} mb-3`}>
        {icon}
      </div>

      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm font-medium text-gray-300 mt-0.5">{label}</p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
    </div>
  );
}

function QuickAction({
  title,
  desc,
  color,
  onClick,
}: {
  title: string;
  desc: string;
  color: 'blue' | 'emerald' | 'amber';
  onClick: () => void;
}) {
  const colors = {
    blue: 'border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/5',
    emerald: 'border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-500/5',
    amber: 'border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-500/5',
  };

  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-lg border bg-gray-800/40 transition-all ${colors[color]}`}
    >
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs text-gray-400 mt-1">{desc}</p>
    </button>
  );
}