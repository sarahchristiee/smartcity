import { PieChart } from '@mui/x-charts/PieChart';
import { FaMapMarkerAlt } from "react-icons/fa";
import './SensoresLocal.css'

// GRAFICO DE TOTAL DE SENSORES POR SALA SEPARADO POR TIPO

// guarda o valor de cada tipo
const data = [
  { label: 'Group A', value: 400 },
  { label: 'Group B', value: 300 },
  { label: 'Group C', value: 300 },
  { label: 'Group D', value: 200 },
];

export default function SensoresLocal() {
  return (
    <div className="sensoresLocal">
    
    <h2 className="tituloSensoresLocal"> <FaMapMarkerAlt />  Sensores por Local</h2>
    
    {/* Componente importado da biblioteca MUI X */}
    <PieChart className='PieChartLocal'
      
      series={[
        {
          startAngle: -90,
          endAngle: 90,
          data,
        },
      ]}
      height={135}
      width={210}
      slotProps={{
        legend: { 
          sx: { 
            '.MuiChartsLegend-label': { fontSize: 10 },
          }, 
        },
        
      }}
    />

    </div>
  );
}