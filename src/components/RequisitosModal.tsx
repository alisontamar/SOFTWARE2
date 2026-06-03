import { useEffect, useState } from 'react';
import { X, Save, CheckCircle, AlertTriangle } from 'lucide-react';
import { Interno } from '../types/database';
import {
  calcularEstadoBeneficio,
  calcularPorcentajeExpediente,
  RequisitosFormData,
} from '../services/internosService';

interface RequisitosModalProps {
  open: boolean;
  interno: Interno | null;
  onClose: () => void;
  onSave: (internoId: string, requisitos: RequisitosFormData) => Promise<void>;
}

const emptyRequisitos: RequisitosFormData = {
  sentenciaEjecutoriada: false,
  conductaBuena: false,
  porcentajePenaCumplida: 0,
  certificadoREJAP: false,
  evaluacionPsicologica: false,
  trabajoComunitario: false,
  educacionContinua: false,
  certificadoSalud: false,
  certificadoDomicilio: false,
  sinDeudaDanos: false,
};

export default function RequisitosModal({
  open,
  interno,
  onClose,
  onSave,
}: RequisitosModalProps) {
  const [form, setForm] = useState<RequisitosFormData>(emptyRequisitos);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (interno) {
      setForm({
        sentenciaEjecutoriada: interno.requisitos.sentenciaEjecutoriada,
        conductaBuena: interno.requisitos.conductaBuena,
        porcentajePenaCumplida: interno.requisitos.porcentajePenaCumplida,
        certificadoREJAP: interno.requisitos.certificadoREJAP,
        evaluacionPsicologica: interno.requisitos.evaluacionPsicologica,
        trabajoComunitario: interno.requisitos.trabajoComunitario,
        educacionContinua: interno.requisitos.educacionContinua,
        certificadoSalud: interno.requisitos.certificadoSalud,
        certificadoDomicilio: interno.requisitos.certificadoDomicilio,
        sinDeudaDanos: interno.requisitos.sinDeudaDanos,
      });
    } else {
      setForm(emptyRequisitos);
    }

    setError('');
  }, [interno, open]);

  if (!open || !interno) return null;

  const nuevoEstado = calcularEstadoBeneficio(form);
  const porcentajeExpediente = calcularPorcentajeExpediente(form);

  const handleCheck = (field: keyof RequisitosFormData, value: boolean) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePorcentaje = (value: string) => {
    const numberValue = Number(value);

    setForm((prev) => ({
      ...prev,
      porcentajePenaCumplida: Number.isNaN(numberValue)
        ? 0
        : Math.min(Math.max(numberValue, 0), 100),
    }));
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);
      setError('');

      await onSave(interno.id, form);
      onClose();
    } catch (err) {
      console.error('ERROR GUARDANDO REQUISITOS:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Error al guardar los requisitos.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <h2 className="text-xl font-bold text-white">
              Gestión de Requisitos Legales
            </h2>
            <p className="text-sm text-gray-500">
              {interno.nombre} — {interno.id}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-155px)]">
          {error && (
            <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 mb-6">
            <InfoBox
              label="Estado calculado"
              value={nuevoEstado}
              color={
                nuevoEstado === 'LISTO PARA INDULTO'
                  ? 'blue'
                  : nuevoEstado === 'REQUISITOS COMPLETOS'
                  ? 'emerald'
                  : nuevoEstado === 'EN REVISION'
                  ? 'amber'
                  : 'red'
              }
            />

            <InfoBox
              label="Expediente completado"
              value={`${porcentajeExpediente}%`}
              color="emerald"
            />

            <InfoBox
              label="Pena cumplida"
              value={`${form.porcentajePenaCumplida}%`}
              color={form.porcentajePenaCumplida >= 50 ? 'emerald' : 'red'}
            />
          </div>

          <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4 mb-5">
            <label className="text-xs text-gray-500 mb-1.5 block">
              Porcentaje de pena cumplida
            </label>

            <input
              type="number"
              min={0}
              max={100}
              value={form.porcentajePenaCumplida}
              onChange={(e) => handlePorcentaje(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
            />

            <div className="mt-3 h-2 bg-gray-900 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  form.porcentajePenaCumplida >= 50
                    ? 'bg-emerald-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${form.porcentajePenaCumplida}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <CheckItem
              label="Sentencia ejecutoriada"
              description="El interno cuenta con sentencia firme."
              checked={form.sentenciaEjecutoriada}
              onChange={(v) => handleCheck('sentenciaEjecutoriada', v)}
            />

            <CheckItem
              label="Conducta buena"
              description="Registra conducta buena o muy buena."
              checked={form.conductaBuena}
              onChange={(v) => handleCheck('conductaBuena', v)}
            />

            <CheckItem
              label="Certificado REJAP vigente"
              description="Cuenta con certificado actualizado."
              checked={form.certificadoREJAP}
              onChange={(v) => handleCheck('certificadoREJAP', v)}
            />

            <CheckItem
              label="Evaluación psicológica"
              description="Tiene evaluación psicológica aprobada."
              checked={form.evaluacionPsicologica}
              onChange={(v) => handleCheck('evaluacionPsicologica', v)}
            />

            <CheckItem
              label="Trabajo comunitario"
              description="Cumplió actividades de reinserción o trabajo."
              checked={form.trabajoComunitario}
              onChange={(v) => handleCheck('trabajoComunitario', v)}
            />

            <CheckItem
              label="Educación continua"
              description="Participó en programas educativos."
              checked={form.educacionContinua}
              onChange={(v) => handleCheck('educacionContinua', v)}
            />

            <CheckItem
              label="Certificado de salud"
              description="Cuenta con revisión médica vigente."
              checked={form.certificadoSalud}
              onChange={(v) => handleCheck('certificadoSalud', v)}
            />

            <CheckItem
              label="Certificado de domicilio"
              description="Tiene domicilio verificado para beneficio."
              checked={form.certificadoDomicilio}
              onChange={(v) => handleCheck('certificadoDomicilio', v)}
            />

            <CheckItem
              label="Sin deuda por daños"
              description="No registra deuda pendiente por reparación."
              checked={form.sinDeudaDanos}
              onChange={(v) => handleCheck('sinDeudaDanos', v)}
            />
          </div>

          <div className="mt-5 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3">
            <AlertTriangle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />

            <div>
              <p className="text-sm font-semibold text-amber-400">
                Cálculo automático
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Al guardar, el sistema actualizará automáticamente el estado del beneficio y el porcentaje del expediente del interno.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-800">
          <button
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm transition-colors"
          >
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm transition-colors disabled:opacity-60"
          >
            <Save size={15} />
            {saving ? 'Guardando...' : 'Guardar requisitos'}
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckItem({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label
      className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
        checked
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 w-4 h-4"
      />

      <div>
        <div className="flex items-center gap-2">
          <p
            className={`text-sm font-semibold ${
              checked ? 'text-emerald-400' : 'text-gray-200'
            }`}
          >
            {label}
          </p>

          {checked && <CheckCircle size={14} className="text-emerald-400" />}
        </div>

        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>
    </label>
  );
}

function InfoBox({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const colors = {
    blue: 'text-blue-400 border-blue-500/20 bg-blue-500/10',
    emerald: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
    amber: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
    red: 'text-red-400 border-red-500/20 bg-red-500/10',
  };

  return (
    <div className={`border rounded-xl p-4 ${colors[color]}`}>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-lg font-bold mt-1">{value}</p>
    </div>
  );
}