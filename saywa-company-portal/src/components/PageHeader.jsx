import React from "react";

function PageHeader({ title, subtitle, extra }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 16,
      }}
    >
      <div>
        {title ? <h2 style={{ margin: 0 }}>{title}</h2> : null}
        {subtitle ? (
          <p style={{ margin: "6px 0 0", color: "var(--text-muted)" }}>{subtitle}</p>
        ) : null}
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
}

export default PageHeader;
