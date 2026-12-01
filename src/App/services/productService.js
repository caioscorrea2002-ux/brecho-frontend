
import { mockProducts } from "../data/mockProducts";

// Temporariamente utilizamos dados demonstrativos.
// Futuramente este serviço fará a comunicação com o backend.

export async function getProducts() {
  return mockProducts;
}

export async function getProductById(id) {
  return mockProducts.find(
    (product) => product.id === id
  ) || null;
}
