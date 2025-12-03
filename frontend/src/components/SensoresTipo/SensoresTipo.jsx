import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";

export default function GraficoBarrasLimpo() {
  const labels = ["Campo A", "Campo B", "Campo C", "Campo D"];
  const valores = [30, 50, 20, 70];

  return (
    <BarChart
      width={400}
      height={250}
      xAxis={[
        {
          data: labels,
          scaleType: "band",
          tick: { display: false },
        },
      ]}
      yAxis={[
        {
          display: false,
          tick: { display: false },
          grid: { display: false },
        },
      ]}
      series={[
        {
          data: valores,
          label: "Valores",
          valueFormatter: (v) => v,
        },
      ]}
      slotProps={{
        bar: {
          label: true,
          color: "#1976d2",
        },
      }}
      padding={{ top: 20, right: 20, bottom: 20, left: 20 }}
    />
  );
}
