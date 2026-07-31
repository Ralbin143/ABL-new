import { Badge, Button, DatePicker, Modal } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import {
  updateSingleTripDateDataSliceItem,
  updateSingleTripDriverDataSliceItem,
  updateSingleTripStatusDataSliceItem,
} from "../../store/SingleTrips/SingleTripSlice";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import { instance } from "../../Const/ApiHeader";
import { GET_DRIVERS_LIST } from "../../Const/ApiConst";
import UpdateTripAdditionalInfoContainer from "./UpdateTripAdditionalInfoContainer";
import UpdateTripFlightInfoContainer from "./UpdateTripFlightInfoContainer";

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

function TripItemListCard({ data }) {
  const params = useParams();

  const { isSuccess, tripData } = useSelector((state) => state?.singleTrip);
  const [driverList, setDriverList] = useState([]);

  const isStatusLoading = useSelector(
    (state) => state?.singleTrip?.isStatusLoading,
  );
  const [isDriverUpdating, setIsDriverUpdating] = useState(false);

  const [updateDriverData, setUpdateDriverData] = useState([]);
  const [showAssignDriverModal, setShowAssignDriverModal] = useState(false);

  useEffect(() => {
    loadDrivers();
  }, []);

  const loadDrivers = () => {
    instance.get(GET_DRIVERS_LIST).then((response) => {
      setDriverList(response.data.data);
    });
  };
  useEffect(() => {
    if (isSuccess) {
      setIsLoading(false);
    }
  }, [isSuccess]);

  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  const dispatch = useDispatch();

  const sumOfCarSeats = data?.additionalSeats?.reduce((acc, seat) => {
    return acc + parseFloat(seat.count) * parseFloat(seat.seatCost);
  }, 0);

  const calculateGratuity = () => {
    const gratuityPercentage = parseFloat(data?.gratuity);

    const baseRate = parseFloat(data?.baseRate) || 0;
    const meetAndGreetCost = data?.meetAndGreet
      ? parseFloat(data?.meetAndGreetCost)
      : 0;
    const primeTimeCost = data?.primeTime ? parseFloat(data?.primeTimeCost) : 0;
    const carSeatsCost = sumOfCarSeats;

    const sum =
      baseRate + stopCost() + meetAndGreetCost + primeTimeCost + carSeatsCost;
    const gratuityAmount = (sum * gratuityPercentage) / 100;

    console.log(stopCost());

    return Math.ceil(gratuityAmount);
  };

  const total = () => {
    const baseRate = parseFloat(data?.baseRate) || 0;
    const meetAndGreetCost = data?.meetAndGreet
      ? parseFloat(data?.meetAndGreetCost)
      : 0;
    const primeTimeCost = data?.primeTime ? parseFloat(data?.primeTimeCost) : 0;
    const carSeatsCost = sumOfCarSeats;

    const sum =
      baseRate + stopCost() + meetAndGreetCost + primeTimeCost + carSeatsCost;

    return Math.ceil(sum + calculateGratuity());
  };

  const stopCost = () => {
    if (
      tripData[0]?.rideType === "oneway-trip" ||
      tripData[0]?.rideType === "round-trip"
    ) {
      const sumOfStops = data?.stops?.reduce(
        (acc, stop) => acc + parseFloat(stop.amount) || 0,
        0,
      );

      return sumOfStops;
    }
    return 0;
  };

  const stopsList = () => {
    return data?.stops.length === 0 ? (
      ""
    ) : (
      <div>
        <small>Stops</small>
        <ol>
          {data?.stops.map((res, i) => (
            <li key={i}>{res?.content}</li>
          ))}
        </ol>
      </div>
    );
  };

  return (
    <Badge.Ribbon
      text={data?.status}
      color={
        data?.status === "Completed"
          ? "green"
          : data?.status === "Pending"
            ? "red"
            : "blue"
      }
    >
      <div
        className="card  p-3 mt-2"
        style={{
          background:
            data?.status === "Completed"
              ? "#e5ffe8"
              : data?.status === "Pending"
                ? "#ffecec"
                : "#fffbe5",
        }}
      >
        <div>
          <div>
            <small>Pickup Date</small>
            <div className="d-flex gap-2">
              <div>
                {isLoading
                  ? "Updating..."
                  : ` ${data?.scheduledDate}, ${data?.scheduledTime}`}
              </div>
              {!isLoading && (
                <div
                  style={{
                    border: "1px solid red",
                    padding: "0 10px",
                    borderRadius: "30px",
                    color: "red",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setShowModal(true);
                    setScheduledDate(data?.scheduledDate);
                    setScheduledTime(data?.scheduledTime);
                  }}
                >
                  {isLoading ? (
                    <div style={{ color: "grey" }}>
                      <CircularProgress size={10} color="red" />
                      &nbsp; Saving...
                    </div>
                  ) : (
                    "Reschedule"
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="d-flex flex-md-row flex-column justify-content-between">
          <div className="">
            <small>Pickup Location</small>
            <div>{data?.source}</div>
          </div>
          <div className="">
            <small>Dropoff Location</small>
            <div>{data?.destination}</div>
          </div>
        </div>
        {stopsList()}
        <hr />

        <div className="d-flex flex-md-row flex-column justify-content-between gap-3">
          {tripData[0]?.rideType === "hourly-trip" && (
            <div>
              <small>Hours</small>
              <div>{data?.time} Hrs</div>
            </div>
          )}
          <div>
            <small>Car Seats</small>
            <div>
              {data?.additionalSeats?.map((res, i) => (
                <div key={i} className="d-flex">
                  <div>
                    {res.type} x {res.count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <UpdateTripFlightInfoContainer data={data} />
          <UpdateTripAdditionalInfoContainer data={data} />
        </div>
        <hr />
        <div className="w-100">
          <div className="d-flex">
            <div
              className="w-100 text-end text-secondary"
              style={{ fontSize: "14px" }}
            >
              Base Rate
            </div>
            <div
              className="text-end text-secondary"
              style={{ width: "200px", fontSize: "14px" }}
            >
              ${Math.ceil(parseFloat(data?.baseRate)).toFixed(2)}
            </div>
          </div>

          {(tripData[0]?.rideType === "oneway-trip" ||
            tripData[0]?.rideType === "round-trip") && (
            <div className="d-flex">
              <div
                className="w-100 text-end text-secondary"
                style={{ fontSize: "14px" }}
              >
                Additional Stops
              </div>
              <div
                className="text-end text-secondary"
                style={{ width: "200px", fontSize: "14px" }}
              >
                ${stopCost().toFixed(2)}
              </div>
            </div>
          )}
          <div className="d-flex">
            <div
              className="w-100 text-end text-secondary"
              style={{ fontSize: "14px" }}
            >
              Meet & Greet
            </div>
            <div
              className="text-end text-secondary"
              style={{ width: "200px", fontSize: "14px" }}
            >
              $
              {data?.meetAndGreet
                ? parseFloat(data?.meetAndGreetCost).toFixed(2)
                : "0.00"}
            </div>
          </div>

          <div className="d-flex">
            <div
              className="w-100 text-end text-secondary"
              style={{ fontSize: "14px" }}
            >
              Prime Time
            </div>
            <div
              className="text-end text-secondary"
              style={{ width: "200px", fontSize: "14px" }}
            >
              ${" "}
              {data?.primeTime
                ? parseFloat(data?.primeTimeCost).toFixed(2)
                : "0.00"}
            </div>
          </div>

          <div className="d-flex">
            <div
              className="w-100 text-end text-secondary"
              style={{ fontSize: "14px" }}
            >
              Car Seats
            </div>
            <div
              className="text-end text-secondary"
              style={{ width: "200px", fontSize: "14px" }}
            >
              ${sumOfCarSeats.toFixed(2)}
            </div>
          </div>
          <div className="d-flex">
            <div
              className="w-100 text-end text-secondary"
              style={{ fontSize: "14px" }}
            >
              Fuel Surcharge ({parseFloat(data?.gratuity)}%)
            </div>
            <div
              className="text-end text-secondary"
              style={{ width: "200px", fontSize: "14px" }}
            >
              ${calculateGratuity().toFixed(2)}
            </div>
          </div>
          <hr />
          <div className="d-flex">
            <div className="w-100 text-end  ">Total</div>
            <div className="text-end  " style={{ width: "200px" }}>
              ${total().toFixed(2)}
            </div>
          </div>
        </div>
        <div>
          {data?.status !== "Completed" && (
            <Button
              loading={isStatusLoading}
              onClick={() => {
                if (data?.status === "Trip Confirmed") {
                  setUpdateDriverData({
                    tripId: params?.id,
                    tripItemId: data?._id,
                  });
                  setShowAssignDriverModal(true);
                  return;
                }

                const datas = {
                  tripId: params?.id,
                  tripItemId: data?._id,
                  status:
                    data?.status === "Pending"
                      ? "Trip Confirmed"
                      : data?.status === "Trip Confirmed"
                        ? "Driver Assigned"
                        : data?.status === "Driver Assigned"
                          ? "Enroute"
                          : data?.status === "Enroute"
                            ? "Arrived"
                            : data?.status === "Arrived"
                              ? "Onboard"
                              : data?.status === "Onboard"
                                ? "Completed"
                                : "",
                };
                dispatch(updateSingleTripStatusDataSliceItem(datas));
                setShowAssignDriverModal(false);
              }}
            >
              {data?.status === "Pending"
                ? "Confirm Trip"
                : data?.status === "Trip Confirmed"
                  ? "Assign Driver"
                  : data?.status === "Driver Assigned"
                    ? "Enroute"
                    : data?.status === "Enroute"
                      ? "Arrived"
                      : data?.status === "Arrived"
                        ? "Onboard"
                        : data?.status === "Onboard"
                          ? "Completed"
                          : ""}
            </Button>
          )}
        </div>
      </div>
      <Modal
        title={"Reschedule Date"}
        centered
        open={showModal}
        onCancel={() => setShowModal(false)}
        okButtonProps={() => {
          disabled;
        }}
        okText={"Re Schedule"}
        onOk={() => {
          const datas = {
            tripId: params?.id,
            tripItemId: data?._id,
            scheduledDate,
            scheduledTime,
          };
          setIsLoading(true);
          dispatch(updateSingleTripDateDataSliceItem(datas));

          setShowModal(false);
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
      {console.log(updateDriverData)}
      <Modal
        centered
        title={"Update Driver"}
        open={showAssignDriverModal}
        footer={false}
        onCancel={() => {
          setShowAssignDriverModal(false);
          setUpdateDriverData([]);
        }}
      >
        <div>
          <select
            className="form-select"
            style={{ width: "260px" }}
            onChange={(e) => {
              let uploadData = updateDriverData;
              uploadData.driverId = e.target.value;
              setUpdateDriverData(uploadData);
            }}
          >
            <option selected hidden>
              Select Driver
            </option>
            {driverList?.map((rey, y) => (
              <option key={y} value={rey._id}>
                {rey.firstName}
              </option>
            ))}
          </select>
          <div className="d-flex gap-3 mt-3 justify-content-center">
            <Button
              loading={isDriverUpdating}
              type="primary"
              onClick={() => {
                setIsDriverUpdating(true);
                dispatch(updateSingleTripDriverDataSliceItem(updateDriverData));
                setIsDriverUpdating(true);

                setShowAssignDriverModal(false);
              }}
            >
              Save
            </Button>
            <Button
              danger
              onClick={() => {
                setShowAssignDriverModal(false);
                setUpdateDriverData([]);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </Badge.Ribbon>
  );
}

export default TripItemListCard;
