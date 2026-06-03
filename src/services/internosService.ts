import { supabase } from '../lib/supabase';
import { Interno } from '../types/database';

export type InternoFormData = {
  id: string;
  nombre: string;
  ci: string;
  fechaNac: string;
  nacionalidad: string;
  recintoActual: string;
  pabellon: string;
  celda: string;
  situacionJuridica: 'Condenado' | 'Preventivo' | 'Apelacion';
  delitoPrincipal: string;
  fechaIngreso: string;
  condena: string;
  nivelRiesgo: 'BAJO' | 'MEDIO' | 'ALTO';
  huellaBiometrica: boolean;
  estadoBeneficio:
    | 'LISTO PARA INDULTO'
    | 'EN REVISION'
    | 'REQUISITOS COMPLETOS'
    | 'OBSERVADO';
  expedienteCumplido: number;
};

export async function getInternos(): Promise<Interno[]> {
  const { data, error } = await supabase
    .from('internos')
    .select(`
      *,
      requisitos (*),
      historia_clinica (*),
      conducta (*)
    `)
    .order('created_at', { ascending: false });

  console.log('ERROR INTERNOS:', error);
  console.log('DATA INTERNOS:', data);

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((item: any) => ({
    id: item.id,
    nombre: item.nombre,
    ci: item.ci,
    fechaNac: item.fecha_nac ?? item.fechaNac ?? '',
    nacionalidad: item.nacionalidad ?? '',
    recintoActual: item.recinto_actual ?? item.recintoActual ?? '',
    pabellon: item.pabellon ?? '',
    celda: item.celda ?? '',
    situacionJuridica:
      item.situacion_juridica ?? item.situacionJuridica ?? 'Preventivo',
    delitoPrincipal:
      item.delito_principal ?? item.delitoPrincipal ?? '',
    fechaIngreso:
      item.fecha_ingreso ?? item.fechaIngreso ?? '',
    condena: item.condena ?? '',
    nivelRiesgo:
      item.nivel_riesgo ?? item.nivelRiesgo ?? 'BAJO',
    huellaBiometrica:
      item.huella_biometrica ?? item.huellaBiometrica ?? false,
    estadoBeneficio:
      item.estado_beneficio ?? item.estadoBeneficio ?? 'EN REVISION',
    expedienteCumplido:
      item.expediente_cumplido ?? item.expedienteCumplido ?? 0,

    requisitos: {
      sentenciaEjecutoriada:
        item.requisitos?.[0]?.sentencia_ejecutoriada ?? false,
      conductaBuena:
        item.requisitos?.[0]?.conducta_buena ?? false,
      porcentajePenaCumplida:
        item.requisitos?.[0]?.porcentaje_pena_cumplida ?? 0,
      certificadoREJAP:
        item.requisitos?.[0]?.certificado_rejap ?? false,
      evaluacionPsicologica:
        item.requisitos?.[0]?.evaluacion_psicologica ?? false,
      trabajoComunitario:
        item.requisitos?.[0]?.trabajo_comunitario ?? false,
      educacionContinua:
        item.requisitos?.[0]?.educacion_continua ?? false,
      certificadoSalud:
        item.requisitos?.[0]?.certificado_salud ?? false,
      certificadoDomicilio:
        item.requisitos?.[0]?.certificado_domicilio ?? false,
      sinDeudaDanos:
        item.requisitos?.[0]?.sin_deuda_danos ?? false,
    },

    historiaClinica: {
      grupoSanguineo:
        item.historia_clinica?.[0]?.grupo_sanguineo ?? '',
      alergias:
        item.historia_clinica?.[0]?.alergias ?? [],
      enfermedades:
        item.historia_clinica?.[0]?.enfermedades ?? [],
      ultimaRevision:
        item.historia_clinica?.[0]?.ultima_revision ?? 'Pendiente',
    },

    conducta: {
      calificacion:
        item.conducta?.[0]?.calificacion ?? 'Regular',
      incidentes:
        item.conducta?.[0]?.incidentes ?? 0,
      actividadesReinsercion:
        item.conducta?.[0]?.actividades_reinsercion ?? [],
    },
  }));
}

