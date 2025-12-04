import { useEffect, useState } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { MdOutlineSensors } from "react-icons/md";
import "./SensoresAtivos.css";
import { useNavigate } from "react-router-dom";

export default function SensoresAtivos() {
  const navigate = useNavigate();
  const [ativos, setAtivos] = useState(0);
  const [inativos, setInativos] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://localhost:8000/api/sensores/", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro ao buscar sensores");
        }
        return response.json();
      })
      .then((data) => {
        // -----------------------------
        // 🔥 Garantindo boolean SEMPRE 🔥
        // -----------------------------
        const ativosCount = data.filter(
          (s) => s.status === true || s.status === 1 || s.status === "1"
        ).length;

        const inativosCount = data.filter(
          (s) => s.status === false || s.status === 0 || s.status === "0"
        ).length;

        setAtivos(ativosCount);
        setInativos(inativosCount);
      })
      .catch((err) => console.error("Erro ao buscar sensores:", err));
  }, [navigate]);

  const dados = [
    { id: 0, value: ativos, label: "Ativos", color: "#2de79dff" },
    { id: 1, value: inativos, label: "Desativados", color: "#e16565ff" },
  ];

  return (
    <div className="sensoresAtivos">
      <h2 className="tituloSensoresAtivos">
        <MdOutlineSensors /> Sensores Ativos
      </h2>

      {/* Componente importado da biblioteca MUI X */}
      <PieChart
        className="PieChart"
        series={[
          {
            data: dados,
            innerRadius: 30,
            outerRadius: 60,
          },
        ]}
        width={200}
        height={120}
      />
    </div>
  );
}
