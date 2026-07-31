import React from "react";
import { useSelector } from "react-redux";

function TripDetailsVehicleDetailsContainer() {
  const { orders } = useSelector((state) => state?.singleOrder);
  const IMAGE_URL = process.env.REACT_APP_BASE_URL;

  return (
    <div className="order-order-card order-order-boxx">
      <div className="d-flex flex-column flex-md-row">
        <div>
          <img
            src={`${IMAGE_URL}/vehicle_images/${orders[0]?.vehicles[0]?.images[0]}`}
            alt=""
            style={{ width: "100%" }}
          />
        </div>
        <div className="w-100 d-flex flex-column justify-content-around">
          <div className="row">
            <div className="col-6 text-end" style={{ color: "grey" }}>
              Vehicle Name :
            </div>
            <div style={{ fontWeight: "bold" }} className="col-6">
              {orders[0]?.vehicles[0]?.vehicleName}
            </div>
          </div>
          <div className="row">
            <div className="col-6 text-end" style={{ color: "grey" }}>
              Vehicle Type :
            </div>
            <div style={{ fontWeight: "bold" }} className="col-6">
              {orders[0]?.vehicles[0]?.feature}
            </div>
          </div>
          <div className="row">
            <div className="col-6 text-end" style={{ color: "grey" }}>
              Licence Plate :
            </div>
            <div style={{ fontWeight: "bold" }} className="col-6">
              {orders[0]?.vehicles[0]?.vehicleNo}
            </div>
          </div>
          <div className="row">
            <div className="col-6 text-end" style={{ color: "grey" }}>
              Max Bags :
            </div>
            <div style={{ fontWeight: "bold" }} className="col-6">
              {orders[0]?.vehicles[0]?.maxBags}
            </div>
          </div>
          <div className="row">
            <div className="col-6 text-end" style={{ color: "grey" }}>
              Max Persons :
            </div>
            <div style={{ fontWeight: "bold" }} className="col-6">
              {orders[0]?.vehicles[0]?.maxPersons}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripDetailsVehicleDetailsContainer;
