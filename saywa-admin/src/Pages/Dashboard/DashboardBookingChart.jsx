import { ConfigProvider, Input, Select, Spin } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Line,
  Label,
} from "recharts";
import { getDashboardDataSliceItem } from "../../store/Dashboard/DashboardSlice";
import { FaChartArea } from "react-icons/fa";
import NewDashboardItems from "./NewDashboardItems";

function DashboardBookingChart() {
  const dispatch = useDispatch();
  const { dashboardData, isLoading, isSuccess } = useSelector(
    (state) => state?.dashboard,
  );

  const [filter, setFilter] = useState("1week");

  const isAnimationActive = true;

  const changeFilterAction = (e) => {
    setFilter(e);
    const data = {
      filter: e,
    };
    dispatch(getDashboardDataSliceItem(data));
  };

  return (
    <div className="mt-3">
      <div
        style={{
          border: "1px solid rgb(224, 224, 224)",
          background: "white",
          borderRadius: "10px",
          padding: "20px 10px 10px 10px",
        }}
      >
        <div className="d-flex justify-content-between">
          {" "}
          <div
            style={{ fontWeight: "700", fontSize: "20px" }}
            className="d-flex align-items-center gap-1 mb-2"
          >
            <FaChartArea color="#b38c00" /> <div>Reservations Trend</div>
          </div>{" "}
          <div className="d-flex align-items-center gap-2">
            <div className="d-flex align-items-center gap-1">
              <div
                style={{
                  background: "#2b27a4ff",
                  width: "10px",
                  height: "10px",
                  borderRadius: "10px",
                }}
              >
                &nbsp; &nbsp;{" "}
              </div>
              <div style={{ fontSize: "12px", color: "grey" }}>Bookings</div>
            </div>
            <div className="d-flex align-items-center gap-1">
              <div
                style={{
                  background: "#82ca9d",
                  width: "10px",
                  height: "10px",
                  borderRadius: "10px",
                }}
              >
                &nbsp; &nbsp;
              </div>
              <div style={{ fontSize: "12px", color: "grey" }}>Pickups</div>
            </div>
            <ConfigProvider
              theme={{
                token: {
                  fontSize: 13,
                },
              }}
            >
              <Select
                size="small"
                value={filter}
                options={[
                  { label: "1 Week", value: "1week" },
                  { label: "2 Week", value: "2week" },
                  { label: "3 Week", value: "3week" },
                  { label: "4 Week", value: "4week" },
                ]}
                style={{ fontSize: "12x" }}
                onChange={(e) => {
                  changeFilterAction(e);
                }}
              />
            </ConfigProvider>
          </div>
        </div>
        <Spin spinning={!isSuccess}>
          <LineChart
            style={{
              width: "100%",
              maxHeight: "30vh",
              aspectRatio: 1.618,
            }}
            responsive
            data={dashboardData}
            // data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 6"
              vertical={false}
              horizontal={false}
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 13 }}
            />
            <YAxis
              width="auto"
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 13 }}
            />
            <Tooltip />
            {/* <Legend /> */}

            <Line
              type="monotone"
              dataKey="bookings"
              stroke="#2b27a4ff"
              strokeWidth={2}
              isAnimationActive={isAnimationActive}
            />
            <Line
              type="monotone"
              dataKey="pickups"
              stroke="#82ca9d"
              strokeWidth={2}
              isAnimationActive={isAnimationActive}
            />
          </LineChart>
        </Spin>
      </div>
      <NewDashboardItems />
    </div>
  );
}

export default DashboardBookingChart;
