import { useEffect, useState } from "react";
// icones
import { FaLightbulb, FaTemperatureLow } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { MdWaterDrop } from "react-icons/md";

import './Sensores.css';

export default function Sensores() {
  const [sensores, setSensores] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState("todos");

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    if (!token) {
      navigate('/login');
      return;
    }

    fetch("http://localhost:8000/api/sensores/", {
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
      .then(data => setSensores(data))
      .catch(err => console.error("Erro ao buscar sensores:", err));
  }, []);

  const sensoresFiltrados =
    filtroTipo === "todos"
      ? sensores
      : sensores.filter(s => s.sensor === filtroTipo);

  const tipos = [...new Set(sensores.map(s => s.sensor))];

  const icones = {
    temperatura : <FaTemperatureLow />,
    umidade : <MdWaterDrop />,
    luminosidade: <FaLightbulb />,
    contador: <FaPeopleGroup />,
  }

  return (
        <div className='sensores'>
          <h1>Sensores</h1>

          <div className="filtroWrapper">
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
    </div>

      <div className="cardSensor">       
        {sensoresFiltrados.map(s => (
          <div className="sensorItem" key={s.id}>
            <div className="linhaSesnor">
              <p>Sensor #{s.id}</p>
              <p className="tipo">{icones[s.sensor]}  {s.sensor}</p>  
            </div>

            <p>Status: {s.status ? "Ativo" : "Inativo"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
