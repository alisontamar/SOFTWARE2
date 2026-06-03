import { useEffect, useState } from 'react';
import { X, Save, Activity, Plus, Trash2 } from 'lucide-react';
import { Interno } from '../types/database';
import { ConductaFormData } from '../services/internosService';

interface ConductaModalProps {
  open: boolean;
  interno: Interno | null;
  onClose: () => void;
  onSave: (internoId: string, conducta: ConductaFormData) => Promise<void>;
}

const emptyConducta: ConductaFormData = {
  calificacion: 'Regular',
  incidentes: 0,
  actividadesReinsercion: [],
};

export default function ConductaModal({
  open,
  interno,
  onClose,
  onSave,
}: ConductaModalProps) {
  const [form, setForm] = useState<ConductaFormData>(emptyConducta);
  const [nuevaActividad, setNuevaActividad] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (interno) {
      setForm({
        calificacion: interno.conducta.calificacion || 'Regular',
        incidentes: interno.conducta.incidentes || 0,
        actividadesReinsercion:
          interno.conducta.actividadesReinsercion || [],
      });
    } else {
      setForm(emptyConducta);
    }

    setNuevaActividad('');
    setError('');
  }, [interno, open]);

  if (!open || !interno) return null;

  const handleChange = (
    field: keyof ConductaFormData,
    value: string | number | string[]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const agregarActividad = () => {
    const value = nuevaActividad.trim();

    if (!value) return;

    if (form.actividadesReinsercion.includes(value)) {
      setNuevaActividad('');
      return;
    }

    setForm((prev) => ({
      ...prev,
      actividadesReinsercion: [...prev.actividadesReinsercion, value],
    }));

    setNuevaActividad('');
  };

  const eliminarActividad = (index: number) => {
    setForm((prev) => ({
      ...prev,
      actividadesReinsercion: prev.actividadesReinsercion.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const validar = () => {
    if (!form.calificacion) {
      return 'Debes seleccionar una calificación de conducta.';
    }

    if (form.incidentes < 0) {
      return 'Los incidentes no pueden ser negativos.';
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
      console.error('ERROR GUARDANDO CONDUCTA:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Error al guardar conducta del interno.'
      );
    } finally {
      setSaving(false);
    }
  };

  const colorConducta = {
    'Muy Buena': 'emerald',
    Buena: 'blue',
    Regular: 'amber',
    Mala: 'red',
  }[form.calificacion];

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity size={20} className="text-blue-400" />
              Conducta y Reinserción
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

          <div className="grid grid-cols-3 gap-4 mb-6">
            <InfoBox
              label="Calificación actual"
              value={form.calificacion}
              color={colorConducta as 'blue' | 'emerald' | 'amber' | 'red'}
            />

            <InfoBox
              label="Incidentes registrados"
              value={form.incidentes.toString()}
              color={form.incidentes === 0 ? 'emerald' : form.incidentes <= 2 ? 'amber' : 'red'}
            />

            <InfoBox
              label="Actividades registradas"
              value={form.actividadesReinsercion.length.toString()}
              color="blue"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">
                Calificación de conducta
              </label>

              <select
                value={form.calificacion}
                onChange={(e) =>
                  handleChange(
                    'calificacion',
                    e.target.value as ConductaFormData['calificacion']
                  )
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Muy Buena">Muy Buena</option>
                <option value="Buena">Buena</option>
                <option value="Regular">Regular</option>
                <option value="Mala">Mala</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">
                Número de incidentes
              </label>

              <input
                type="number"
                min={0}
                value={form.incidentes}
                onChange={(e) =>
                  handleChange(
                    'incidentes',
                    Math.max(0, Number(e.target.value))
                  )
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">
              Actividades de reinserción
            </h3>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={nuevaActividad}
                onChange={(e) => setNuevaActividad(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    agregarActividad();
                  }
                }}
                placeholder="Ej. Talleres de carpintería"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />

              <button
                onClick={agregarActividad}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="space-y-2">
              {form.actividadesReinsercion.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Sin actividades de reinserción registradas.
                </p>
              ) : (
                form.actividadesReinsercion.map((item, index) => (
                  <TagItem
                    key={`${item}-${index}`}
                    label={item}
                    onDelete={() => eliminarActividad(index)}
                  />
                ))
              )}
            </div>
          </div>

          <div className="mt-5 bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
            <p className="text-sm font-semibold text-blue-400">
              Registro de conducta
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Esta información se mostrará dentro del expediente único penitenciario y servirá para evaluar beneficios legales y procesos de reinserción.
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
            {saving ? 'Guardando...' : 'Guardar conducta'}
          </button>
        </div>
      </div>
    </div>
  );
}

function TagItem({
  label,
  onDelete,
}: {
  label: string;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border rounded-lg px-3 py-2 bg-blue-500/10 text-blue-400 border-blue-500/30">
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