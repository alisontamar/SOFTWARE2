import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, CheckCircle, Clock, TrendingUp, Activity, Building2 } from 'lucide-react';
import { recintos, alertasRecientes, internos } from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();

  const listosIndulto = internos.filter(
    (i) => i.estadoBeneficio === 'LISTO PARA INDULTO' || i.estadoBeneficio === 'REQUISITOS COMPLETOS'
  ).length;
  const enRevision = internos.filter((i) => i.estadoBeneficio === 'EN REVISION').length;
  const observados = internos.filter((i) => i.estadoBeneficio === 'OBSERVADO').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Panel de Control</h1>
        <p className="text-sm text-gray-400 mt-1">
          Sistema Unificado de Gestión Penitenciaria — Cochabamba
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard icon={<Users size={20} />} label="Total Internos" value="156" sub="En todos los recintos" color="blue" />
        <StatCard icon={<CheckCircle size={20} />} label="Listos para Proceso" value={listosIndulto.toString()} sub="Requisitos completos" color="emerald" />
        <StatCard icon={<Clock size={20} />} label="En Validación Judicial" value={enRevision.toString()} sub="Pendientes de revisión" color="amber" />
        <StatCard icon={<AlertTriangle size={20} />} label="Casos Observados" value={observados.toString()} sub="Requieren atención" color="red" />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Building2 size={16} className="text-blue-400" />
                Capacidad por Recinto
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">Nivel de hacinamiento actual</p>
            </div>
            <button
              onClick={() => navigate('/internos')}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver internos
            </button>
          </div>
          <div className="space-y-4">
            {recintos.map((r) => {
              const pct = Math.round((r.poblacion / r.capacidad) * 100);
              const color = pct > 400 ? 'bg-red-500' : pct > 200 ? 'bg-amber-500' : 'bg-emerald-500';
              const textColor = pct > 400 ? 'text-red-400' : pct > 200 ? 'text-amber-400' : 'text-emerald-400';
              return (
                <div key={r.nombre}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm text-gray-300">{r.nombre}</span>
                    <span className={`text-xs font-bold ${textColor}`}>{pct}% ocupado</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${color} transition-all`}
                      style={{ width: `${Math.min(pct / 6, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-600">Capacidad: {r.capacidad}</span>
                    <span className="text-xs text-gray-400">Población: {r.poblacion}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <Activity size={16} className="text-amber-400" />
              Alertas Recientes
            </h2>
            <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full font-medium">
              {alertasRecientes.length} nuevas
            </span>
          </div>
          <div className="space-y-3">
            {alertasRecientes.map((a, i) => (
              <div
                key={i}
                className="flex gap-3 p-3 rounded-lg bg-gray-800/60 hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    a.urgencia === 'alta'
                      ? 'bg-red-500'
                      : a.urgencia === 'media'
                      ? 'bg-amber-500'
                      : 'bg-blue-500'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-200 leading-snug">{a.mensaje}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{a.fecha}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
            onClick={() => navigate('/internos')}
          />
          <QuickAction
            title="Revisar beneficios legales"
            desc="Panel de indultos y amnistías"
            color="emerald"
            onClick={() => navigate('/beneficios')}
          />
          <QuickAction
            title="Consultar expediente"
            desc="Buscar por CI o nombre"
            color="amber"
            onClick={() => navigate('/internos')}
          />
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
      <div className={`inline-flex p-2.5 rounded-lg border ${colors[color]} mb-3`}>{icon}</div>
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
