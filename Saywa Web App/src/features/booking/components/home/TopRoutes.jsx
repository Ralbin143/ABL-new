import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import "./TopRoute.css";

function TopRoutes() {
  const cardStyle = {
    background: "#282828",
    padding: "10px",
    padding: "15px 12px",
    borderRadius: "5px",
  };

  const tripRoutes = [
    {
      from: "Seattle Downtown",
      to: "Bellevue",
      distance: "15–25 min	11 miles",
    },
    { from: "Seattle Downtown", to: "Redmond", distance: "25–35 min	17 miles" },
    { from: "Seattle Downtown", to: "Kirkland", distance: "20–30 min	12 miles" },
    { from: "Seattle Downtown", to: "Everett", distance: "35–45 min	30 miles" },
    { from: "Seattle Downtown", to: "Tacoma", distance: "40–50 min	33 miles" },
    {
      from: "Seattle Downtown",
      to: "Snoqualmie",
      distance: "40–50 min	30 miles",
    },
  ];
  return (
    <div>
      <div
        className="py-4"
        style={{ fontSize: "28px", color: "#e6e6e6", fontWeight: "bold" }}
      >
        Top Routes
      </div>
      <div className="topRouteContinaer">
        {tripRoutes.map((res, i) => (
          <div style={cardStyle} key={i}>
            <div
              style={{ fontWeight: "bold", fontSize: "18px", color: "#e6e6e6" }}
            >
              {res?.from}
              <FaArrowRight color="#a6a6a6" style={{ margin: "0 10px" }} />{" "}
              {res?.to}
            </div>
            <div style={{ fontSize: "12px", color: "#e0e0e0" }}>
              {res?.distance}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopRoutes;
