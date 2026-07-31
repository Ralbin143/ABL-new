import React from "react";
import { useSelector } from "react-redux";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const toTitleCase = (text = "") =>
  text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

function DashboardMostFrequestPickupLocation({ title, data, fillColor }) {
  const { isLoading, dashboardDataNew } = useSelector(
    (state) => state?.dashboard,
  );

  return (
    <div
      style={{
        background: "white",
        border: "1px solid #dadada",
        borderRadius: "10px",
        padding: "10px",
      }}
    >
      <div className="text-center" style={{ fontWeight: "bold" }}>
        {title}
      </div>
      <BarChart
        layout="vertical"
        style={{
          width: "100%",
          //   maxWidth: "700px",
          maxHeight: "300px",
          aspectRatio: 1.618,
        }}
        responsive
        data={data}
        margin={{
          top: 20,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis
          type="category"
          dataKey="name"
          tickMargin={20}
          tickSize={10}
          height={80}
          width={300}
          //   tickFormatter={toTitleCase}
          tickFormatter={(value) => {
            const text = value
              .toLowerCase()
              .replace(/\s+/g, " ")
              .trim()
              .split(" ")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ");

            return text.length > 25 ? text.slice(0, 25) + "…" : text;
          }}
        />
        <Tooltip
          labelFormatter={(label) => toTitleCase(label)}
          formatter={(value, name) => [value, name]}
        />
        {/* <Legend /> */}
        {/* <Bar dataKey="count" stackId="a" fill={fillColor} background /> */}
        <Bar dataKey="Trips" fill={fillColor}>
          <LabelList dataKey="Trips" position="insideRight" />
        </Bar>
      </BarChart>
    </div>
  );
}

export default DashboardMostFrequestPickupLocation;
