import AppSkeleton from '@/shared/ui/AppSkeleton';
import React from "react";

function OrderSummarySkeleton() {
  return (
    <div
      className="review-booking-card p-13 "
      style={{
        borderRadius: "15px",
        position: "sticky",
        top: "10px",
        boxShadow: "rgba(0, 0, 0, 0.1) -10px -5px 40px 0px",
      }}
    >
      <AppSkeleton
        active={true}
        style={{ color: "#282828" }}
        title={{
          style: { backgroundColor: "#282828", width: "100%" }, // Title line color
        }}
        paragraph={{ rows: "0" }}
      />
      <AppSkeleton
        active={true}
        style={{ color: "#282828" }}
        title={{
          style: { backgroundColor: "#282828", width: "100%" }, // Title line color
        }}
        paragraph={{ rows: "0" }}
      />
      <AppSkeleton
        active={true}
        style={{ color: "#282828" }}
        title={{
          style: { backgroundColor: "#282828", width: "100%" }, // Title line color
        }}
        paragraph={{ rows: "0" }}
      />
    </div>
  );
}

export default OrderSummarySkeleton;
