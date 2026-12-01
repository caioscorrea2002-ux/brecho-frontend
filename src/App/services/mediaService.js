
const API_URL = "http://localhost:8080";

export async function getProductMedia(productId) {
  const response = await fetch(
    `${API_URL}/midias/produto/${productId}`
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar mídias do produto.");
  }

  return await response.json();
}
