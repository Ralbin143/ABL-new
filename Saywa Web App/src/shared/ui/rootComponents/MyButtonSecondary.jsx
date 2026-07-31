import React, { useState } from "react";
import { useSelector } from "react-redux";

function MyButtonSecondary({ title, onClick, fontSize, padding }) {
  const { appSettings } = useSelector((state) => state?.appSettings);
  const [isHoverd, setIsHoverd] = useState(false);

  const buttonStyles = {
    background: isHoverd
      ? `#${appSettings?.primaryColor}`
      : `#${appSettings?.secondaryColor}`,
    color: isHoverd ? "black" : "white",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "4px",
    textTransform: "uppercase",
    border: "none",
    width: "100%",
    fontSize: fontSize !== undefined ? fontSize : "16px",
    padding: padding !== undefined ? padding : "10px",
  };
  return (
    <button
      onClick={onClick}
      style={buttonStyles}
      onMouseEnter={() => setIsHoverd(true)}
      onMouseLeave={() => setIsHoverd(false)}
    >
      {title}
    </button>
  );
}

export default MyButtonSecondary;
