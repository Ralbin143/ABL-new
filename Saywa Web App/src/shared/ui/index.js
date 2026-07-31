import React from "react";

/** Minimal ErrorBoundary for shared UI. */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unexpected error" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, textAlign: "center" }}>
          <h2>Something went wrong</h2>
          <p>{this.state.message}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function EmptyState({ description = "No data" }) {
  return (
    <div style={{ padding: 24, textAlign: "center", color: "#666" }}>
      {description}
    </div>
  );
}

export function Loader() {
  return <div style={{ padding: 24, textAlign: "center" }}>Loading…</div>;
}

export { default as AppModal } from "./AppModal";
export { default as AppSkeleton } from "./AppSkeleton";
export { default as AppTooltip } from "./AppTooltip";
export { default as AppSwitch } from "./AppSwitch";
export { default as AppCheckbox } from "./AppCheckbox";
export { default as AppSegmented } from "./AppSegmented";
