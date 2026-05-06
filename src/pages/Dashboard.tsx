import {
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Activity,
  Building2,
  ArrowRight,
  UserPlus,
  Scale,
  Search,
  ShieldCheck
} from 'lucide-react';

import { recintos, alertasRecientes, internos } from '../data/mockData';

interface DashboardProps {
  onNavigate: (page: 'internos' | 'beneficios' | 'expediente') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const totalInternos = 156;
  const listosIndulto = internos.filter(
    i =>
      i.estadoBeneficio === 'LISTO PARA INDULTO' ||
      i.estadoBeneficio === 'REQUISITOS COMPLETOS'
  ).length;
  const enRevision = internos.filter(i => i.estadoBeneficio === 'EN REVISION').length;
  const observados = internos.filter(i => i.estadoBeneficio === 'OBSERVADO').length;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/70 p-6 shadow-2xl shadow-violet-950/20">
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative flex items-start justify-between gap-5">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <ShieldCheck size={14} />
              Sistema penitenciario activo
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              Panel de Control
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Sistema Unificado de Gestión Penitenciaria — Cochabamba
            </p>
          </div>

          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-right backdrop-blur md:block">
            <p className="text-xs text-slate-400">Internos registrados</p>
            <p className="mt-1 text-3xl font-bold text-white">{totalInternos}</p>
          </div>
        </div>

        <div className="relative mt-6 grid grid-cols-3 gap-4">
          <QuickAction
            icon={<UserPlus size={20} />}
            title="Registrar interno"
            desc="Crear expediente electrónico"
            color="violet"
            onClick={() => onNavigate('internos')}
          />

          <QuickAction
            icon={<Scale size={20} />}
            title="Beneficios legales"
            desc="Indultos y amnistías"
            color="cyan"
            onClick={() => onNavigate('beneficios')}
          />

          <QuickAction
            icon={<Search size={20} />}
            title="Consultar expediente"
            desc="Buscar por CI o nombre"
            color="fuchsia"
            onClick={() => onNavigate('expediente')}
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          icon={<Users size={20} />}
          label="Total Internos"
          value={totalInternos.toString()}
          sub="En todos los recintos"
          color="violet"
        />

        <StatCard
          icon={<CheckCircle size={20} />}
          label="Listos para Proceso"
          value={listosIndulto.toString()}
          sub="Requisitos completos"
          color="cyan"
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
          color="rose"
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-xl shadow-slate-950/30">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-white">
                <span className="rounded-lg border border-violet-500/20 bg-violet-500/10 p-2 text-violet-300">
                  <Building2 size={16} />
                </span>
                Capacidad por Recinto
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Nivel de hacinamiento actual
              </p>
            </div>

            <button
              onClick={() => onNavigate('internos')}
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/70 hover:bg-violet-500/20 hover:shadow-lg hover:shadow-violet-500/10"
            >
              Ver internos
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>

