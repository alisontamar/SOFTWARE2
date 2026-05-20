export type SituacionJuridica = 'Condenado' | 'Preventivo' | 'Apelacion';
export type EstadoBeneficio = 'LISTO PARA INDULTO' | 'EN REVISION' | 'REQUISITOS COMPLETOS' | 'OBSERVADO';
export type NivelRiesgo = 'BAJO' | 'MEDIO' | 'ALTO';

export interface Interno {
  id: string;
  nombre: string;
  ci: string;
  fechaNac: string;
  nacionalidad: string;
  recintoActual: string;
  pabellon: string;
  celda: string;
  situacionJuridica: SituacionJuridica;
  delitoPrincipal: string;
  fechaIngreso: string;
  condena: string;
  nivelRiesgo: NivelRiesgo;
  huellaBiometrica: boolean;
  estadoBeneficio?: EstadoBeneficio;
  requisitos: {
    sentenciaEjecutoriada: boolean;
    conductaBuena: boolean;
    porcentajePenaCumplida: number;
    certificadoREJAP: boolean;
    evaluacionPsicologica: boolean;
    trabajoComunitario: boolean;
    educacionContinua: boolean;
    certificadoSalud: boolean;
    certificadoDomicilio: boolean;
    sinDeudaDanos: boolean;
  };
  historiaClinica: {
    grupoSanguineo: string;
    alergias: string[];
    enfermedades: string[];
    ultimaRevision: string;
  };
  conducta: {
    calificacion: 'Muy Buena' | 'Buena' | 'Regular' | 'Mala';
    incidentes: number;
    actividadesReinsercion: string[];
  };
  expedienteCumplido: number;
}

export const internos: Interno[] = [
  {
    id: 'PEN-2023-0492',
    nombre: 'García Mendoza, Carlos',
    ci: '1.234.567-8',
    fechaNac: '14 de Mayo, 1985',
    nacionalidad: 'Boliviana',
    recintoActual: 'Penitenciaría Central El Abra',
    pabellon: 'B',
    celda: 'C-12',
    situacionJuridica: 'Condenado',
    delitoPrincipal: 'Robo con agravantes',
    fechaIngreso: '12 de Enero, 2022',
    condena: '8 años',
    nivelRiesgo: 'MEDIO',
    huellaBiometrica: true,
    estadoBeneficio: 'LISTO PARA INDULTO',
    requisitos: {
      sentenciaEjecutoriada: true,
      conductaBuena: true,
      porcentajePenaCumplida: 52,
      certificadoREJAP: true,
      evaluacionPsicologica: true,
      trabajoComunitario: true,
      educacionContinua: true,
      certificadoSalud: true,
      certificadoDomicilio: true,
      sinDeudaDanos: true,
    },
    historiaClinica: {
      grupoSanguineo: 'O+',
      alergias: ['Penicilina'],
      enfermedades: ['Hipertensión leve'],
      ultimaRevision: '10 de Marzo, 2026',
    },
    conducta: {
      calificacion: 'Muy Buena',
      incidentes: 0,
      actividadesReinsercion: ['Talleres de carpintería', 'Educación primaria'],
    },
    expedienteCumplido: 95,
  },
  {
    id: 'PEN-2022-1185',
    nombre: 'Mamani Choque, Roberto',
    ci: '2.345.678-9',
    fechaNac: '03 de Agosto, 1979',
    nacionalidad: 'Boliviana',
    recintoActual: 'San Sebastián',
    pabellon: 'D',
    celda: 'A-07',
    situacionJuridica: 'Condenado',
    delitoPrincipal: 'Tráfico de sustancias controladas',
    fechaIngreso: '28 de Junio, 2021',
    condena: '12 años',
    nivelRiesgo: 'ALTO',
    huellaBiometrica: true,
    estadoBeneficio: 'EN REVISION',
    requisitos: {
      sentenciaEjecutoriada: true,
      conductaBuena: true,
      porcentajePenaCumplida: 41,
      certificadoREJAP: false,
      evaluacionPsicologica: true,
      trabajoComunitario: false,
      educacionContinua: true,
      certificadoSalud: true,
      certificadoDomicilio: true,
      sinDeudaDanos: true,
    },
    historiaClinica: {
      grupoSanguineo: 'A+',
      alergias: [],
      enfermedades: ['Diabetes Tipo 2'],
      ultimaRevision: '15 de Febrero, 2026',
    },
    conducta: {
      calificacion: 'Buena',
      incidentes: 2,
      actividadesReinsercion: ['Educación secundaria'],
    },
    expedienteCumplido: 70,
  },
  {
    id: 'PEN-2023-0155',
    nombre: 'López Ruiz, Elena',
    ci: '3.456.789-0',
    fechaNac: '22 de Noviembre, 1990',
    nacionalidad: 'Boliviana',
    recintoActual: 'Centro Femenino San Pablo',
    pabellon: 'F',
    celda: 'B-03',
    situacionJuridica: 'Preventivo',
    delitoPrincipal: 'Estafa agravada',
    fechaIngreso: '05 de Marzo, 2023',
    condena: 'En proceso',
    nivelRiesgo: 'BAJO',
    huellaBiometrica: true,
    estadoBeneficio: 'EN REVISION',
    requisitos: {
      sentenciaEjecutoriada: false,
      conductaBuena: true,
      porcentajePenaCumplida: 0,
      certificadoREJAP: false,
      evaluacionPsicologica: false,
      trabajoComunitario: false,
      educacionContinua: true,
      certificadoSalud: false,
      certificadoDomicilio: true,
      sinDeudaDanos: true,
    },
    historiaClinica: {
      grupoSanguineo: 'B+',
      alergias: ['Ibuprofeno'],
      enfermedades: [],
      ultimaRevision: '01 de Abril, 2026',
    },
    conducta: {
      calificacion: 'Buena',
      incidentes: 0,
      actividadesReinsercion: ['Talleres de costura', 'Educación universitaria'],
    },
    expedienteCumplido: 55,
  },
  {
    id: 'PEN-2021-0882',
    nombre: 'Salas Flores, Jorge',
    ci: '4.567.890-1',
    fechaNac: '08 de Febrero, 1975',
    nacionalidad: 'Boliviana',
    recintoActual: 'Penitenciaría Central El Abra',
    pabellon: 'A',
    celda: 'D-21',
    situacionJuridica: 'Condenado',
    delitoPrincipal: 'Homicidio',
    fechaIngreso: '17 de Septiembre, 2019',
    condena: '15 años',
    nivelRiesgo: 'ALTO',
    huellaBiometrica: true,
    estadoBeneficio: 'REQUISITOS COMPLETOS',
    requisitos: {
      sentenciaEjecutoriada: true,
      conductaBuena: true,
      porcentajePenaCumplida: 65,
      certificadoREJAP: true,
      evaluacionPsicologica: true,
      trabajoComunitario: true,
      educacionContinua: true,
      certificadoSalud: true,
      certificadoDomicilio: true,
      sinDeudaDanos: true,
    },
    historiaClinica: {
      grupoSanguineo: 'AB-',
      alergias: [],
      enfermedades: ['Hipertensión', 'Artritis'],
      ultimaRevision: '20 de Marzo, 2026',
    },
    conducta: {
      calificacion: 'Muy Buena',
      incidentes: 1,
      actividadesReinsercion: ['Talleres de electricidad', 'Trabajo comunitario interno', 'Educación continua'],
    },
    expedienteCumplido: 85,
  },
  {
    id: 'PEN-2024-0301',
    nombre: 'Quispe Torrez, Ana Belén',
    ci: '5.678.901-2',
    fechaNac: '14 de Julio, 1995',
    nacionalidad: 'Boliviana',
    recintoActual: 'Centro Femenino San Pablo',
    pabellon: 'C',
    celda: 'A-11',
    situacionJuridica: 'Preventivo',
    delitoPrincipal: 'Hurto calificado',
    fechaIngreso: '02 de Enero, 2024',
    condena: 'En proceso',
    nivelRiesgo: 'BAJO',
    huellaBiometrica: false,
    estadoBeneficio: 'OBSERVADO',
    requisitos: {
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
    },
    historiaClinica: {
      grupoSanguineo: 'O-',
      alergias: [],
      enfermedades: [],
      ultimaRevision: 'Pendiente',
    },
    conducta: {
      calificacion: 'Regular',
      incidentes: 3,
      actividadesReinsercion: [],
    },
    expedienteCumplido: 30,
  },
  {
    id: 'PEN-2020-0567',
    nombre: 'Méndez Vargas, Ricardo',
    ci: '6.789.012-3',
    fechaNac: '29 de Marzo, 1968',
    nacionalidad: 'Boliviana',
    recintoActual: 'Unidad de Máxima Seguridad',
    pabellon: 'E',
    celda: 'F-01',
    situacionJuridica: 'Condenado',
    delitoPrincipal: 'Crimen organizado',
    fechaIngreso: '11 de Abril, 2018',
    condena: '20 años',
    nivelRiesgo: 'ALTO',
    huellaBiometrica: true,
    estadoBeneficio: 'EN REVISION',
    requisitos: {
      sentenciaEjecutoriada: true,
      conductaBuena: false,
      porcentajePenaCumplida: 40,
      certificadoREJAP: true,
      evaluacionPsicologica: true,
      trabajoComunitario: false,
      educacionContinua: false,
      certificadoSalud: true,
      certificadoDomicilio: true,
      sinDeudaDanos: false,
    },
    historiaClinica: {
      grupoSanguineo: 'A-',
      alergias: ['Sulfonamidas'],
      enfermedades: ['Cardiopatía isquémica', 'Dislipidemia'],
      ultimaRevision: '05 de Abril, 2026',
    },
    conducta: {
      calificacion: 'Regular',
      incidentes: 5,
      actividadesReinsercion: ['Educación primaria'],
    },
    expedienteCumplido: 60,
  },
];

