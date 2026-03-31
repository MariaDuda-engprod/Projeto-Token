import { useState } from "react";
import axios from "axios";

export default function Contatos() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  const enviar = () => {
    alert("Mensagem enviada com sucesso!");
  };

  return (
    <div id="container-contato">

    <div className="contato-container">
      <h2>Contato</h2>

      <input
        placeholder="Nome"
        onChange={e => setNome(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />

      <textarea
        placeholder="Mensagem"
        onChange={e => setMensagem(e.target.value)}
      />

      <button onClick={enviar}>Enviar</button>
    </div>
    </div>
  );
}