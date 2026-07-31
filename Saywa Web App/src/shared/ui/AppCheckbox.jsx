import React from "react";
import { Checkbox as MuiCheckbox, FormControlLabel } from "@mui/material";

export default function AppCheckbox({
  checked,
  defaultChecked,
  onChange,
  children,
  ...rest
}) {
  const isControlled = checked !== undefined;
  return (
    <FormControlLabel
      control={
        <MuiCheckbox
          {...(isControlled
            ? { checked: !!checked }
            : { defaultChecked: !!defaultChecked })}
          onChange={(e) => onChange?.(e)}
          {...rest}
        />
      }
      label={children}
    />
  );
}
