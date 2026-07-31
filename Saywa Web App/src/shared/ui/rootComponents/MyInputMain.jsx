import React from "react";

function MyInputMain({ label, value, onChange }) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    background: "#181818",
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
  };
  return (
    <div style={containerStyle}>
      <label style={{ fontSize: "14px", color: "#858585" }}>{label}</label>
      <div>
        <input
          autoComplete="off"
          value={value}
          type="text"
          className="emptyInputTwo"
          placeholder=""
          onChange={(e) => onChange(e)}
        />
      </div>
    </div>
  );
}

export default MyInputMain;
