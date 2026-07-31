import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";

function DashboardPieChart({ data }) {
  const colors = ["#8884d8", "#82ca9d", "#d4a74c", "#ff8042", "#8dd1e1"];
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #dadada",
        borderRadius: "10px",
        padding: "10px",
        height: "100%",
      }}
    >
      <div className="text-center" style={{ fontWeight: "bold" }}>
        Drivers
      </div>
      <PieChart
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          aspectRatio: 2,
        }}
        responsive
      >
        <Pie
          dataKey="value"
          startAngle={0}
          endAngle={360}
          data={data}
          cx="60%"
          cy="50%"
          outerRadius="90%"
          label
          isAnimationActive={true}
        >
          {data?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors?.length]} />
          ))}
        </Pie>

        <Tooltip />

        <Legend
          layout="vertical"
          verticalAlign="middle"
          align="left"
          wrapperStyle={{ left: 0, top: "50%", transform: "translateY(-50%)" }}
        />
      </PieChart>
    </div>
  );
}

export default DashboardPieChart;
