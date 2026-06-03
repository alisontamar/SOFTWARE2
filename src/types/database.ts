export type SituacionJuridica = 'Condenado' | 'Preventivo' | 'Apelacion';
export type EstadoBeneficio =
  | 'LISTO PARA INDULTO'
  | 'EN REVISION'
  | 'REQUISITOS COMPLETOS'
  | 'OBSERVADO';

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
  expedienteCumplido: number;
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
}

export interface Recinto {
  id: string;
  nombre: string;
  capacidad: number;
  poblacion: number;
}

export interface AlertaReciente {
  id: string;
  tipo: string;
  mensaje: string;
  fecha: string;
  urgencia: 'alta' | 'media' | 'baja';
}