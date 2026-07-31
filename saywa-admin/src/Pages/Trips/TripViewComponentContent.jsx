import moment from "moment";
import React from "react";
import Skeleton from "react-loading-skeleton";
import { useSelector } from "react-redux";
import { SEND_INVOICE_URL, SEND_PAYMENT } from "../../Const/ApiConst";
import { toast } from "react-toastify";
import { instance } from "../../Const/ApiHeader";
import { Badge, Button, DatePicker, Input, Modal, Popover, Spin } from "antd";
import TripViewMultiCityContainer from "./TripViewMultiCityContainer";
import ReturnTripDataContainer from "./ReturnTripDataContainer";
import { useState } from "react";
import dayjs from "dayjs";
import { updateSingleTripDateDataSliceItem } from "../../store/SingleTrips/SingleTripSlice";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

const timings = [
  "12:00 AM",
  "12:15 AM",
  "12:30 AM",
  "12:45 AM",
  "1:00 AM",
  "1:15 AM",
  "1:30 AM",
  "1:45 AM",
  "2:00 AM",
  "2:15 AM",
  "2:30 AM",
  "2:45 AM",
  "3:00 AM",
  "3:15 AM",
  "3:30 AM",
  "3:45 AM",
  "4:00 AM",
  "4:15 AM",
  "4:30 AM",
  "4:45 AM",
  "5:00 AM",
  "5:15 AM",
  "5:30 AM",
  "5:45 AM",
  "6:00 AM",
  "6:15 AM",
  "6:30 AM",
  "6:45 AM",
  "7:00 AM",
  "7:15 AM",
  "7:30 AM",
  "7:45 AM",
  "8:00 AM",
  "8:15 AM",
  "8:30 AM",
  "8:45 AM",
  "9:00 AM",
  "9:15 AM",
  "9:30 AM",
  "9:45 AM",
  "10:00 AM",
  "10:15 AM",
  "10:30 AM",
  "10:45 AM",
  "11:00 AM",
  "11:15 AM",
  "11:30 AM",
  "11:45 AM",
  "12:00 PM",
  "12:15 PM",
  "12:30 PM",
  "12:45 PM",
  "1:00 PM",
  "1:15 PM",
  "1:30 PM",
  "1:45 PM",
  "2:00 PM",
  "2:15 PM",
  "2:30 PM",
  "2:45 PM",
  "3:00 PM",
  "3:15 PM",
  "3:30 PM",
  "3:45 PM",
  "4:00 PM",
  "4:15 PM",
  "4:30 PM",
  "4:45 PM",
  "5:00 PM",
  "5:15 PM",
  "5:30 PM",
  "5:45 PM",
  "6:00 PM",
  "6:15 PM",
  "6:30 PM",
  "6:45 PM",
  "7:00 PM",
  "7:15 PM",
  "7:30 PM",
  "7:45 PM",
  "8:00 PM",
  "8:15 PM",
  "8:30 PM",
  "8:45 PM",
  "9:00 PM",
  "9:15 PM",
  "9:30 PM",
  "9:45 PM",
  "10:00 PM",
  "10:15 PM",
  "10:30 PM",
  "10:45 PM",
  "11:00 PM",
  "11:15 PM",
  "11:30 PM",
  "11:45 PM",
];

