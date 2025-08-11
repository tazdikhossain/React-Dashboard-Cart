import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", visitors: 400 },
  { day: "Tue", visitors: 300 },
  { day: "Wed", visitors: 500 },
  { day: "Thu", visitors: 200 },
  { day: "Fri", visitors: 278 },
  { day: "Sat", visitors: 189 },
  { day: "Sun", visitors: 239 },
];

export default function LineChartComponent() {
  const chartData = useMemo(() => data, []);

  return (
    <div style={{ width: "100%", height: 300, marginTop: 30 }}>
      <h3>Daily Visitors (Line Chart)</h3>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="visitors" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
