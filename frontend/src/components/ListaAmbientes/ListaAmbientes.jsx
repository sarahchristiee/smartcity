import { useEffect, useState } from "react";
import "./ListaAmbientes.css";

export default function ListaAmbientes() {

  const [ambientes, setAmbientes] = useState([]);

  useEffect(() => {
    async function carregarAmbientes() {
      try {
        const resposta = await fetch("http://localhost:8000/api/ambientes/");
        const data = await resposta.json();
        setAmbientes(data);
      } catch (erro) {
        console.error("Erro ao carregar ambientes:", erro);
      }
    }

    carregarAmbientes();
  }, []);

  return (
    <div className="lista-ambientes">
      <h2>Lista de Ambientes</h2>

      {ambientes.length === 0 ? (
        <p>Carregando...</p>
      ) : (
        <ul>
          {ambientes.map((amb) => (
            <li key={amb.id}>
              {amb.local}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
