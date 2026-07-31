import React from "react";
import { useSelector } from "react-redux";
import { BACKEND_BASE_URL } from "../../Const/ApiConst";
import Skeleton from "react-loading-skeleton";

function TripViewComponentVehicles() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  console.log(tripData);

  return (
    <div className="main-containers">
      <div style={{ fontWeight: "600", fontSize: "18px" }}>Vehicle Details</div>
      <hr />
      <div className="d-flex gap-3 justify-content-between">
        <div className="d-flex gap-3">
          <div>
            {isLoading ? (
              <Skeleton height={200} width={200} />
            ) : (
              <img
                src={
                  BACKEND_BASE_URL +
                  "/vehicle_images/" +
                  tripData[0]?.vehicles[0]?.images[0]
                }
                height={200}
                width={200}
                style={{ objectFit: "contain", borderRadius: "5px" }}
              />
            )}
          </div>
          <div className="d-flex flex-column gap-3">
            <div>
              <small>Vehicle</small>
              <div style={{ fontWeight: "500" }}>
                {isLoading ? "-----" : tripData[0]?.vehicles[0]?.vehicleName}
              </div>
            </div>
            <div>
              <small>Licence Plate</small>
              <div style={{ fontWeight: "500" }}>
                {isLoading ? "-----" : tripData[0]?.vehicles[0]?.vehicleNo}
              </div>
            </div>
            <div>
              <small>Feature</small>
              <div style={{ fontWeight: "500" }}>
                {isLoading ? "-----" : tripData[0]?.vehicles[0]?.feature}
              </div>
            </div>
            <div>
              <small>Vehicle</small>
              <div style={{ fontWeight: "500" }}>
                {isLoading ? "-----" : tripData[0]?.vehicles[0]?.description}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div>
            <small>Driver Name</small>
            <div>
              {isLoading ? "-----" : tripData?.[0]?.driverData[0]?.firstName}{" "}
              {isLoading ? "-----" : tripData?.[0]?.driverData[0]?.lastName}
            </div>
          </div>
          <div>
            <small>Contact No</small>
            <div>
              {" "}
              {isLoading
                ? "-----"
                : tripData?.[0]?.driverData[0]?.contactNumber}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripViewComponentVehicles;
