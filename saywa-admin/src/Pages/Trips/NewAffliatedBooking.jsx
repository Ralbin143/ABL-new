import React from "react";
import NewAffliatedBookingCustomerList from "./NewAffliatedBookingCustomerList";
import NewAffliatedBookingSelection from "./NewAffliatedBookingSelection";
import { useSelector } from "react-redux";
import { Button } from "antd";
import { useDispatch } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import TripVehicleSelectionComponent from "../../Components/new_trip_components/TripVehicleSelectionComponent";
import TripPassengerComponent from "../../Components/new_trip_components/TripPassengerComponent";
import TripPreviewComponent from "../../Components/new_trip_components/TripPreviewComponent";

function NewAffliatedBooking() {
  const dispatch = useDispatch();
  const { tabIndexState } = useSelector((state) => state?.trips);

  return (
    <div className="main-containers">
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
      <div className="my-3"> </div>
      {tabIndexState === 0 ? (
        <NewAffliatedBookingCustomerList />
      ) : tabIndexState === 1 ? (
        <NewAffliatedBookingSelection />
      ) : tabIndexState === 2 ? (
        <TripVehicleSelectionComponent />
      ) : tabIndexState === 3 ? (
        <TripPassengerComponent />
      ) : tabIndexState === 4 ? (
        <TripPreviewComponent />
      ) : null}
    </div>
  );
}

export default NewAffliatedBooking;