          <div className="space-y-4">
            {recintos.map((r) => {
              const pct = Math.round((r.poblacion / r.capacidad) * 100);

              const color =
                pct > 400
                  ? 'from-rose-500 to-red-500'
                  : pct > 200
                    ? 'from-amber-400 to-orange-500'
                    : 'from-cyan-400 to-emerald-400';

              const textColor =
                pct > 400
                  ? 'text-rose-300'
                  : pct > 200
                    ? 'text-amber-300'
                    : 'text-cyan-300';

              return (
                <div
                  key={r.nombre}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition-all duration-300 hover:border-violet-500/30 hover:bg-slate-900"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      {r.nombre}
                    </span>

                    <span className={`text-xs font-bold ${textColor}`}>
                      {pct}% ocupado
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-500`}
                      style={{ width: `${Math.min(pct / 6, 100)}%` }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between">
                    <span className="text-xs text-slate-500">
                      Capacidad: {r.capacidad}
                    </span>

                    <span className="text-xs text-slate-400">
                      Población: {r.poblacion}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-xl shadow-slate-950/30">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <span className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-2 text-amber-300">
                <Activity size={16} />
              </span>
              Alertas Recientes
            </h2>

            <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-300">
              {alertasRecientes.length} nuevas
            </span>
          </div>

          <div className="space-y-3">
            {alertasRecientes.map((a, i) => (
              <div
                key={i}
                className="group rounded-xl border border-slate-800 bg-slate-900/60 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-slate-900"
              >
                <div className="flex gap-3">
                  <div
                    className={`mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full shadow-lg ${
                      a.urgencia === 'alta'
                        ? 'bg-rose-500 shadow-rose-500/40'
                        : a.urgencia === 'media'
                          ? 'bg-amber-400 shadow-amber-400/40'
                          : 'bg-cyan-400 shadow-cyan-400/40'
                    }`}
                  />

                  <div className="min-w-0">
                    <p className="text-xs leading-snug text-slate-200">
                      {a.mensaje}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {a.fecha}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <TrendingUp size={16} className="text-cyan-300" />
              Resumen operativo
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Vista general del estado actual de los procesos registrados.
            </p>
          </div>

          <div className="flex gap-3">
            <MiniBadge label="Procesos activos" value={enRevision.toString()} color="cyan" />
            <MiniBadge label="Casos observados" value={observados.toString()} color="rose" />
            <MiniBadge label="Listos" value={listosIndulto.toString()} color="violet" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  color
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  color: 'violet' | 'cyan' | 'amber' | 'rose';
}) {
  const colors = {
    violet: {
      card: 'hover:border-violet-400/40 hover:shadow-violet-500/10',
      icon: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      glow: 'bg-violet-500/10'
    },
    cyan: {
      card: 'hover:border-cyan-400/40 hover:shadow-cyan-500/10',
      icon: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
      glow: 'bg-cyan-500/10'
    },
    amber: {
      card: 'hover:border-amber-400/40 hover:shadow-amber-500/10',
      icon: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      glow: 'bg-amber-500/10'
    },
    rose: {
      card: 'hover:border-rose-400/40 hover:shadow-rose-500/10',
      icon: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
      glow: 'bg-rose-500/10'
    },
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-lg shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${colors[color].card}`}
    >
      <div
        className={`absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${colors[color].glow}`}
      />

      <div className="relative">
        <div className={`mb-4 inline-flex rounded-xl border p-2.5 ${colors[color].icon}`}>
          {icon}
        </div>

        <p className="text-3xl font-bold tracking-tight text-white">
          {value}
        </p>

        <p className="mt-1 text-sm font-medium text-slate-300">
          {label}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {sub}
        </p>
      </div>
    </div>
  );
}

function QuickAction({
  icon,
  title,
  desc,
  color,
  onClick
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: 'violet' | 'cyan' | 'fuchsia';
  onClick: () => void;
}) {
  const colors = {
    violet: {
      button:
        'border-violet-400/30 from-violet-500/20 to-violet-950/20 hover:border-violet-300/70 hover:shadow-violet-500/20',
      icon:
        'border-violet-300/30 bg-violet-400/10 text-violet-200',
      arrow: 'text-violet-200'
    },
    cyan: {
      button:
        'border-cyan-400/30 from-cyan-500/20 to-cyan-950/20 hover:border-cyan-300/70 hover:shadow-cyan-500/20',
      icon:
        'border-cyan-300/30 bg-cyan-400/10 text-cyan-200',
      arrow: 'text-cyan-200'
    },
    fuchsia: {
      button:
        'border-fuchsia-400/30 from-fuchsia-500/20 to-fuchsia-950/20 hover:border-fuchsia-300/70 hover:shadow-fuchsia-500/20',
      icon:
        'border-fuchsia-300/30 bg-fuchsia-400/10 text-fuchsia-200',
      arrow: 'text-fuchsia-200'
    },
  };

  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 text-left shadow-lg shadow-black/10 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${colors[color].button}`}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
      </div>

      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`rounded-xl border p-2.5 ${colors[color].icon}`}>
            {icon}
          </div>

          <div>
            <p className="text-sm font-bold text-white">
              {title}
            </p>

            <p className="mt-1 text-xs text-slate-300">
              {desc}
            </p>
          </div>
        </div>

        <ArrowRight
          size={18}
          className={`opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 ${colors[color].arrow}`}
        />
      </div>
    </button>
  );
}

function MiniBadge({
  label,
  value,
  color
}: {
  label: string;
  value: string;
  color: 'violet' | 'cyan' | 'rose';
}) {
  const colors = {
    violet: 'border-violet-400/20 bg-violet-500/10 text-violet-200',
    cyan: 'border-cyan-400/20 bg-cyan-500/10 text-cyan-200',
    rose: 'border-rose-400/20 bg-rose-500/10 text-rose-200',
  };

  return (
    <div className={`rounded-xl border px-4 py-2 ${colors[color]}`}>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-lg font-bold leading-none text-white">{value}</p>
    </div>
  );
}