import { useState } from 'react';
import { Upload, FileText, Download, Eye, Trash2, Clock, CheckCircle, AlertCircle, History } from 'lucide-react';
import { documentos, internos, Documento } from '../data/mockData';

export default function Documentos() {
  const [internoSeleccionado, setInternoSeleccionado] = useState(internos[0].id);
  const [documentoSeleccionado, setDocumentoSeleccionado] = useState<Documento | null>(null);
  const [mostrarVisor, setMostrarVisor] = useState(false);

  const docsDelInterno = documentos.filter(d => d.internoId === internoSeleccionado);
  const internoData = internos.find(i => i.id === internoSeleccionado);

  const getEstadoBadge = (estado: string) => {
    const estilos = {
      'Vigente': 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      'Vencido': 'bg-red-500/20 text-red-400 border border-red-500/30',
      'Pendiente Firma': 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      'Archivado': 'bg-gray-600/20 text-gray-400 border border-gray-600/30',
    };
    return estilos[estado as keyof typeof estilos] || estilos['Vigente'];
  };

  const getIconoEstado = (estado: string) => {
    switch (estado) {
      case 'Vigente':
        return <CheckCircle size={16} className="text-emerald-400" />;
      case 'Vencido':
        return <AlertCircle size={16} className="text-red-400" />;
      case 'Pendiente Firma':
        return <Clock size={16} className="text-amber-400" />;
      case 'Archivado':
        return <FileText size={16} className="text-gray-400" />;
      default:
        return <FileText size={16} />;
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gestión de Documentos</h1>
          <p className="text-sm text-gray-400 mt-1">Archivo digital centralizado de expedientes, certificados y resoluciones judiciales</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <Upload size={15} />
          Cargar Documento
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <p className="text-xs text-gray-500 mb-3 font-semibold uppercase tracking-widest">Seleccionar Interno</p>
          <div className="space-y-1.5">
            {internos.map(i => (
              <button
                key={i.id}
                onClick={() => {
                  setInternoSeleccionado(i.id);
                  setDocumentoSeleccionado(null);
                }}
                className={`w-full text-left text-xs px-3 py-2 rounded-lg border transition-colors ${
                  internoSeleccionado === i.id
                    ? 'bg-blue-600/20 border-blue-500/40 text-blue-400'
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'
                }`}
              >
                <p className="font-medium truncate">{i.nombre}</p>
                <p className="text-xs text-gray-500">{i.id}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-2 bg-gray-900 rounded-xl border border-gray-800 overflow-hidden flex flex-col">
          <div className="border-b border-gray-800 px-5 py-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">Documentos de {internoData?.nombre.split(',')[0]}</h2>
                <p className="text-xs text-gray-500 mt-0.5">{docsDelInterno.length} documento(s) registrado(s)</p>
              </div>
              <div className="flex gap-1">
                <button className="text-xs px-2 py-1 rounded bg-gray-800 border border-gray-700 text-gray-300 hover:text-white transition-colors">
                  Vigentes
                </button>
                <button className="text-xs px-2 py-1 rounded bg-gray-800 border border-gray-700 text-gray-300 hover:text-white transition-colors">
                  Todos
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {docsDelInterno.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <FileText size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No hay documentos registrados</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-800">
                {docsDelInterno.map(doc => (
                  <div
                    key={doc.id}
                    onClick={() => setDocumentoSeleccionado(doc)}
                    className={`p-4 cursor-pointer transition-colors border-l-2 ${
                      documentoSeleccionado?.id === doc.id
                        ? 'bg-gray-800/70 border-blue-500'
                        : 'hover:bg-gray-800/50 border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="mt-1">{getIconoEstado(doc.estado)}</div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-white truncate">{doc.nombre}</p>
                          <p className="text-xs text-gray-500">{doc.tipo}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded whitespace-nowrap ${getEstadoBadge(doc.estado)}`}>
                        {doc.estado}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 ml-7">
                      <span>{doc.institucion}</span>
                      <span>{doc.tamano}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {documentoSeleccionado && (
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-white">{documentoSeleccionado.nombre}</h3>
              <p className="text-sm text-gray-400 mt-0.5">{documentoSeleccionado.descripcion}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setMostrarVisor(!mostrarVisor)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-2 rounded-lg transition-colors"
              >
                <Eye size={14} />
                {mostrarVisor ? 'Cerrar' : 'Ver'}
              </button>
              <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-sm px-3 py-2 rounded-lg transition-colors">
                <Download size={14} />
                Descargar
              </button>
              <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-sm px-3 py-2 rounded-lg transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-5">
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Tipo</p>
              <p className="text-sm font-medium text-white">{documentoSeleccionado.tipo}</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Emitido por</p>
              <p className="text-sm font-medium text-white">{documentoSeleccionado.institucion}</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Ficha Técnica</p>
              <p className="text-sm font-medium text-white font-mono">{documentoSeleccionado.fichaTecnica}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Fecha de Emisión</p>
              <p className="text-sm font-medium text-white">{documentoSeleccionado.fechaEmision}</p>
            </div>
            {documentoSeleccionado.fechaVencimiento && (
              <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
                <p className="text-xs text-gray-500 mb-1">Fecha de Vencimiento</p>
                <p className={`text-sm font-medium ${documentoSeleccionado.estado === 'Vencido' ? 'text-red-400' : 'text-white'}`}>
                  {documentoSeleccionado.fechaVencimiento}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Cargado por</p>
              <p className="text-sm text-gray-300">{documentoSeleccionado.cargadoPor}</p>
              <p className="text-xs text-gray-600 mt-0.5">{documentoSeleccionado.fechaCarga}</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <p className="text-xs text-gray-500 mb-1">Tamaño del Archivo</p>
              <p className="text-sm font-medium text-white">{documentoSeleccionado.tamano}</p>
              <p className={`text-xs mt-1 flex items-center gap-1 ${documentoSeleccionado.firmado ? 'text-emerald-400' : 'text-amber-400'}`}>
                {documentoSeleccionado.firmado ? (
                  <>
                    <CheckCircle size={12} /> Firmado digitalmente
                  </>
                ) : (
                  <>
                    <AlertCircle size={12} /> Sin firma digital
                  </>
                )}
              </p>
            </div>
          </div>

          {mostrarVisor && (
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 mb-5">
              <div className="bg-gray-900 rounded h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FileText size={48} className="mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Vista previa no disponible</p>
                  <p className="text-xs mt-1">Descarga el documento para visualizarlo</p>
                  <p className="text-xs font-mono text-gray-600 mt-2">{documentoSeleccionado.urlArchivo}</p>
                </div>
              </div>
            </div>
          )}

          {documentoSeleccionado.versiones.length > 1 && (
            <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
              <div className="flex items-center gap-2 mb-3">
                <History size={16} className="text-blue-400" />
                <h4 className="text-sm font-semibold text-white">Historial de Versiones</h4>
              </div>
              <div className="space-y-2">
                {documentoSeleccionado.versiones.map((v, i) => (
                  <div key={i} className="flex items-center justify-between text-xs text-gray-400 px-3 py-2 bg-gray-800/50 rounded">
                    <div>
                      <span className="font-medium">v{v.numero}</span> — {v.cambios}
                    </div>
                    <span className="text-gray-600">{v.fecha}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
