import React, { useEffect } from "react";
import StepperAdmin from "./StepperAdmin";
import { useDispatch } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { useSelector } from "react-redux";
import { Button } from "antd";
import TripCustomerComponent from "../../Components/new_trip_components/TripCustomerComponent";
import PackageTripSecondStepContainer from "./PackageTripSecondStepContainer";
import PackageVehicleSelection from "./PackageVehicleSelection";
import TripPassengerComponent from "../../Components/new_trip_components/TripPassengerComponent";
import TripPreviewComponent from "../../Components/new_trip_components/TripPreviewComponent";
import { wayPoints } from "../../store/WaypointSlice";

function NewPackageTrip() {
  const dispatch = useDispatch();
  const { tabIndexState } = useSelector((state) => state?.trips);

  useEffect(() => {
    dispatch(wayPoints([]));
    dispatch(changeTabIndexState(0));
  }, []);
  return (
    <div className="main-containers">
      <div>
        <StepperAdmin />
        <hr></hr>
      </div>
      {tabIndexState !== 0 ? (
        <Button
          size="small"
          type="primary"
          style={{ background: "grey", border: "none" }}
          onClick={() => dispatch(changeTabIndexState(tabIndexState - 1))}
        >
          Back
        </Button>
      ) : null}

      <div className="mt-2">
        {tabIndexState === 0 ? (
          <TripCustomerComponent />
        ) : tabIndexState === 1 ? (
          <PackageTripSecondStepContainer />
        ) : tabIndexState === 2 ? (
          <PackageVehicleSelection />
        ) : tabIndexState === 3 ? (
          <TripPassengerComponent />
        ) : tabIndexState === 4 ? (
          <TripPreviewComponent />
        ) : null}
      </div>
    </div>
  );
}

export default NewPackageTrip;
