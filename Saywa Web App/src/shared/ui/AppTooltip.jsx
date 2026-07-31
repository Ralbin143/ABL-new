import React from "react";
import { Tooltip as MuiTooltip } from "@mui/material";

export default function AppTooltip({ title, children, placement = "top" }) {
  return (
    <MuiTooltip title={title} placement={placement} arrow>
      <span>{children}</span>
    </MuiTooltip>
  );
}
