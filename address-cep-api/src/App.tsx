import { useState } from "react";
import "./App.css";

import { buscarCep } from "./services/viaCepServices";
import type { ViaCepResponse } from "./types/viaCepResponse";

function App() {

  const [cep, setCep] = useState("");

  const [endereco, setEndereco] =
    useState<ViaCepResponse | null>(null);

  const [erro, setErro] = useState("");

  async function consultarCep(
    valorCep: string
  ) {

    try {
      const cepLimpo = valorCep.replace(/\D/g, "");
      if (cepLimpo.length !== 8) {
        return;
      }

      const resultado =
        await buscarCep(cepLimpo);

      if (resultado.erro) {
        setErro("CEP não encontrado.");
        setEndereco(null);
        return;
      }

      setErro("");
      setEndereco(resultado);

    } catch {
      setErro("Erro ao consultar CEP.");
      setEndereco(null);
    }
  }

  function handleCepChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const valor = event.target.value;
    setCep(valor);
    consultarCep(valor);
  }

  return (
    <div className="container">

      <h1>Endereço</h1>

      <input
        type="text"
        placeholder="Digite o CEP"
        value={cep}
        onChange={handleCepChange}
      />

      {erro && (
        <p className="erro">
          {erro}
        </p>
      )}

      <input
        type="text"
        placeholder="Rua"
        value={endereco?.logradouro || ""}
        readOnly
      />

      <input
        type="text"
        placeholder="Número"
      />

      <input
        type="text"
        placeholder="Bairro"
        value={endereco?.bairro || ""}
        readOnly
      />

      <input
        type="text"
        placeholder="Estado"
        value={endereco?.uf || ""}
        readOnly
      />

      <input
        type="text"
        placeholder="Cidade"
        value={endereco?.localidade || ""}
        readOnly
      />

    </div>
  );
}

export default App;