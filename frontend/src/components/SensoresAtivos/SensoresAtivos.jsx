import { PieChart } from "@mui/x-charts/PieChart";
import './SensoresAtivos.css'

export default function SensoresAtivos() {
  const dados = [
    { id: 0, value: 60, label: "Ativos", color: "#2de79dff" },
    { id: 1, value: 40, label: "Desativados", color: "#e16565ff" },
  ];

  return (
    <div className="sensoresAtivos">

        <h2 className="tituloSensoresAtivos"> Sensores Ativos</h2>

        <PieChart
            series={[
                {
                data: dados,
                innerRadius: 30,
                outerRadius: 100,
                },
            ]}
            width={200}
            height={200}
            />

    </div>

    


  );
}
