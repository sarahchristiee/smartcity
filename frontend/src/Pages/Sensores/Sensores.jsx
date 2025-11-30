import { useEffect, useState } from "react";
import './Sensores.css';

export default function Sensores() {
  const [sensores, setSensores] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState("todos");

  useEffect(() => {
    fetch("http://localhost:8000/api/sensores/")
      .then(response => response.json())
      .then(data => setSensores(data))
      .catch(err => console.error("Erro ao buscar sensores:", err));
  }, []);

  const sensoresFiltrados =
    filtroTipo === "todos"
      ? sensores
      : sensores.filter(s => s.sensor === filtroTipo);

  const tipos = [...new Set(sensores.map(s => s.sensor))];

  return (
    <div className='sensores'>
      <h1>Sensores</h1>

      <select
        className="dropdownFiltro"
        value={filtroTipo}
        onChange={e => setFiltroTipo(e.target.value)}
      >
        <option value="todos">Todos os tipos</option>
        {tipos.map((t, i) => (
          <option key={i} value={t}>{t}</option>
        ))}
      </select>

      <div className="cardSensor">
        {sensoresFiltrados.map(s => (
          <div className="sensorItem" key={s.id}>
            <div className="linhaSesnor">
              <p>Sensor #{s.id}</p>
              <p className="tipo">{s.sensor}</p>
            </div>

            <p>Status: {s.status ? "Ativo" : "Inativo"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
