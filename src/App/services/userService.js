
const API_URL = "http://localhost:8080";

export async function loginClient(email, senha) {
  const response = await fetch(`${API_URL}/clientes/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      senha,
    }),
  });

  if (response.status === 401) {
    throw new Error("E-mail ou senha incorretos.");
  }

  if (!response.ok) {
    throw new Error("Não foi possível realizar o login.");
  }

  return await response.json();
}

export async function updateClient(clienteId, dados) {
  const response = await fetch(`${API_URL}/clientes`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      clienteId,
      nome: dados.nome,
      telefone: dados.telefone,
      email: dados.email,
      chavePix: dados.chavePix,
    }),
  });

  if (!response.ok) {
    throw new Error("Não foi possível atualizar os dados do cliente.");
  }
}

export async function registerClient(dados) {
  const response = await fetch(`${API_URL}/clientes/cadastro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  if (!response.ok) {
    throw new Error("Não foi possível cadastrar o cliente.");
  }
}

export async function getClientById(clienteId) {
  const response = await fetch(
    `${API_URL}/clientes/${clienteId}`
  );

  if (!response.ok) {
    throw new Error("Não foi possível recuperar o cliente.");
  }

  return await response.json();
}