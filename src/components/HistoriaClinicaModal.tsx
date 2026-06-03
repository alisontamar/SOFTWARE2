import { useEffect, useState } from 'react';
import { X, Save, HeartPulse, Plus, Trash2 } from 'lucide-react';
import { Interno } from '../types/database';
import { HistoriaClinicaFormData } from '../services/internosService';

interface HistoriaClinicaModalProps {
  open: boolean;
  interno: Interno | null;
  onClose: () => void;
  onSave: (
    internoId: string,
    historia: HistoriaClinicaFormData
  ) => Promise<void>;
}

const emptyHistoria: HistoriaClinicaFormData = {
  grupoSanguineo: '',
  alergias: [],
  enfermedades: [],
  ultimaRevision: 'Pendiente',
};

export default function HistoriaClinicaModal({
  open,
  interno,
  onClose,
  onSave,
}: HistoriaClinicaModalProps) {
  const [form, setForm] = useState<HistoriaClinicaFormData>(emptyHistoria);
  const [nuevaAlergia, setNuevaAlergia] = useState('');
  const [nuevaEnfermedad, setNuevaEnfermedad] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (interno) {
      setForm({
        grupoSanguineo: interno.historiaClinica.grupoSanguineo || '',
        alergias: interno.historiaClinica.alergias || [],
        enfermedades: interno.historiaClinica.enfermedades || [],
        ultimaRevision:
          interno.historiaClinica.ultimaRevision || 'Pendiente',
      });
    } else {
      setForm(emptyHistoria);
    }

    setNuevaAlergia('');
    setNuevaEnfermedad('');
    setError('');
  }, [interno, open]);

  if (!open || !interno) return null;

  const handleChange = (
    field: keyof HistoriaClinicaFormData,
    value: string | string[]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const agregarAlergia = () => {
    const value = nuevaAlergia.trim();

    if (!value) return;

    if (form.alergias.includes(value)) {
      setNuevaAlergia('');
      return;
    }

    setForm((prev) => ({
      ...prev,
      alergias: [...prev.alergias, value],
    }));

    setNuevaAlergia('');
  };

  const eliminarAlergia = (index: number) => {
    setForm((prev) => ({
      ...prev,
      alergias: prev.alergias.filter((_, i) => i !== index),
    }));
  };

  const agregarEnfermedad = () => {
    const value = nuevaEnfermedad.trim();

    if (!value) return;

    if (form.enfermedades.includes(value)) {
      setNuevaEnfermedad('');
      return;
    }

    setForm((prev) => ({
      ...prev,
      enfermedades: [...prev.enfermedades, value],
    }));

    setNuevaEnfermedad('');
  };

  const eliminarEnfermedad = (index: number) => {
    setForm((prev) => ({
      ...prev,
      enfermedades: prev.enfermedades.filter((_, i) => i !== index),
    }));
  };

  const validar = () => {
    if (!form.grupoSanguineo.trim()) {
      return 'Debes registrar el grupo sanguíneo.';
    }

    if (!form.ultimaRevision.trim()) {
      return 'Debes registrar la última revisión médica.';
    }

    return '';
  };

  const handleSubmit = async () => {
    try {
      const validationError = validar();

      if (validationError) {
        setError(validationError);
        return;
      }

      setSaving(true);
      setError('');

      await onSave(interno.id, form);
      onClose();
    } catch (err) {
      console.error('ERROR GUARDANDO HISTORIA CLINICA:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Error al guardar historia clínica.'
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
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <HeartPulse size={20} className="text-red-400" />
              Historia Clínica
            </h2>

            <p className="text-sm text-gray-500 mt-1">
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

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">
                Grupo sanguíneo
              </label>

              <select
                value={form.grupoSanguineo}
                onChange={(e) =>
                  handleChange('grupoSanguineo', e.target.value)
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              >
                <option value="">Seleccionar</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">
                Última revisión médica
              </label>

              <input
                type="text"
                value={form.ultimaRevision}
                onChange={(e) =>
                  handleChange('ultimaRevision', e.target.value)
                }
                placeholder="10 de Marzo, 2026"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-white mb-3">
                Alergias
              </h3>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={nuevaAlergia}
                  onChange={(e) => setNuevaAlergia(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      agregarAlergia();
                    }
                  }}
                  placeholder="Ej. Penicilina"
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
                />

                <button
                  onClick={agregarAlergia}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="space-y-2">
                {form.alergias.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Sin alergias registradas.
                  </p>
                ) : (
                  form.alergias.map((item, index) => (
                    <TagItem
                      key={`${item}-${index}`}
                      label={item}
                      color="red"
                      onDelete={() => eliminarAlergia(index)}
                    />
                  ))
                )}
              </div>
            </div>

            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-white mb-3">
                Enfermedades
              </h3>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={nuevaEnfermedad}
                  onChange={(e) => setNuevaEnfermedad(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      agregarEnfermedad();
                    }
                  }}
                  placeholder="Ej. Diabetes Tipo 2"
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
                />

                <button
                  onClick={agregarEnfermedad}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="space-y-2">
                {form.enfermedades.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Sin enfermedades registradas.
                  </p>
                ) : (
                  form.enfermedades.map((item, index) => (
                    <TagItem
                      key={`${item}-${index}`}
                      label={item}
                      color="amber"
                      onDelete={() => eliminarEnfermedad(index)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <p className="text-sm font-semibold text-red-400">
              Registro médico del interno
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Esta información se mostrará dentro del expediente único penitenciario y puede ser actualizada cuando exista una nueva revisión médica.
            </p>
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
            {saving ? 'Guardando...' : 'Guardar historia clínica'}
          </button>
        </div>
      </div>
    </div>
  );
}

function TagItem({
  label,
  color,
  onDelete,
}: {
  label: string;
  color: 'red' | 'amber';
  onDelete: () => void;
}) {
  const colors = {
    red: 'bg-red-500/10 text-red-400 border-red-500/30',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 border rounded-lg px-3 py-2 ${colors[color]}`}
    >
      <span className="text-sm">{label}</span>

      <button
        onClick={onDelete}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}