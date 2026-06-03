import { useEffect, useState } from 'react';
import { X, Save } from 'lucide-react';
import { Interno } from '../types/database';
import { InternoFormData } from '../services/internosService';

interface InternoFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  interno?: Interno | null;
  onClose: () => void;
  onSave: (data: InternoFormData) => Promise<void>;
}

const emptyForm: InternoFormData = {
  id: '',
  nombre: '',
  ci: '',
  fechaNac: '',
  nacionalidad: 'Boliviana',
  recintoActual: 'Penitenciaría Central El Abra',
  pabellon: '',
  celda: '',
  situacionJuridica: 'Preventivo',
  delitoPrincipal: '',
  fechaIngreso: '',
  condena: 'En proceso',
  nivelRiesgo: 'BAJO',
  huellaBiometrica: false,
  estadoBeneficio: 'EN REVISION',
  expedienteCumplido: 0,
};

export default function InternoFormModal({
  open,
  mode,
  interno,
  onClose,
  onSave,
}: InternoFormModalProps) {
  const [form, setForm] = useState<InternoFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'edit' && interno) {
      setForm({
        id: interno.id,
        nombre: interno.nombre,
        ci: interno.ci,
        fechaNac: interno.fechaNac,
        nacionalidad: interno.nacionalidad,
        recintoActual: interno.recintoActual,
        pabellon: interno.pabellon,
        celda: interno.celda,
        situacionJuridica: interno.situacionJuridica,
        delitoPrincipal: interno.delitoPrincipal,
        fechaIngreso: interno.fechaIngreso,
        condena: interno.condena,
        nivelRiesgo: interno.nivelRiesgo,
        huellaBiometrica: interno.huellaBiometrica,
        estadoBeneficio: interno.estadoBeneficio ?? 'EN REVISION',
        expedienteCumplido: interno.expedienteCumplido,
      });
    } else {
      setForm({
        ...emptyForm,
        id: generarIdInterno(),
      });
    }

    setError('');
  }, [open, mode, interno]);

  if (!open) return null;

  const handleChange = (
    field: keyof InternoFormData,
    value: string | number | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validar = () => {
    if (!form.id.trim()) return 'El ID del interno es obligatorio.';
    if (!form.nombre.trim()) return 'El nombre es obligatorio.';
    if (!form.ci.trim()) return 'El CI es obligatorio.';
    if (!form.recintoActual.trim()) return 'El recinto es obligatorio.';
    if (!form.pabellon.trim()) return 'El pabellón es obligatorio.';
    if (!form.delitoPrincipal.trim()) return 'El delito principal es obligatorio.';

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

      await onSave(form);
      onClose();
    } catch (err) {
      console.error('ERROR FORM INTERNO:', err);
      setError(err instanceof Error ? err.message : 'Error al guardar el interno.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <h2 className="text-xl font-bold text-white">
              {mode === 'create' ? 'Registrar nuevo interno' : 'Editar interno'}
            </h2>
            <p className="text-sm text-gray-500">
              Completa los datos principales del expediente.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-150px)]">
          {error && (
            <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <Input
              label="ID"
              value={form.id}
              disabled={mode === 'edit'}
              onChange={(v) => handleChange('id', v)}
            />

            <Input
              label="Nombre completo"
              value={form.nombre}
              onChange={(v) => handleChange('nombre', v)}
            />

            <Input
              label="CI"
              value={form.ci}
              onChange={(v) => handleChange('ci', v)}
            />

            <Input
              label="Fecha de nacimiento"
              value={form.fechaNac}
              placeholder="14 de Mayo, 1985"
              onChange={(v) => handleChange('fechaNac', v)}
            />

            <Input
              label="Nacionalidad"
              value={form.nacionalidad}
              onChange={(v) => handleChange('nacionalidad', v)}
            />

            <Select
              label="Recinto actual"
              value={form.recintoActual}
              options={[
                'Penitenciaría Central El Abra',
                'San Sebastián',
                'San Sebastián Varones',
                'Centro Femenino San Pablo',
                'Unidad de Máxima Seguridad',
              ]}
              onChange={(v) => handleChange('recintoActual', v)}
            />

            <Input
              label="Pabellón"
              value={form.pabellon}
              onChange={(v) => handleChange('pabellon', v)}
            />

            <Input
              label="Celda"
              value={form.celda}
              onChange={(v) => handleChange('celda', v)}
            />

            <Select
              label="Situación jurídica"
              value={form.situacionJuridica}
              options={['Condenado', 'Preventivo', 'Apelacion']}
              onChange={(v) => handleChange('situacionJuridica', v)}
            />

            <Input
              label="Delito principal"
              value={form.delitoPrincipal}
              onChange={(v) => handleChange('delitoPrincipal', v)}
            />

            <Input
              label="Fecha de ingreso"
              value={form.fechaIngreso}
              placeholder="12 de Enero, 2022"
              onChange={(v) => handleChange('fechaIngreso', v)}
            />

            <Input
              label="Condena"
              value={form.condena}
              placeholder="8 años / En proceso"
              onChange={(v) => handleChange('condena', v)}
            />

            <Select
              label="Nivel de riesgo"
              value={form.nivelRiesgo}
              options={['BAJO', 'MEDIO', 'ALTO']}
              onChange={(v) => handleChange('nivelRiesgo', v)}
            />

            <Select
              label="Estado beneficio"
              value={form.estadoBeneficio}
              options={[
                'LISTO PARA INDULTO',
                'EN REVISION',
                'REQUISITOS COMPLETOS',
                'OBSERVADO',
              ]}
              onChange={(v) => handleChange('estadoBeneficio', v)}
            />

            <Input
              label="Expediente cumplido %"
              type="number"
              value={form.expedienteCumplido.toString()}
              onChange={(v) =>
                handleChange('expedienteCumplido', Number(v))
              }
            />

            <label className="flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-lg px-3 py-3 mt-6">
              <input
                type="checkbox"
                checked={form.huellaBiometrica}
                onChange={(e) =>
                  handleChange('huellaBiometrica', e.target.checked)
                }
                className="w-4 h-4"
              />

              <span className="text-sm text-gray-300">
                Huella biométrica registrada
              </span>
            </label>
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
            {saving ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1.5 block">
        {label}
      </label>

      <input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500 disabled:opacity-60"
      />
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: any) => void;
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1.5 block">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function generarIdInterno() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);

  return `PEN-${year}-${random}`;
}