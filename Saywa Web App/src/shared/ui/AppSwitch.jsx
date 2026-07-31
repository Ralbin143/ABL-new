import React from "react";
import { Switch as MuiSwitch, FormControlLabel } from "@mui/material";

export default function AppSwitch({
  checked,
  onChange,
  checkedChildren,
  unCheckedChildren,
  ...rest
}) {
  return (
    <FormControlLabel
      control={
        <MuiSwitch
          checked={!!checked}
          onChange={(e) => onChange?.(e.target.checked, e)}
          {...rest}
        />
      }
      label={checked ? checkedChildren : unCheckedChildren}
    />
  );
}
