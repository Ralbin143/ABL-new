import React from "react";

function TripDetailsSkeleton() {
  return (
    <div>
      <div className="order-order-card order-order-boxx">
        {" "}
        <div className="d-flex justify-content-between">
          <div className="d-flex">
            <div style={{ color: "grey" }}>Order No:&nbsp; </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="d-flex">
            <div style={{ color: "grey" }}>Trip created on:&nbsp; </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
        </div>
        <hr />
        <div className=" d-flex flex-column flex-md-row justify-content-between gap-3">
          <div className="w-100">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Pickup Location
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>

          <div className="w-100">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Dropoff Location
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>

          <div className="w-100">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Pickup date & time
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
        </div>{" "}
        <hr />
        <div className="d-flex flex-column flex-md-row justify-content-between">
          <div className="d-flex">
            <div style={{ color: "grey", width: "150px" }}>Trip Status</div>
            <b className="w-100">: -------</b>
          </div>
          <div className="d-flex">
            <div style={{ color: "grey", width: "150px" }}>Trip Type </div>
            <b className="w-100">: -------</b>
          </div>
        </div>
      </div>
      <div className="order-order-card order-order-boxx">
        <div className="row g-3">
          <div className="col-12 col-md-4 gap-2">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Scheduled Date
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Scheduled Time
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Trip Occassion
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              No of Passengers
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              No of Carry bags
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              No of Check-in bags
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Meet and greet
            </div>
            <div style={{ fontWeight: "bold" }}> -------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>Flight Info</div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Payment Status
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Additional Seats
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
          <div className="col-12 col-md-4">
            <div style={{ fontSize: "14px", color: "grey" }}>
              Additional Info
            </div>
            <div style={{ fontWeight: "bold" }}>-------</div>
          </div>
        </div>
      </div>
      <div className="order-order-card order-order-boxx">
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Base rate :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Prime time :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Meet & Greet :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Additional Seats :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <hr />
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Subtotal :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Fuel Surcharge :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Tax(-%) :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div className="w-100 text-end" style={{ color: "grey" }}>
            Discount :{" "}
          </div>
          <div style={{ width: "250px" }} className="text-end">
            -------
          </div>
        </div>
        <div className="d-flex">
          <div
            className="w-100 text-end"
            style={{ fontSize: "18px", fontWeight: "bold" }}
          >
            Grand total :{" "}
          </div>
          <div
            style={{ width: "250px", fontSize: "18px", fontWeight: "bold" }}
            className="text-end"
          >
            -------
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripDetailsSkeleton;
