import React from "react";
import { useSelector } from "react-redux";

function DashboardCards() {
  const { isLoading, dashboardDataNew } = useSelector(
    (state) => state?.dashboard,
  );

  return (
    <div className="d-flex flex-md-row flex-column gap-3">
      <div className="dashboard-card">
        <small>Registered Users</small>
        <div>{isLoading ? "----" : dashboardDataNew?.RegisteredUsers}</div>
      </div>
      <div className="dashboard-card">
        <small>Completed Trips</small>
        <div>{isLoading ? "----" : dashboardDataNew?.CompletedTrips}</div>
      </div>
      <div className="dashboard-card">
        <small>Cancelled Trips</small>
        <div>{isLoading ? "----" : dashboardDataNew?.CancelledTrips}</div>
      </div>
    </div>
  );
}

export default DashboardCards;