export const recintos = [
  { nombre: 'Penitenciaría Central El Abra', capacidad: 400, poblacion: 1850 },
  { nombre: 'San Sebastián Varones', capacidad: 300, poblacion: 1420 },
  { nombre: 'Centro Femenino San Pablo', capacidad: 120, poblacion: 380 },
  { nombre: 'Unidad de Máxima Seguridad', capacidad: 80, poblacion: 145 },
];

export const alertasRecientes = [
  { tipo: 'INDULTO', mensaje: 'García Mendoza cumple requisitos para indulto', fecha: 'Hoy, 08:15', urgencia: 'alta' },
  { tipo: 'CONDENA', mensaje: 'Salas Flores completa 2/3 de condena en 30 días', fecha: 'Hoy, 09:30', urgencia: 'media' },
  { tipo: 'JUDICIAL', mensaje: 'Audiencia programada: López Ruiz - Juzgado 4to', fecha: 'Mañana, 10:00', urgencia: 'alta' },
  { tipo: 'MEDICO', mensaje: 'Revisión médica pendiente: 12 internos', fecha: 'Ayer, 16:45', urgencia: 'media' },
  { tipo: 'VENCIMIENTO', mensaje: 'Certificado REJAP vence: Mamani Choque', fecha: '12/04/2026', urgencia: 'baja' },
];

export type TipoDocumento = 'Sentencia' | 'REJAP' | 'Certificado Médico' | 'Diagnóstico Psicológico' | 'Certificado Domicilio' | 'Evaluación Conductual' | 'Resolución Judicial' | 'Permiso' | 'Otros';
export type EstadoDocumento = 'Vigente' | 'Vencido' | 'Pendiente Firma' | 'Archivado';

export interface Documento {
  id: string;
  internoId: string;
  tipo: TipoDocumento;
  nombre: string;
  descripcion: string;
  fechaEmision: string;
  fechaVencimiento?: string;
  estado: EstadoDocumento;
  institucion: string;
  urlArchivo: string;
  fichaTecnica: string;
  tamano: string;
  cargadoPor: string;
  fechaCarga: string;
  firmado: boolean;
  versiones: {
    numero: number;
    fecha: string;
    cambios: string;
  }[];
}

