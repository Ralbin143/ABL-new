import React from "react";
import "./counts.css";
import ImageGrid from "./ImageGrid";

function Counts() {
  return (
    <div className="pb-5">
      <div
        className="py-4"
        style={{ fontSize: "28px", color: "#e6e6e6", fontWeight: "bold" }}
      >
        Effortless, reliable Transfers
      </div>
      <p style={{ textAlign: "justify" }}>
        With our lexury fleet, you can relax in confort while we manage your
        luggage and navigate traffic. Whether you're arriving or departuring,
        All Black Limo provides a sophisticated and efficient airport transfer
        trailored to your needs.
      </p>
      <div className="my-4">
        <ImageGrid />
      </div>
    </div>
  );
}

export default Counts;