export async function createInterno(form: InternoFormData) {
  const { error: internoError } = await supabase.from('internos').insert({
    id: form.id,
    nombre: form.nombre,
    ci: form.ci,
    fecha_nac: form.fechaNac,
    nacionalidad: form.nacionalidad,
    recinto_actual: form.recintoActual,
    pabellon: form.pabellon,
    celda: form.celda,
    situacion_juridica: form.situacionJuridica,
    delito_principal: form.delitoPrincipal,
    fecha_ingreso: form.fechaIngreso,
    condena: form.condena,
    nivel_riesgo: form.nivelRiesgo,
    huella_biometrica: form.huellaBiometrica,
    estado_beneficio: form.estadoBeneficio,
    expediente_cumplido: form.expedienteCumplido,
  });

  if (internoError) {
    console.error('ERROR CREATE INTERNO:', internoError);
    throw new Error(internoError.message);
  }

  const { error: requisitosError } = await supabase.from('requisitos').insert({
    interno_id: form.id,
    sentencia_ejecutoriada: false,
    conducta_buena: false,
    porcentaje_pena_cumplida: 0,
    certificado_rejap: false,
    evaluacion_psicologica: false,
    trabajo_comunitario: false,
    educacion_continua: false,
    certificado_salud: false,
    certificado_domicilio: false,
    sin_deuda_danos: false,
  });

  if (requisitosError) {
    console.error('ERROR CREATE REQUISITOS:', requisitosError);
    throw new Error(requisitosError.message);
  }

  const { error: historiaError } = await supabase
    .from('historia_clinica')
    .insert({
      interno_id: form.id,
      grupo_sanguineo: '',
      alergias: [],
      enfermedades: [],
      ultima_revision: 'Pendiente',
    });

  if (historiaError) {
    console.error('ERROR CREATE HISTORIA:', historiaError);
    throw new Error(historiaError.message);
  }

  const { error: conductaError } = await supabase.from('conducta').insert({
    interno_id: form.id,
    calificacion: 'Regular',
    incidentes: 0,
    actividades_reinsercion: [],
  });

  if (conductaError) {
    console.error('ERROR CREATE CONDUCTA:', conductaError);
    throw new Error(conductaError.message);
  }
}

export async function updateInterno(id: string, form: InternoFormData) {
  const { error } = await supabase
    .from('internos')
    .update({
      nombre: form.nombre,
      ci: form.ci,
      fecha_nac: form.fechaNac,
      nacionalidad: form.nacionalidad,
      recinto_actual: form.recintoActual,
      pabellon: form.pabellon,
      celda: form.celda,
      situacion_juridica: form.situacionJuridica,
      delito_principal: form.delitoPrincipal,
      fecha_ingreso: form.fechaIngreso,
      condena: form.condena,
      nivel_riesgo: form.nivelRiesgo,
      huella_biometrica: form.huellaBiometrica,
      estado_beneficio: form.estadoBeneficio,
      expediente_cumplido: form.expedienteCumplido,
    })
    .eq('id', id);

  if (error) {
    console.error('ERROR UPDATE INTERNO:', error);
    throw new Error(error.message);
  }
}

