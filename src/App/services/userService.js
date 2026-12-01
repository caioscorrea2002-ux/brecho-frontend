
const API_URL = "http://localhost:8080";

export async function getDemoClient() {
  const response = await fetch(`${API_URL}/clientes/1`);

  if (!response.ok) {
    throw new Error("Erro ao buscar cliente de demonstração.");
  }

  return await response.json();
}