export interface Traslado {
  id: string;
  internoId: string;
  nombreInterno: string;
  recintoOrigen: string;
  recintoDestino: string;
  pabellonOrigen: string;
  pabellonDestino: string;
  celdaOrigen: string;
  celdaDestino: string;
  fecha: string;
  hora: string;
  motivo: string;
  custodiaAsignada: string;
  observaciones: string;
  estado: 'Completado' | 'En Tránsito' | 'Programado' | 'Cancelado';
  registradoPor: string;
}

export const documentos: Documento[] = [
  {
    id: 'DOC-2026-001',
    internoId: 'PEN-2023-0492',
    tipo: 'Sentencia',
    nombre: 'Sentencia Ejecutoriada - Robo con Agravantes',
    descripcion: 'Sentencia condenatoria ejecutoriada por delito de robo con agravantes',
    fechaEmision: '12 de Enero, 2022',
    fechaVencimiento: undefined,
    estado: 'Vigente',
    institucion: 'Juzgado Penal Cochabamba',
    urlArchivo: '/docs/sentencia-PEN-2023-0492.pdf',
    fichaTecnica: 'Resolución 2022-8910',
    tamano: '2.4 MB',
    cargadoPor: 'Admin Central',
    fechaCarga: '12 de Enero, 2022',
    firmado: true,
    versiones: [
      { numero: 1, fecha: '12 de Enero, 2022', cambios: 'Documento original' },
    ],
  },
  {
    id: 'DOC-2026-002',
    internoId: 'PEN-2023-0492',
    tipo: 'REJAP',
    nombre: 'Certificado REJAP',
    descripcion: 'Informe de Reporte de Evaluación de Juicio Asistido Penitenciario',
    fechaEmision: '10 de Marzo, 2025',
    fechaVencimiento: '10 de Marzo, 2026',
    estado: 'Vigente',
    institucion: 'REJAP Cochabamba',
    urlArchivo: '/docs/rejap-PEN-2023-0492.pdf',
    fichaTecnica: 'REJAP-2025-4521',
    tamano: '1.8 MB',
    cargadoPor: 'Admin Central',
    fechaCarga: '12 de Marzo, 2025',
    firmado: true,
    versiones: [
      { numero: 1, fecha: '10 de Marzo, 2025', cambios: 'Documento original' },
    ],
  },
  {
    id: 'DOC-2026-003',
    internoId: 'PEN-2023-0492',
    tipo: 'Certificado Médico',
    nombre: 'Certificado de Salud Integral',
    descripcion: 'Evaluación médica integral realizada por personal sanitario',
    fechaEmision: '10 de Marzo, 2026',
    fechaVencimiento: '10 de Marzo, 2027',
    estado: 'Vigente',
    institucion: 'Clínica Penitenciaria El Abra',
    urlArchivo: '/docs/medico-PEN-2023-0492.pdf',
    fichaTecnica: 'MED-2026-1245',
    tamano: '1.2 MB',
    cargadoPor: 'Dr. Ramírez',
    fechaCarga: '10 de Marzo, 2026',
    firmado: true,
    versiones: [
      { numero: 1, fecha: '10 de Marzo, 2026', cambios: 'Documento original' },
    ],
  },
  {
    id: 'DOC-2026-004',
    internoId: 'PEN-2023-0492',
    tipo: 'Diagnóstico Psicológico',
    nombre: 'Evaluación Psicológica Completa',
    descripcion: 'Informe de evaluación psicológica clínica para reinserción',
    fechaEmision: '05 de Marzo, 2026',
    fechaVencimiento: '05 de Marzo, 2027',
    estado: 'Vigente',
    institucion: 'Dpto. Psicología El Abra',
    urlArchivo: '/docs/psicologia-PEN-2023-0492.pdf',
    fichaTecnica: 'PSI-2026-0892',
    tamano: '3.1 MB',
    cargadoPor: 'Psicóloga Martínez',
    fechaCarga: '05 de Marzo, 2026',
    firmado: true,
    versiones: [
      { numero: 1, fecha: '05 de Marzo, 2026', cambios: 'Documento original' },
      { numero: 2, fecha: '20 de Abril, 2026', cambios: 'Complemento adicional' },
    ],
  },
  {
    id: 'DOC-2026-005',
    internoId: 'PEN-2022-1185',
    tipo: 'REJAP',
    nombre: 'Certificado REJAP - Pendiente Vencimiento',
    descripcion: 'Informe de Reporte de Evaluación de Juicio Asistido Penitenciario',
    fechaEmision: '15 de Febrero, 2025',
    fechaVencimiento: '15 de Febrero, 2026',
    estado: 'Vencido',
    institucion: 'REJAP Cochabamba',
    urlArchivo: '/docs/rejap-PEN-2022-1185.pdf',
    fichaTecnica: 'REJAP-2025-2103',
    tamano: '1.9 MB',
    cargadoPor: 'Admin Central',
    fechaCarga: '17 de Febrero, 2025',
    firmado: true,
    versiones: [
      { numero: 1, fecha: '15 de Febrero, 2025', cambios: 'Documento original' },
    ],
  },
];

