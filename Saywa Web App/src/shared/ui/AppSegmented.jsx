import React from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";

/** Lightweight Segmented control replacement for Ant Design Segmented. */
export default function AppSegmented({
  options = [],
  value,
  onChange,
  block,
  ...rest
}) {
  const normalized = options.map((opt) =>
    typeof opt === "string" || typeof opt === "number"
      ? { label: opt, value: opt }
      : opt
  );

  return (
    <ToggleButtonGroup
      exclusive
      fullWidth={!!block}
      value={value}
      onChange={(_e, next) => {
        if (next !== null) onChange?.(next);
      }}
      size="small"
      {...rest}
    >
      {normalized.map((opt) => (
        <ToggleButton key={String(opt.value)} value={opt.value}>
          {opt.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
