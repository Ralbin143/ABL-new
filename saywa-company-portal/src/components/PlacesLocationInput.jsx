import React, { useRef } from "react";
import { Autocomplete } from "@react-google-maps/api";

const inputStyle = {
  width: "100%",
  height: 40,
  padding: "4px 11px",
  border: "1px solid rgba(0, 0, 0, 0.12)",
  borderRadius: 8,
  fontSize: 14,
  lineHeight: 1.5,
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s, box-shadow 0.2s",
  background: "#ffffff",
  color: "#111111",
  fontFamily: "'Montserrat', system-ui, sans-serif",
};

/**
 * Google Places autocomplete input compatible with Ant Design Form.Item
 * (supports value / onChange).
 */
function PlacesLocationInput({ value = "", onChange, placeholder = "Search location", disabled }) {
  const autocompleteRef = useRef(null);

  const onLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const autocomplete = autocompleteRef.current;
    if (!autocomplete) return;
    const place = autocomplete.getPlace();
    const address =
      place?.formatted_address ||
      place?.name ||
      (typeof value === "string" ? value : "");
    onChange?.(address);
  };

  return (
    <Autocomplete
      onLoad={onLoad}
      onPlaceChanged={onPlaceChanged}
      options={{ fields: ["formatted_address", "name", "geometry"] }}
    >
      <input
        type="text"
        value={value || ""}
        disabled={disabled}
        placeholder={placeholder}
        style={inputStyle}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={(e) => {
          e.target.style.borderColor = "#B8862F";
          e.target.style.boxShadow = "0 0 0 2px rgba(184, 134, 47, 0.25)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "rgba(0, 0, 0, 0.12)";
          e.target.style.boxShadow = "none";
          if (e.target.value !== value) {
            onChange?.(e.target.value);
          }
        }}
        autoComplete="off"
      />
    </Autocomplete>
  );
}

export default PlacesLocationInput;