export const traslados: Traslado[] = [
  {
    id: 'TRAS-2026-001',
    internoId: 'PEN-2023-0492',
    nombreInterno: 'García Mendoza, Carlos',
    recintoOrigen: 'Penitenciaría Central El Abra',
    recintoDestino: 'San Sebastián Varones',
    pabellonOrigen: 'B',
    pabellonDestino: 'A',
    celdaOrigen: 'C-12',
    celdaDestino: 'B-05',
    fecha: '15 de Mayo, 2026',
    hora: '08:30',
    motivo: 'Transferencia por comportamiento positivo',
    custodiaAsignada: 'Suboficial García, Oficial Quispe',
    observaciones: 'Clasificación de seguridad reducida',
    estado: 'Programado',
    registradoPor: 'Encargado de Traslados',
  },
  {
    id: 'TRAS-2026-002',
    internoId: 'PEN-2021-0882',
    nombreInterno: 'Salas Flores, Jorge',
    recintoOrigen: 'San Sebastián Varones',
    recintoDestino: 'Penitenciaría Central El Abra',
    pabellonOrigen: 'D',
    pabellonDestino: 'A',
    celdaOrigen: 'A-07',
    celdaDestino: 'D-21',
    fecha: '01 de Mayo, 2026',
    hora: '10:15',
    motivo: 'Reubicación por programa de reinserción',
    custodiaAsignada: 'Suboficial López, Oficial Terceros',
    observaciones: 'Participará en taller de electricidad',
    estado: 'Completado',
    registradoPor: 'Encargado de Traslados',
  },
  {
    id: 'TRAS-2026-003',
    internoId: 'PEN-2023-0155',
    nombreInterno: 'López Ruiz, Elena',
    recintoOrigen: 'Centro Femenino San Pablo',
    recintoDestino: 'Centro Femenino San Pablo',
    pabellonOrigen: 'F',
    pabellonDestino: 'C',
    celdaOrigen: 'B-03',
    celdaDestino: 'A-11',
    fecha: '03 de Abril, 2026',
    hora: '14:45',
    motivo: 'Cambio de sector dentro del mismo recinto',
    custodiaAsignada: 'Oficial Flores',
    observaciones: 'Proximidad a módulo educativo',
    estado: 'Completado',
    registradoPor: 'Encargado de Traslados',
  },
  {
    id: 'TRAS-2026-004',
    internoId: 'PEN-2020-0567',
    nombreInterno: 'Méndez Vargas, Ricardo',
    recintoOrigen: 'Unidad de Máxima Seguridad',
    recintoDestino: 'Unidad de Máxima Seguridad',
    pabellonOrigen: 'E',
    pabellonDestino: 'E',
    celdaOrigen: 'F-01',
    celdaDestino: 'F-02',
    fecha: '20 de Abril, 2026',
    hora: '09:00',
    motivo: 'Mantenimiento de infraestructura en celda',
    custodiaAsignada: 'Suboficial Mendoza, Oficial Castro, Oficial Pérez',
    observaciones: 'Vigilancia máxima requerida. Custodia reforzada.',
    estado: 'En Tránsito',
    registradoPor: 'Seguridad Máxima',
  },
];
