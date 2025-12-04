import { useEffect, useState } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { MdOutlineSensors } from "react-icons/md";
import "./SensoresTipo.css";

export default function GraficoBarrasLimpo() {
  const [labels, setLabels] = useState([]);
  const [valores, setValores] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    fetch("http://localhost:8000/api/sensores/", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (response.ok) return response.json();
        throw new Error("Não autorizado");
      })
      .then((sensores) => {
        console.log("Sensores recebidos:", sensores);

        const contagem = sensores.reduce((acc, item) => {
          acc[item.sensor] = (acc[item.sensor] || 0) + 1;
          return acc;
        }, {});

        setLabels(Object.keys(contagem));
        setValores(Object.values(contagem));
      })
      .catch((err) => console.error("Erro ao buscar sensores:", err));
  }, []);

  return (
    <div className="sensoresTipo">
      <h2 className="tituloSensoresTipo">
        <MdOutlineSensors /> Sensores por tipo
      </h2>

      {/* Componente importado da biblioteca MUI X */}
      <BarChart
        className="BarChart"
        width={355}
        height={130}
        xAxis={[
          {
            data: labels,
            scaleType: "band",
          },
        ]}
        yAxis={[
          {
            display: false,
            grid: { display: false },
          },
        ]}
        series={[
          {
            data: valores,
            color: "#027F7D",
          },
        ]}
        slotProps={{
          bar: {
            label: true,
          },
        }}
      />
    </div>
  );
}
