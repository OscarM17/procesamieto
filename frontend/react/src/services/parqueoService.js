const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function calcularCobro(datos) {
  const response = await fetch(`${API_URL}/api/parqueo/calcular`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.error || 'No se pudo calcular el cobro');
  }

  return body;
}
