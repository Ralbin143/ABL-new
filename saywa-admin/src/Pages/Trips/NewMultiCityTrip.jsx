import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import StepperAdmin from "./StepperAdmin";
import { Button } from "antd";
import TripCustomerComponent from "../../Components/new_trip_components/TripCustomerComponent";
import PackageTripSecondStepContainer from "./PackageTripSecondStepContainer";
import PackageVehicleSelection from "./PackageVehicleSelection";
import TripPassengerComponent from "../../Components/new_trip_components/TripPassengerComponent";
import TripPreviewComponent from "../../Components/new_trip_components/TripPreviewComponent";
import MultiCityTripSelector from "./MultiCityTripSelector";
import TripVehicleSelectionComponent from "../../Components/new_trip_components/TripVehicleSelectionComponent";
import NewAffliatedBookingSelection from "./NewAffliatedBookingSelection";
import MultiCityTripComponent from "./MultiCityTripComponent";
import { getTaxSliceItem } from "../../store/Tax/TaxSlice";
import { wayPoints } from "../../store/WaypointSlice.js";

function NewMultiCityTrip() {
  const dispatch = useDispatch();
  const { tabIndexState } = useSelector((state) => state?.trips);
  useEffect(() => {
    dispatch(wayPoints([]));
    dispatch(changeTabIndexState(0));
    dispatch(getTaxSliceItem());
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
          <MultiCityTripComponent />
        ) : tabIndexState === 2 ? (
          <TripVehicleSelectionComponent />
        ) : tabIndexState === 3 ? (
          <TripPassengerComponent />
        ) : tabIndexState === 4 ? (
          <TripPreviewComponent />
        ) : null}
      </div>
    </div>
  );
}

export default NewMultiCityTrip;
