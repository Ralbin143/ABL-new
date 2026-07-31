import React from "react";

function EmptyState({ title = "Nothing here yet", description, action }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "48px 24px",
        color: "var(--text-muted)",
      }}
    >
      <h3
        style={{
          margin: "0 0 8px",
          color: "var(--text)",
          fontFamily: "var(--font-display)",
          fontSize: 28,
          fontWeight: 600,
        }}
      >
        {title}
      </h3>
      {description ? <p style={{ margin: "0 0 16px" }}>{description}</p> : null}
      {action || null}
    </div>
  );
}

export default EmptyState;
