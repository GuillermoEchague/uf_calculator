export interface UFResponse {
  version: string;
  autor: string;
  codigo: string;
  nombre: string;
  unidad_medida: string;
  serie: Array<{
    fecha: string;
    valor: number;
  }>;
}

export const getUFValue = async (): Promise<number> => {
  try {
    const response = await fetch('https://mindicador.cl/api/uf');
    const data: UFResponse = await response.json();
    if (data.serie && data.serie.length > 0) {
      return data.serie[0].valor;
    }
    throw new Error('No se pudo obtener el valor de la UF');
  } catch (error) {
    console.error('Error fetching UF:', error);
    throw error;
  }
};
