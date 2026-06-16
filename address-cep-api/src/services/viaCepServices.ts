import type { ViaCepResponse } from "../types/viaCepResponse";

export async function buscarCep(
  cep: string
): Promise<ViaCepResponse> {

  const response = await fetch(
    `https://viacep.com.br/ws/${cep}/json/`
  );

  if (!response.ok) {
    throw new Error("Erro ao consultar a API");
  }

  const data: ViaCepResponse = await response.json();

  return data;
}