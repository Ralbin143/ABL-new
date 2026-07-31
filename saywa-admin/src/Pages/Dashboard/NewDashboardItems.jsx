import React from "react";
import DashboardCards from "./DashboardCards";
import { useSelector } from "react-redux";
import DashboardMostFrequestPickupLocation from "./DashboardMostFrequestPickupLocation";
import DashboardPieChart from "./DashboardPieChart";

function NewDashboardItems() {
  const { isLoading, dashboardDataNew } = useSelector(
    (state) => state?.dashboard,
  );
  console.log(dashboardDataNew);

  return (
    <div>
      {/* <DashboardCards /> */}
      <div className="mt-3 d-flex gap-3">
        <div className="w-100">
          <DashboardMostFrequestPickupLocation
            title={"Most frequent pickup locations"}
            fillColor={"#01254d"}
            data={dashboardDataNew?.mostUsedVehicles}
          />
        </div>
        <div className="w-100 ">
          <DashboardPieChart data={dashboardDataNew?.mostUsedDrivers} />
        </div>
      </div>
      <div className="d-flex flex-row gap-3 mt-3">
        <div className="w-100">
          <DashboardMostFrequestPickupLocation
            title={"Most frequent pickup locations"}
            fillColor={"#01254d"}
            data={dashboardDataNew?.mostFrequentPickupLocations}
          />
        </div>

        <div className="w-100">
          <DashboardMostFrequestPickupLocation
            title={"Most frequent dropoff locations"}
            fillColor={"#360000"}
            data={dashboardDataNew?.mostFrequentDropOffLocations}
          />
        </div>
      </div>
      <hr />
    </div>
  );
}

export default NewDashboardItems;
