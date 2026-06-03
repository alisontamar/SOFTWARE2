export function SituacionBadge({ value }: { value: string }) {
  const map: Record<string, string> = {
    Condenado: 'bg-red-500/15 text-red-400 border border-red-500/25',
    Preventivo: 'bg-amber-500/15 text-amber-400 border border-amber-500/25',
    Apelacion: 'bg-blue-500/15 text-blue-400 border border-blue-500/25',
  };
  const cls = map[value] ?? 'bg-gray-500/15 text-gray-400 border border-gray-500/25';
  return <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${cls}`}>{value}</span>;
}

export function BeneficioBadge({ value }: { value: string }) {
  const styles: Record<string, { cls: string; label: string }> = {
    'LISTO PARA INDULTO': { cls: 'bg-blue-600/20 text-blue-400', label: 'Listo para Indulto' },
    'EN REVISION': { cls: 'bg-amber-600/20 text-amber-400', label: 'En Revisión' },
    'REQUISITOS COMPLETOS': { cls: 'bg-emerald-600/20 text-emerald-400', label: 'Req. Completos' },
    OBSERVADO: { cls: 'bg-red-600/20 text-red-400', label: 'Observado' },
  };
  const s = styles[value];
  if (!s) return null;
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded ${s.cls}`}>{s.label}</span>;
}

export function NivelRiesgoBadge({ value }: { value: string }) {
  const map: Record<string, string> = {
    ALTO: 'text-red-400 bg-red-500/15 border border-red-500/25',
    MEDIO: 'text-amber-400 bg-amber-500/15 border border-amber-500/25',
    BAJO: 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/25',
  };
  const cls = map[value] ?? 'text-gray-400 bg-gray-500/15 border border-gray-500/25';
  return <span className={`px-2 py-0.5 rounded text-xs font-bold ${cls}`}>{value}</span>;
}