export async function deleteInterno(id: string) {
  const { error } = await supabase
    .from('internos')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('ERROR DELETE INTERNO:', error);
    throw new Error(error.message);
  }
}
export type RequisitosFormData = {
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

export function calcularEstadoBeneficio(req: RequisitosFormData) {
  const requisitosBasicos =
    req.sentenciaEjecutoriada &&
    req.conductaBuena &&
    req.porcentajePenaCumplida >= 50 &&
    req.certificadoREJAP;

  const requisitosCompletos =
    requisitosBasicos &&
    req.evaluacionPsicologica &&
    req.trabajoComunitario &&
    req.educacionContinua &&
    req.certificadoSalud &&
    req.certificadoDomicilio &&
    req.sinDeudaDanos;

  if (requisitosCompletos) {
    return 'LISTO PARA INDULTO';
  }

  if (requisitosBasicos) {
    return 'REQUISITOS COMPLETOS';
  }

  if (
    !req.sentenciaEjecutoriada ||
    !req.conductaBuena ||
    req.porcentajePenaCumplida < 50
  ) {
    return 'OBSERVADO';
  }

  return 'EN REVISION';
}

export function calcularPorcentajeExpediente(req: RequisitosFormData) {
  const checks = [
    req.sentenciaEjecutoriada,
    req.conductaBuena,
    req.certificadoREJAP,
    req.evaluacionPsicologica,
    req.trabajoComunitario,
    req.educacionContinua,
    req.certificadoSalud,
    req.certificadoDomicilio,
    req.sinDeudaDanos,
    req.porcentajePenaCumplida >= 50,
  ];

  const completados = checks.filter(Boolean).length;

  return Math.round((completados / checks.length) * 100);
}

export async function updateRequisitosInterno(
  internoId: string,
  requisitos: RequisitosFormData
) {
  const nuevoEstado = calcularEstadoBeneficio(requisitos);
  const nuevoPorcentaje = calcularPorcentajeExpediente(requisitos);

  const { error: requisitosError } = await supabase
    .from('requisitos')
    .update({
      sentencia_ejecutoriada: requisitos.sentenciaEjecutoriada,
      conducta_buena: requisitos.conductaBuena,
      porcentaje_pena_cumplida: requisitos.porcentajePenaCumplida,
      certificado_rejap: requisitos.certificadoREJAP,
      evaluacion_psicologica: requisitos.evaluacionPsicologica,
      trabajo_comunitario: requisitos.trabajoComunitario,
      educacion_continua: requisitos.educacionContinua,
      certificado_salud: requisitos.certificadoSalud,
      certificado_domicilio: requisitos.certificadoDomicilio,
      sin_deuda_danos: requisitos.sinDeudaDanos,
    })
    .eq('interno_id', internoId);

  if (requisitosError) {
    console.error('ERROR UPDATE REQUISITOS:', requisitosError);
    throw new Error(requisitosError.message);
  }

  const { error: internoError } = await supabase
    .from('internos')
    .update({
      estado_beneficio: nuevoEstado,
      expediente_cumplido: nuevoPorcentaje,
    })
    .eq('id', internoId);

  if (internoError) {
    console.error('ERROR UPDATE ESTADO BENEFICIO:', internoError);
    throw new Error(internoError.message);
  }

  return {
    estadoBeneficio: nuevoEstado,
    expedienteCumplido: nuevoPorcentaje,
  };
}
export type HistoriaClinicaFormData = {
  grupoSanguineo: string;
  alergias: string[];
  enfermedades: string[];
  ultimaRevision: string;
};

export async function updateHistoriaClinicaInterno(
  internoId: string,
  historia: HistoriaClinicaFormData
) {
  const { data, error } = await supabase
    .from('historia_clinica')
    .update({
      grupo_sanguineo: historia.grupoSanguineo,
      alergias: historia.alergias,
      enfermedades: historia.enfermedades,
      ultima_revision: historia.ultimaRevision,
    })
    .eq('interno_id', internoId)
    .select();

  if (error) {
    console.error('ERROR UPDATE HISTORIA CLINICA:', error);
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    const { error: insertError } = await supabase
      .from('historia_clinica')
      .insert({
        interno_id: internoId,
        grupo_sanguineo: historia.grupoSanguineo,
        alergias: historia.alergias,
        enfermedades: historia.enfermedades,
        ultima_revision: historia.ultimaRevision,
      });

    if (insertError) {
      console.error('ERROR INSERT HISTORIA CLINICA:', insertError);
      throw new Error(insertError.message);
    }
  }
}

export type ConductaFormData = {
  calificacion: 'Muy Buena' | 'Buena' | 'Regular' | 'Mala';
  incidentes: number;
  actividadesReinsercion: string[];
};

export async function updateConductaInterno(
  internoId: string,
  conducta: ConductaFormData
) {
  const { data, error } = await supabase
    .from('conducta')
    .update({
      calificacion: conducta.calificacion,
      incidentes: conducta.incidentes,
      actividades_reinsercion: conducta.actividadesReinsercion,
    })
    .eq('interno_id', internoId)
    .select();

  if (error) {
    console.error('ERROR UPDATE CONDUCTA:', error);
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    const { error: insertError } = await supabase.from('conducta').insert({
      interno_id: internoId,
      calificacion: conducta.calificacion,
      incidentes: conducta.incidentes,
      actividades_reinsercion: conducta.actividadesReinsercion,
    });

    if (insertError) {
      console.error('ERROR INSERT CONDUCTA:', insertError);
      throw new Error(insertError.message);
    }
  }
}