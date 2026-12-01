
const API_URL = "http://localhost:8080";

export async function getProducts() {
  const response = await fetch(`${API_URL}/produtos`);

  if (!response.ok) {
    throw new Error("Erro ao buscar produtos.");
  }

  return await response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/produtos/${id}`);

  if (!response.ok) {
    throw new Error("Erro ao buscar produto.");
  }

  return await response.json();
}

export async function createProduct(product) {
  const response = await fetch(`${API_URL}/produtos/cadastro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar produto.");
  }
}

export async function updateProduct(product) {
  const response = await fetch(`${API_URL}/produtos`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar produto.");
  }
}
