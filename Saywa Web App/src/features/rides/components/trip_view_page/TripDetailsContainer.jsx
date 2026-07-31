import AppModal from '@/shared/ui/AppModal';
import { Badge } from '@mui/material';
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';
import MyInputMain from '@/shared/ui/rootComponents/MyInputMain';
import DateTimePicker from '@/features/booking/components/home/DateTimePicker';
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { reScheduleOrderSliceItem } from '@/store/orders/SingleOrderSlice';

function TripDetailsContainer() {
  const dispatch = useDispatch();
  const { isDateUpdating, orders } = useSelector((state) => state?.singleOrder);
  const [showEditModal, setShowEditModal] = useState(false);
  const [pickUpDate, setPickUpDate] = useState("");
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [tripItemId, setTripItemId] = useState("");

  const params = useParams();

  useEffect(() => {
    if (isDateUpdating) {
      setShowEditModal(false);
    }
  }, [isDateUpdating]);

  const tripData = (data, index) => {
    return (
      <div
        className="order-order-card order-order-boxx"
        style={{ padding: "0" }}
      >
        <Badge.Ribbon text={data?.status} color="purple">
          <div style={{ padding: "10px" }}>
            <div style={{ fontSize: "16px", fontWeight: "500" }}>
              Trip {index + 1}
            </div>
            <hr />
            <div className=" d-flex flex-column flex-md-row justify-content-between gap-3">
              <div className="w-100">
                <div style={{ fontSize: "14px", color: "grey" }}>
                  Pickup Location
                </div>
                <div style={{ fontWeight: "bold" }}>{data?.source}</div>
              </div>
              {data?.stops?.length !== 0 && (
                <div className="w-100">
                  <div style={{ fontSize: "14px" }}>Stops</div>
                  <div style={{ fontWeight: "bold" }}>
                    <ol>
                      {data?.stops?.map((res, i) => (
                        <li key={i}>{res?.content}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
              {orders[0]?.rideType !== "hourly-trip" && (
                <div className="w-100">
                  <div style={{ fontSize: "14px", color: "grey" }}>
                    Dropoff Location
                  </div>
                  <div style={{ fontWeight: "bold" }}>{data?.destination}</div>
                </div>
              )}{" "}
              <div className="w-100 d-flex flex-column">
                <div style={{ fontSize: "14px", color: "grey" }}>
                  Pickup date & time
                </div>
                <div className="d-flex flex-wrap align-items-center">
                  <div style={{ fontWeight: "bold" }}>
                    {isDateUpdating
                      ? "Updating...."
                      : `${data?.scheduledDate}, ${data?.scheduledTime}`}
                  </div>
                  {data?.status === "Pending" && !isDateUpdating && (
                    <div
                      className="ms-2"
                      style={{
                        padding: "5px 10px",
                        borderRadius: "40px",
                        fontWeight: "normal",
                        fontSize: "14px",
                        cursor: "pointer",
                        textAlign: "center",
                        background: "#1668dc",
                      }}
                      onClick={() => {
                        setPickUpDate(data?.scheduledDate);
                        setPickupTime(data?.scheduledTime);
                        setTripItemId(data?._id);
                        setShowEditModal(true);
                      }}
                    >
                      Reschedule
                    </div>
                  )}
                </div>
              </div>
            </div>
            <hr />
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <div style={{ fontSize: "14px", color: "grey" }}>
                  Flight Info
                </div>
                <div style={{ fontWeight: "bold" }}>
                  {data?.flightInformation}
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div style={{ fontSize: "14px", color: "grey" }}>
                  Additional Seats
                </div>
                <div style={{ fontWeight: "bold" }}>
                  <ol>
                    {data?.additionalSeats.map((res, i) => (
                      <li>
                        {res?.type} - {res?.count}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div style={{ fontSize: "14px", color: "grey" }}>
                  Additional Info
                </div>
                <div style={{ fontWeight: "bold" }}>
                  {data?.shortDescription}
                </div>
              </div>
            </div>
            <hr />
            <div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Base rate
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  ${data?.baseRate.toFixed(2)}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Additional Stop Cost
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  ${additionalStopCost(data).toFixed(2)}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Prime Time
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  ${(data?.primeTime ? data?.primeTimeCost : 0).toFixed(2)}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Meet & Greet
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  $
                  {(data?.meetAndGreet ? data?.meetAndGreetCost : 0).toFixed(2)}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Car Seats
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  ${calculateSumOfCarseats(data).toFixed(2)}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div
                  className="w-100 text-end"
                  style={{ fontSize: "14px", color: "grey" }}
                >
                  Fuel Surcharge
                </div>
                <div
                  style={{ width: "200px", fontSize: "14px", color: "grey" }}
                  className="text-end"
                >
                  ${calculateGratuity(data).toFixed(2)}
                </div>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <div className="w-100 text-end">Total</div>
                <div style={{ width: "200px" }} className="text-end">
                  ${calculateSum(data).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </Badge.Ribbon>
      </div>
    );
  };

  const calculateSum = (data) => {
    const baseRate = data?.baseRate || 0;
    const primeTime = data?.primeTime ? data?.primeTimeCost : 0;
    const meetAndGreet = data?.meetAndGreet ? data?.meetAndGreetCost : 0;
    const carSeats = calculateSumOfCarseats(data);

    const stopsCost = data?.stops.reduce(
      (total, item) => total + item.amount,
      0,
    );

    return (
      baseRate +
      stopsCost +
      primeTime +
      meetAndGreet +
      carSeats +
      calculateGratuity(data)
    );
  };

  const additionalStopCost = (data) => {
    return data?.stops?.reduce((total, item) => total + item.amount, 0);
  };

  const calculateGratuity = (data) => {
    const baseRate = data?.baseRate || 0;
    const primeTime = data?.primeTime ? data?.primeTimeCost : 0;
    const meetAndGreet = data?.meetAndGreet ? data?.meetAndGreetCost : 0;
    const carSeats = calculateSumOfCarseats(data);
    const gratuity = parseFloat(data?.gratuity);
    const stopsCost = data?.stops.reduce(
      (total, item) => total + item.amount,
      0,
    );
    const sum = baseRate + stopsCost + primeTime + meetAndGreet + carSeats;
    const finalGratuity = (sum * gratuity) / 100;
    return Math.ceil(finalGratuity);
  };

  const calculateSumOfCarseats = (data) => {
    let sum = 0;

    data?.additionalSeats.forEach((element) => {
      let cost = element?.seatCost;
      let count = element?.count;
      sum += cost * count;
    });

    return sum;
  };

  return (
    <div>
      <div>Trip Details</div>
      {orders[0]?.tripdata?.map((trip, index) => (
        <div key={index}>
          <h5 className="mb-3">{tripData(trip, index)}</h5>
        </div>
      ))}

      <AppModal
        centered
        open={showEditModal}
        footer={false}
        onCancel={() => setShowEditModal(false)}
      >
        <div
          className="d-flex flex-column gap-3"
          style={{ background: "black", padding: "15px" }}
        >
          <strong>Reschedule Date & Time</strong>

          <DateTimePicker
            setCurrentDate={(value) => {
              setPickupDateError("");
              setPickUpDate(value);
            }}
            setPickupDateError={(value) => {}}
            pickupDateError={pickupDateError}
            // setPickupTime={setReturnTime}
            setPickupTime={(value) => {
              setPickupTimeError("");
              setPickupTime(value);
            }}
            pickupTimeError={pickupTimeError}
            // disabledDate={currentDate}
            itemDate={pickUpDate}
            itemTime={pickupTime}
          />

          <MyButtonSecondary
            title={isDateUpdating ? "Saving..." : "Reschedule"}
            onClick={() => {
              if (isDateUpdating) {
                return;
              }

              if (pickUpDate === "") {
                setPickupDateError("Please select a date");
                return;
              }
              if (pickupTime === "") {
                setPickupTimeError("Please select a time");
                return;
              }
              const data = {
                tripId: params?.id,
                tripItemId: tripItemId,
                scheduledDate: pickUpDate,
                scheduledTime: pickupTime,
              };

              dispatch(reScheduleOrderSliceItem(data));
              console.log(data);
            }}
          />
        </div>
      </AppModal>
    </div>
  );
}

export default TripDetailsContainer;
