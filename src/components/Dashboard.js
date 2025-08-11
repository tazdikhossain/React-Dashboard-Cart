import React from "react";
// import BarChartComponent from "./Charts/BarChartComponent";
// import PieChartComponent from "./Charts/PieChartComponent";
// import LineChartComponent from "./Charts/LineChartComponent";

import BarChartComponent from "./Charts/BarChartComponents";
import PieChartComponent from "./Charts/PieChartsComponents";
import LineChartComponent from "./Charts/LineChartComponents";


export default function Dashboard() {
  return (
    <div style={{ marginTop: 40 }}>
      <h2>Dashboard</h2>
      <BarChartComponent />
      <PieChartComponent />
      <LineChartComponent />
    </div>
  );
}
