import { supabase } from '../lib/supabase';
import { AlertaReciente, Recinto } from '../types/database';

export async function getRecintos(): Promise<Recinto[]> {
  const { data, error } = await supabase
    .from('recintos')
    .select('*')
    .order('nombre', { ascending: true });

  if (error) {
    console.error('Error al obtener recintos:', error);
    throw error;
  }

  return data || [];
}

export async function getAlertasRecientes(): Promise<AlertaReciente[]> {
  const { data, error } = await supabase
    .from('alertas_recientes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error al obtener alertas:', error);
    throw error;
  }

  return data || [];
}