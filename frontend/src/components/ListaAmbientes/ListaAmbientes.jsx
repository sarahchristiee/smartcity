import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ListaAmbientes.css";

export default function ListaAmbientes() {
  const [ambientes, setAmbientes] = useState([]); // guarda os ambiente
  const navigate = useNavigate(); // puxa o navigate

  // fetch
  useEffect(() => {
    const token = localStorage.getItem('access_token');

    // se não tiver logado como token manda direto pro login protegendo a pag
    if (!token) {
      navigate('/login');
      return;
    }

    // puxando do back com o token
    fetch("http://localhost:8000/api/ambientes/", {
      method: "GET",
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    })
      .then(response => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error('Não autorizado');
        }
      })

      // puxa as info do ambiente
      .then(data => setAmbientes(data))

      //se der erro
      .catch(err => console.error("Erro ao buscar ambientes:", err));
  }, [navigate]);

  return (
    <div className="listaAmbientes">
      {ambientes.length === 0 ? (
        <p>Carregando...</p>
      ) : (
        <div className="cardsContainer">
          {ambientes.map((ambiente) => (
            <div className="cardSala" key={ambiente.id}>
              <div className="card-header">
                <h3>{ambiente.descricao}</h3>
                <p><strong>Local:</strong> {ambiente.id_local.local}</p>
              </div>
              <div className="card-footer">
                <p>
                  <strong>Responsável:</strong>{" "}
                  {ambiente.id_responsavel
                    ? ambiente.id_responsavel.nome_responsavel
                    : "Não atribuído"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
