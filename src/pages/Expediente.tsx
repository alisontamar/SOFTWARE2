import { useEffect, useRef, useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
  ArrowLeft,
  User,
  Shield,
  FileText,
  HeartPulse,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Fingerprint,
  Building2,
  Calendar,
  Scale,
  Download,
  Printer,
  Pencil,
} from 'lucide-react';
import { Interno } from '../types/database';
import HistoriaClinicaModal from '../components/HistoriaClinicaModal';
import ConductaModal from '../components/ConductaModal';
import {
  HistoriaClinicaFormData,
  updateHistoriaClinicaInterno,
  ConductaFormData,
  updateConductaInterno,
} from '../services/internosService';

interface ExpedienteProps {
  selected: Interno | null;
  onBack: () => void;
}

export default function Expediente({
  selected,
  onBack,
}: ExpedienteProps) {
  const [internoActual, setInternoActual] = useState<Interno | null>(selected);
  const [historiaOpen, setHistoriaOpen] = useState(false);
  const [conductaOpen, setConductaOpen] = useState(false);
  const expedienteRef = useRef<HTMLDivElement>(null);
  const [exportandoPDF, setExportandoPDF] = useState(false);

  useEffect(() => {
    setInternoActual(selected);
  }, [selected]);

  const exportarPDF = async () => {
    if (!expedienteRef.current) return;

    try {
      setExportandoPDF(true);

      const canvas = await html2canvas(expedienteRef.current, {
        scale: 2,
        backgroundColor: '#030712',
        useCORS: true,
      });

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const nombreArchivo = `expediente-${interno.id}.pdf`;
      pdf.save(nombreArchivo);
    } catch (error) {
      console.error('Error exportando PDF:', error);
      alert('No se pudo exportar el expediente a PDF.');
    } finally {
      setExportandoPDF(false);
    }
  };

  if (!internoActual) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
        <div className="w-14 h-14 rounded-xl bg-gray-800 flex items-center justify-center mx-auto mb-4">
          <FileText size={24} className="text-gray-500" />
        </div>

        <h1 className="text-xl font-bold text-white">
          No hay expediente seleccionado
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Selecciona un interno desde el listado general o desde beneficios legales para visualizar su expediente.
        </p>

        <button
          onClick={onBack}
          className="mt-5 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <ArrowLeft size={15} />
          Volver al listado
        </button>
      </div>
    );
  }

  const interno = internoActual;
  const requisitos = interno.requisitos;
  const historia = interno.historiaClinica;
  const conducta = interno.conducta;

  const guardarHistoriaClinica = async (
    internoId: string,
    historiaActualizada: HistoriaClinicaFormData
  ) => {
    await updateHistoriaClinicaInterno(internoId, historiaActualizada);

    setInternoActual((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        historiaClinica: {
          grupoSanguineo: historiaActualizada.grupoSanguineo,
          alergias: historiaActualizada.alergias,
          enfermedades: historiaActualizada.enfermedades,
          ultimaRevision: historiaActualizada.ultimaRevision,
        },
      };
    });
  };

  const guardarConducta = async (
    internoId: string,
    conductaActualizada: ConductaFormData
  ) => {
    await updateConductaInterno(internoId, conductaActualizada);

    setInternoActual((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        conducta: {
          calificacion: conductaActualizada.calificacion,
          incidentes: conductaActualizada.incidentes,
          actividadesReinsercion:
            conductaActualizada.actividadesReinsercion,
        },
      };
    });
  };

  const requisitosItems = [
    {
      label: 'Sentencia ejecutoriada',
      value: requisitos.sentenciaEjecutoriada,
    },
    {
      label: 'Conducta buena',
      value: requisitos.conductaBuena,
    },
    {
      label: 'Pena cumplida mínima',
      value: requisitos.porcentajePenaCumplida >= 50,
      extra: `${requisitos.porcentajePenaCumplida}%`,
    },
    {
      label: 'Certificado REJAP',
      value: requisitos.certificadoREJAP,
    },
    {
      label: 'Evaluación psicológica',
      value: requisitos.evaluacionPsicologica,
    },
    {
      label: 'Trabajo comunitario',
      value: requisitos.trabajoComunitario,
    },
    {
      label: 'Educación continua',
      value: requisitos.educacionContinua,
    },
    {
      label: 'Certificado de salud',
      value: requisitos.certificadoSalud,
    },
    {
      label: 'Certificado de domicilio',
      value: requisitos.certificadoDomicilio,
    },
    {
      label: 'Sin deuda por daños',
      value: requisitos.sinDeudaDanos,
    },
  ];

  const riesgoStyle = {
    BAJO: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    MEDIO: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    ALTO: 'bg-red-500/15 text-red-400 border-red-500/30',
  };

  const estadoStyle: Record<string, string> = {
    'LISTO PARA INDULTO':
      'bg-blue-500/15 text-blue-400 border-blue-500/30',
    'REQUISITOS COMPLETOS':
      'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    'EN REVISION':
      'bg-amber-500/15 text-amber-400 border-amber-500/30',
    OBSERVADO:
      'bg-red-500/15 text-red-400 border-red-500/30',
  };

  return (
    <>
      <HistoriaClinicaModal
        open={historiaOpen}
        interno={interno}
        onClose={() => setHistoriaOpen(false)}
        onSave={guardarHistoriaClinica}
      />

      <ConductaModal
        open={conductaOpen}
        interno={interno}
        onClose={() => setConductaOpen(false)}
        onSave={guardarConducta}
      />

      <div ref={expedienteRef} className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-3"
            >
              <ArrowLeft size={15} />
              Volver
            </button>

            <h1 className="text-2xl font-bold text-white">
              Expediente Único Penitenciario
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              Consulta integral de datos personales, jurídicos, médicos, conductuales y requisitos legales del interno.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <Printer size={15} />
              Imprimir
            </button>

            <button
              onClick={exportarPDF}
              disabled={exportandoPDF}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-60"
            >
              <Download size={15} />
              {exportandoPDF ? 'Exportando...' : 'Exportar PDF'}
            </button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center text-2xl font-bold text-white">
                {obtenerIniciales(interno.nombre)}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold text-white">
                    {interno.nombre}
                  </h2>

                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                      riesgoStyle[interno.nivelRiesgo]
                    }`}
                  >
                    Riesgo {interno.nivelRiesgo}
                  </span>
                </div>

                <p className="text-sm text-gray-400 mt-1">
                  ID: {interno.id} · CI: {interno.ci}
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {interno.estadoBeneficio && (
                    <span
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                        estadoStyle[interno.estadoBeneficio] ||
                        'bg-gray-800 text-gray-300 border-gray-700'
                      }`}
                    >
                      {interno.estadoBeneficio}
                    </span>
                  )}

                  <span className="text-xs font-bold px-3 py-1.5 rounded-lg border bg-gray-800 text-gray-300 border-gray-700">
                    {interno.situacionJuridica}
                  </span>

                  <span
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                      interno.huellaBiometrica
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                        : 'bg-red-500/15 text-red-400 border-red-500/30'
                    }`}
                  >
                    {interno.huellaBiometrica
                      ? 'Huella registrada'
                      : 'Huella pendiente'}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-72">
              <div className="flex justify-between items-center mb-2">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                  Expediente completado
                </p>
                <p className="text-sm font-bold text-white">
                  {interno.expedienteCumplido}%
                </p>
              </div>

              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    interno.expedienteCumplido >= 80
                      ? 'bg-emerald-500'
                      : interno.expedienteCumplido >= 50
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${interno.expedienteCumplido}%` }}
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Este porcentaje se calcula según requisitos legales completados.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <MiniStat
            icon={<Building2 size={18} />}
            label="Recinto actual"
            value={interno.recintoActual}
            color="blue"
          />

          <MiniStat
            icon={<Scale size={18} />}
            label="Situación jurídica"
            value={interno.situacionJuridica}
            color="amber"
          />

          <MiniStat
            icon={<Calendar size={18} />}
            label="Fecha de ingreso"
            value={interno.fechaIngreso}
            color="emerald"
          />

          <MiniStat
            icon={<Fingerprint size={18} />}
            label="Biometría"
            value={interno.huellaBiometrica ? 'Registrada' : 'Pendiente'}
            color={interno.huellaBiometrica ? 'emerald' : 'red'}
          />
        </div>

        <div className="grid grid-cols-3 gap-5">
          <SectionCard
            title="Datos Personales"
            icon={<User size={17} className="text-blue-400" />}
            className="col-span-1"
          >
            <InfoRow label="Nombre completo" value={interno.nombre} />
            <InfoRow label="CI" value={interno.ci} />
            <InfoRow label="Fecha de nacimiento" value={interno.fechaNac} />
            <InfoRow label="Nacionalidad" value={interno.nacionalidad} />
          </SectionCard>

          <SectionCard
            title="Información Penitenciaria"
            icon={<Shield size={17} className="text-emerald-400" />}
            className="col-span-1"
          >
            <InfoRow label="Recinto" value={interno.recintoActual} />
            <InfoRow label="Pabellón" value={interno.pabellon} />
            <InfoRow label="Celda" value={interno.celda} />
            <InfoRow label="Nivel de riesgo" value={interno.nivelRiesgo} />
          </SectionCard>

          <SectionCard
            title="Situación Jurídica"
            icon={<Scale size={17} className="text-amber-400" />}
            className="col-span-1"
          >
            <InfoRow label="Situación" value={interno.situacionJuridica} />
            <InfoRow label="Delito principal" value={interno.delitoPrincipal} />
            <InfoRow label="Condena" value={interno.condena} />
            <InfoRow label="Fecha ingreso" value={interno.fechaIngreso} />
          </SectionCard>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <SectionCard
            title="Requisitos Legales"
            icon={<CheckCircle size={17} className="text-emerald-400" />}
            className="col-span-2"
          >
            <div className="grid grid-cols-2 gap-3">
              {requisitosItems.map((item) => (
                <RequirementItem
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  extra={item.extra}
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Resumen del Beneficio"
            icon={<AlertTriangle size={17} className="text-amber-400" />}
            className="col-span-1"
          >
            <div className="space-y-4">
              <div
                className={`rounded-xl border p-4 ${
                  estadoStyle[interno.estadoBeneficio || ''] ||
                  'bg-gray-800 border-gray-700 text-gray-300'
                }`}
              >
                <p className="text-xs text-gray-400">Estado actual</p>
                <p className="text-lg font-bold mt-1">
                  {interno.estadoBeneficio || 'Sin estado'}
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4">
                <p className="text-xs text-gray-400">
                  Porcentaje de pena cumplida
                </p>
                <p className="text-2xl font-bold text-white mt-1">
                  {requisitos.porcentajePenaCumplida}%
                </p>

                <div className="h-2 bg-gray-900 rounded-full overflow-hidden mt-3">
                  <div
                    className={`h-full rounded-full ${
                      requisitos.porcentajePenaCumplida >= 50
                        ? 'bg-emerald-500'
                        : 'bg-red-500'
                    }`}
                    style={{
                      width: `${Math.min(
                        requisitos.porcentajePenaCumplida,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <SectionCard
            title="Historia Clínica"
            icon={<HeartPulse size={17} className="text-red-400" />}
            className="col-span-1"
            action={
              <button
                onClick={() => setHistoriaOpen(true)}
                className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                <Pencil size={13} />
                Editar
              </button>
            }
          >
            <InfoRow
              label="Grupo sanguíneo"
              value={historia.grupoSanguineo || 'No registrado'}
            />

            <InfoRow
              label="Última revisión"
              value={historia.ultimaRevision || 'Pendiente'}
            />

            <TagList
              label="Alergias"
              items={historia.alergias}
              emptyText="Sin alergias registradas"
              color="red"
            />

            <TagList
              label="Enfermedades"
              items={historia.enfermedades}
              emptyText="Sin enfermedades registradas"
              color="amber"
            />
          </SectionCard>

          <SectionCard
            title="Conducta y Reinserción"
            icon={<Activity size={17} className="text-blue-400" />}
            className="col-span-1"
            action={
              <button
                onClick={() => setConductaOpen(true)}
                className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Pencil size={13} />
                Editar
              </button>
            }
          >
            <InfoRow label="Calificación" value={conducta.calificacion} />

            <InfoRow
              label="Incidentes registrados"
              value={conducta.incidentes.toString()}
            />

            <TagList
              label="Actividades de reinserción"
              items={conducta.actividadesReinsercion}
              emptyText="Sin actividades registradas"
              color="blue"
            />
          </SectionCard>
        </div>
      </div>
    </>
  );
}

function SectionCard({
  title,
  icon,
  children,
  className = '',
  action,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <section
      className={`bg-gray-900 rounded-xl border border-gray-800 p-5 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          {icon}
          {title}
        </h3>

        {action}
      </div>

      <div className="space-y-3">{children}</div>
    </section>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-gray-800 pb-2 last:border-b-0 last:pb-0">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm text-gray-200 text-right font-medium">
        {value || 'No registrado'}
      </p>
    </div>
  );
}

function RequirementItem({
  label,
  value,
  extra,
}: {
  label: string;
  value: boolean;
  extra?: string;
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-lg border p-3 ${
        value
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-red-500/10 border-red-500/30'
      }`}
    >
      {value ? (
        <CheckCircle
          size={16}
          className="text-emerald-400 mt-0.5 flex-shrink-0"
        />
      ) : (
        <XCircle
          size={16}
          className="text-red-400 mt-0.5 flex-shrink-0"
        />
      )}

      <div>
        <p
          className={`text-sm font-medium ${
            value ? 'text-emerald-400' : 'text-red-400'
          }`}
        >
          {label}
        </p>

        {extra && (
          <p className="text-xs text-gray-500 mt-0.5">
            Valor actual: {extra}
          </p>
        )}
      </div>
    </div>
  );
}

function MiniStat({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
      <div className={`inline-flex p-2 rounded-lg border ${colors[color]}`}>
        {icon}
      </div>

      <p className="text-xs text-gray-500 mt-3">{label}</p>
      <p className="text-sm text-white font-semibold mt-1 truncate">
        {value || 'No registrado'}
      </p>
    </div>
  );
}

function TagList({
  label,
  items,
  emptyText,
  color,
}: {
  label: string;
  items: string[];
  emptyText: string;
  color: 'blue' | 'red' | 'amber';
}) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  return (
    <div>
      <p className="text-xs text-gray-500 mb-2">{label}</p>

      {items && items.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className={`text-xs px-2.5 py-1 rounded-full border ${colors[color]}`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400">{emptyText}</p>
      )}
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