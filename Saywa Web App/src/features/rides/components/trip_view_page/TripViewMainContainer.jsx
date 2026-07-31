import dayjs from 'dayjs';
import { useSelector } from "react-redux";

function TripViewMainContainer() {
  const { orders } = useSelector((state) => state?.singleOrder);

  return (
    <div className="order-order-card order-order-boxx">
      <div className="d-flex justify-content-between">
        <div className="d-flex">
          <div style={{ color: "grey" }}>Order No:&nbsp; </div>
          <div style={{ fontWeight: "bold" }}>{` ${orders[0]?.tripNo}`}</div>
        </div>
        <div className="d-flex">
          <div style={{ color: "grey" }}>Trip created on:&nbsp; </div>
          <div style={{ fontWeight: "bold" }}>
            {" "}
            {dayjs(orders[0]?.created_at).format("MMM-DD-YYYY")}
          </div>
        </div>
      </div>
      <hr />
      <div className=" d-flex flex-column flex-md-row justify-content-between gap-3">
        <div className="w-100">
          <div style={{ fontSize: "14px", color: "grey" }}>Trip Occassion</div>
          <div style={{ fontWeight: "bold" }}>
            {orders[0]?.tripOccasion === "Other"
              ? orders[0]?.tripOccasionDetails
              : orders[0]?.tripOccasion}
          </div>
        </div>
        <div className="w-100">
          <div style={{ fontSize: "14px", color: "grey" }}>
            No of Passengers
          </div>
          <div style={{ fontWeight: "bold" }}>{orders[0]?.noOfPassengers}</div>
        </div>
        <div className="w-100">
          <div style={{ fontSize: "14px", color: "grey" }}>Carryon Bags</div>
          <div style={{ fontWeight: "bold" }}>
            {orders[0]?.carryOnBagsCount}
          </div>
        </div>
        <div className="w-100">
          <div style={{ fontSize: "14px", color: "grey" }}>Checkedin Bags</div>
          <div style={{ fontWeight: "bold" }}>{orders[0]?.checkedBagCount}</div>
        </div>
      </div>

      <hr />
      <div className="d-flex flex-column flex-md-row justify-content-between">
        <div className="d-flex">
          <div style={{ color: "grey", width: "150px" }}>Payment</div>
          <b className="w-100">: {orders[0]?.paymentStatus}</b>
        </div>
        <div className="d-flex">
          <div style={{ color: "grey", width: "150px" }}>Trip Type </div>
          <b className="w-100">
            :{" "}
            {orders[0]?.rideType
              .split("-")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ")}
          </b>
        </div>
      </div>
    </div>
  );
}

export default TripViewMainContainer;
