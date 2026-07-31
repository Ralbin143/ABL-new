import { Autocomplete } from "@react-google-maps/api";
import React, { useRef } from "react";

function MapAutoComplete({ label, value, onChange }) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    background: "#181818",
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
  };

  const streetRef = useRef();
  return (
    <div style={containerStyle}>
      <label style={{ fontSize: "14px", color: "#858585" }}>{label}</label>
      <Autocomplete
        options={{
          componentRestrictions: { country: ["us", "ca", "cr"] }, // Restrict to US and Canada
        }}
      >
        <input
          type="text"
          className="emptyInputTwo"
          value={value}
          ref={streetRef}
          //   onBlur={() => {
          //     setAddressLine1(streetRef.current.value);
          //   }}
          onChange={onChange}
          placeholder="Search Location"
        />
      </Autocomplete>
    </div>
  );
}

export default MapAutoComplete;
