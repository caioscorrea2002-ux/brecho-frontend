
const API_URL = "http://localhost:8080";

export async function createReservation(produtoId, clienteId) {
  const response = await fetch(`${API_URL}/reservas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      produtoId,
      clienteId,
    }),
  });

  if (!response.ok) {
    throw new Error("Não foi possível reservar o produto.");
  }
}

export async function getReservationsByClient(clienteId) {
  const response = await fetch(
    `${API_URL}/reservas/cliente/${clienteId}`
  );

  if (!response.ok) {
    throw new Error("Não foi possível carregar as reservas.");
  }

  return await response.json();
}

export async function cancelReservation(reservaId) {
  const response = await fetch(
    `${API_URL}/reservas/${reservaId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Não foi possível cancelar a reserva.");
  }
}