function TripViewComponentContent() {
  const dispatch = useDispatch();
  const params = useParams();
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const [editDateModal, setEditDateModal] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  const sendInvoice = async (data) => {
    try {
      const sendData = {
        customerEmail: data?.customerdata[0]?.email,
        tripId: data?._id,
      };
      const result = await instance.post(SEND_INVOICE_URL, sendData);
      if (result.status === 200) {
        toast.success("Invoice send to email successfully!", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        // window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const sendPaymentLink = async (data) => {
    await instance
      .post(SEND_PAYMENT, data)
      .then((response) => {
        if (response.status === 200) {
          toast.success("Payment link send successfully!", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
          // window.location.reload();
        }
      })
      .catch((e) => console.log(e));
  };

  const stops = () => {
    try {
      if (
        tripData[0]?.stops ||
        tripData[0]?.stops.length > 0 ||
        tripData[0]?.stops.trim() !== "" ||
        tripData[0]?.stops !== "[]"
      ) {
        return JSON.parse(tripData[0]?.stops);
      } else {
        return []; // Return empty array if no stops or invalid data
      }
    } catch (error) {
      console.error("Error parsing stops data:", error);
      return []; // Return empty array in case of error
    }
  };

  return isLoading ? (
    <div className="main-containers p-5 text-center">
      <Spin />
    </div>
  ) : (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-center">
        <div style={{ fontWeight: "600", fontSize: "18px" }}>
          Trip Details (Trip # {tripData[0]?.tripNo})
        </div>
        <small className="text-secondary">
          Created on : {moment(tripData[0]?.created_at).format("MMM DD, YYYY")}
        </small>
      </div>
      <hr />

      {tripData[0]?.rideType !== "multi-city-trip" ? (
        <Badge.Ribbon text="Active trip">
          <div
            className="d-flex gap-1 justify-content-between align-items-center mb-2"
            style={{
              paddingTop: "30px",
              padding: "10px",
              borderRadius: "5px",
              background: "#e6e6ff",
            }}
          >
            <div className="w-100">
              <div style={{ fontSize: "13px", color: "grey" }}>
                Pickup Location
              </div>
              <div style={{ fontWeight: "500" }}>{tripData[0]?.source}</div>
            </div>

            <hr style={{ width: "100%" }} />

            <hr style={{ width: "100%" }} />
            <Popover
              content={
                tripData[0]?.stops?.length > 0 ? (
                  <ul>
                    {tripData[0]?.stops?.map((res, index) => (
                      <li key={index}>{res?.content}</li>
                    ))}
                  </ul>
                ) : (
                  <div>No Stops</div>
                )
              }
              title="Stops"
            >
              {tripData[0]?.stops?.length > 0 && (
                <div className="text-center" style={{ cursor: "pointer" }}>
                  {tripData[0]?.stops?.length} Stops
                </div>
              )}
            </Popover>
            <hr style={{ width: "100%" }} />

            <div className="w-100">
              <div style={{ fontSize: "13px", color: "grey" }}>
                <div>Dropoff Location</div>
              </div>
              <div style={{ fontWeight: "500" }}>
                {isLoading ? <Skeleton /> : tripData[0]?.destination}
              </div>
            </div>
          </div>
        </Badge.Ribbon>
      ) : (
        <TripViewMultiCityContainer />
      )}

      {tripData[0]?.rideType === "round-trip" && <ReturnTripDataContainer />}

      <div>
        <div className="row">
          <div className="col-12 col-md-4 py-2">
            <small>Trip Status</small>
            <div style={{ fontWeight: 500 }}>{tripData[0]?.tripStatus}</div>
          </div>
          <div className="col-12 col-md-4 py-2">
            <small>Scheduled Date</small>
            <div className="d-flex gap-2">
              <div style={{ fontWeight: 500 }}>
                {tripData[0]?.scheduledDate}
              </div>
              <small
                className="text-danger"
                style={{
                  border: "1px solid red",
                  padding: "0px 10px",
                  borderRadius: "20px",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setScheduledDate(tripData[0]?.scheduledDate);
                  setScheduledTime(tripData[0]?.scheduledTime);
                  setEditDateModal(true);
                }}
              >
                Edit
              </small>
            </div>
          </div>
          <div className="col-12 col-md-4 py-2">
            <small>Scheduled Time</small>
            <div style={{ fontWeight: 500 }}>{tripData[0]?.scheduledTime}</div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-md-4 py-2">
            <small>Ride Type</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.rideType
                .replace(/-/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase())}
            </div>
          </div>
          {tripData[0]?.rideType === "hourly-trip" && (
            <div className="col-12 col-md-4 py-2">
              <small>Hours</small>
              <div style={{ fontWeight: 500 }}>
                {tripData[0]?.totalHours} Hours
              </div>
            </div>
          )}
          {tripData[0]?.rideType === "oneway-trip" ||
          tripData[0]?.rideType === "round-trip" ? (
            <div className="col-12 col-md-4 py-2">
              <small>Distance</small>
              <div style={{ fontWeight: 500 }}>
                {Math.ceil(tripData[0]?.totalKms)} Miles
              </div>
            </div>
          ) : null}
          <div className="col-12 col-md-4 py-2">
            <small>Trip Occasion</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.tripOccasion === "Other"
                ? tripData[0]?.tripOccasionDetails
                : tripData[0]?.tripOccasion}
            </div>
          </div>
          {tripData[0]?.rideType === "package-trip" && (
            <div className="col-12 col-md-4 py-2">
              <small>Package Name</small>
              <div style={{ fontWeight: 500 }}>{tripData[0]?.packageName}</div>
            </div>
          )}
        </div>
        <div className="row">
          <div className="col-12 col-md-4 py-2">
            <small>No. of Passengers</small>
            <div style={{ fontWeight: 500 }}>{tripData[0]?.noOfPassengers}</div>
          </div>
          <div className="col-12 col-md-4 py-2">
            <small>No. of Carry bags</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.carryOnBagsCount}
            </div>
          </div>
          <div className="col-12 col-md-4 py-2">
            <small>No. of Check-in bags</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.checkedBagCount}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-md-4 py-2">
            <small>Meet and Greet</small>
            <div style={{ fontWeight: 500 }}>{tripData[0]?.meetAndGreet}</div>
          </div>

          <div className="col-12 col-md-4 py-2">
            <small>Flight Information</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.flightInformation === ""
                ? "N/A"
                : tripData[0]?.flightInformation}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-md-4 py-2">
            <small>Additional Seats</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.seatCount !== undefined ||
              tripData[0]?.seatCount.length === 0
                ? "N/A"
                : tripData[0]?.seatCount.map((res, i) => (
                    <div key={i} className="d-flex gap-2">
                      <div>
                        {res.type
                          .split("\n")
                          .map((line) => line.split("(")[0].trim())
                          .filter((word) => word)}
                      </div>
                      <div>x {res.count}</div>
                    </div>
                  ))}
            </div>
          </div>
          <div className="col-12 col-md-8 py-2">
            <small>Comments</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.shortDescription}
            </div>
          </div>
          <div className="col-12 col-md-3 py-2">
            <small>Payment Status</small>
            <div style={{ fontWeight: 500 }}>
              {tripData[0]?.rideType === "return-trip" ? (
                "N/A"
              ) : tripData[0]?.paymentReference === "" ||
                tripData[0]?.paymentReference === undefined ||
                tripData[0]?.paymentReference === null ? (
                tripData[0]?.totalAmount === "0" ? (
                  <small style={{ color: "green" }}> (Paid)</small>
                ) : (
                  <small style={{ color: "red" }}> (Payment Pending)</small>
                )
              ) : (
                <small style={{ color: "green" }}> (Paid)</small>
              )}
            </div>
          </div>
          {tripData[0]?.paymentReference !== "" ||
            tripData[0]?.paymentReference !== undefined ||
            (tripData[0]?.paymentReference !== null && (
              <div className="col-12 col-md-3 py-2">
                <small>Payment reference</small>
                <div style={{ fontWeight: 500 }}>
                  {tripData[0]?.paymentReference}
                </div>
              </div>
            ))}
          <div className="col-12 col-md-3 py-2">
            {tripData[0]?.rideType === "return-trip" ? (
              ""
            ) : tripData[0]?.paymentReference === "" ||
              tripData[0]?.paymentReference === undefined ||
              tripData[0]?.paymentReference === null ? (
              tripData[0]?.totalAmount === "0" ? (
                ""
              ) : (
                <Button
                  // size="sm"
                  type="primary"
                  onClick={() => sendPaymentLink(tripData[0])}
                >
                  Send Payment Link
                </Button>
              )
            ) : null}
          </div>
          <div className="col-12 col-md-3 py-2">
            <Button
              // size="sm"
              type="primary"
              onClick={() => sendInvoice(tripData[0])}
            >
              Send Invoice
            </Button>
          </div>
        </div>
      </div>
      <Modal
        open={editDateModal}
        title="Update scheduled date"
        centered
        onCancel={() => {
          setEditDateModal(false);
        }}
        onOk={() => {
          const data = {
            tripId: params.id,
            scheduledDate,
            scheduledTime,
          };
          dispatch(updateSingleTripDateDataSliceItem(data));
          setEditDateModal(false);
        }}
      >
        <div className="mt-2 d-flex flex-column gap-3">
          <div>
            <small>Pickup Date</small>
            <DatePicker
              type="date"
              className="w-100"
              defaultValue={dayjs(scheduledDate, "MM-DD-YYYY")}
              // value={moment(scheduledDate).format("YYYY-MM-DD")}
              format="MM-DD-YYYY"
              onChange={(date, dateString) => {
                setScheduledDate(dateString);
              }}
            />
          </div>

          <div>
            <small>Pickup Time</small>
            <select
              className="form-select"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
            >
              {timings.map((res, i) => (
                <option value={res} key={i}>
                  {res}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default TripViewComponentContent;
