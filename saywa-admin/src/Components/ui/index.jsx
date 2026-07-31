import React from "react";
import { Typography, Empty as AntEmpty, Spin, Button as AntButton } from "antd";

export function PageHeader({ title, subtitle, extra }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 16,
      }}
    >
      <div>
        <Typography.Title level={3} style={{ margin: 0 }}>
          {title}
        </Typography.Title>
        {subtitle ? (
          <Typography.Text type="secondary">{subtitle}</Typography.Text>
        ) : null}
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
}

export function EmptyState({ description = "No data", action }) {
  return (
    <AntEmpty description={description}>
      {action || null}
    </AntEmpty>
  );
}

export function Loader({ tip = "Loading…" }) {
  return (
    <div style={{ padding: 48, textAlign: "center" }}>
      <Spin tip={tip} />
    </div>
  );
}

export function ErrorState({ message = "Something went wrong", onRetry }) {
  return (
    <div style={{ padding: 32, textAlign: "center" }}>
      <Typography.Text type="danger">{message}</Typography.Text>
      {onRetry ? (
        <div style={{ marginTop: 12 }}>
          <AntButton onClick={onRetry}>Retry</AntButton>
        </div>
      ) : null}
    </div>
  );
}

export { AntButton as Button };
