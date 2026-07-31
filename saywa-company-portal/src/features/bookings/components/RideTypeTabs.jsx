import React from "react";
import { Tabs } from "antd";

function RideTypeTabs({ rideType, onChange }) {
  return (
    <Tabs
      activeKey={rideType}
      onChange={onChange}
      items={[
        { key: "oneway-trip", label: "One Way" },
        { key: "round-trip", label: "Round Trip" },
        { key: "hourly-trip", label: "Hourly" },
        { key: "multi-city-trip", label: "Multi City" },
        { key: "package-trip", label: "Package" },
      ]}
    />
  );
}

export default RideTypeTabs;
