import React, { useState } from "react";
import { useSelector } from "react-redux";

function MyButtonMain({ title, onClick }) {
  const { appSettings } = useSelector((state) => state?.appSettings);
  const [isHoverd, setIsHoverd] = useState(false);

  const buttonStyles = {
    background: isHoverd
      ? `#${appSettings?.secondaryColor}`
      : `#${appSettings?.primaryColor}`,
    padding: "10px 10px",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "4px",
    textTransform: "uppercase",
    color: isHoverd ? "white" : "black",
    border: "none",
    width: "100%",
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

export default MyButtonMain;
