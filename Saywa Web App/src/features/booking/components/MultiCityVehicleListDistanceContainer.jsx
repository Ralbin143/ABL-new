import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import dayjs from 'dayjs';
import { useEffect, useState } from "react";

function MultiCityVehicleListDistanceContainer({ res }) {
  return (
    <div
      className="trip-container my-2"
      style={{
        color: "white",
        background: `#3f3f3f`,
        // background: "linear-gradient(90deg, #493d2f, #b69876)",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <div className="mt-2" style={{ fontSize: "20px", fontWeight: "bold" }}>
        {res?.from}
        <TrendingFlatIcon /> {res?.to}
      </div>
      <div className="d-flex gap-2 align-items-center w-100">
        <small>{res?.pickupDate} | </small>
        <small>
          {Math.floor(res.time / 3600) +
            " hr " +
            ((res.time % 3600) / 60).toFixed(0) +
            " mins"}{" "}
          |
        </small>
        <small> {res.distance} Mile(s)</small>
      </div>
      <div className="d-flex gap-2 align-items-center w-100">
        <small>{res?.pickupTime}</small>
        {res?.isPrimeTime === "Yes" && <small> | Prime Time</small>}
      </div>
    </div>
  );
}

export default MultiCityVehicleListDistanceContainer;
