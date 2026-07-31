import { useEffect, useRef, useState } from "react";
import "./bookingform.css";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { useDispatch } from "react-redux";
import DraggableWaypoints from "./DraggableWaypoints";
import { wayPoints } from "../../store/WaypointSlice.js";
import { useSelector } from "react-redux";
import moment from "moment/moment";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { toast, ToastContainer } from "react-toastify";
import { location } from "../../store/Places/Places";
import { changeTabIndexState } from "../../store/Trips/TripSlice.js";

import {
  getAllVehicles,
  setPackageVehicles,
} from "../../store/Vehicles/VehicleSlice.js";

// ----------------------------------[Configurations]----------------------------------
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

dayjs.extend(customParseFormat);
const dateFormat = "MM-DD-YYYY";
const libraries = ["places"];
const today = new Date();
const formattedDatexxx = `${today.getDate().toString().padStart(2, "0")}-${(
  today.getMonth() + 1
)
  .toString()
  .padStart(2, "0")}-${today.getFullYear()}`;
// ----------------------------------[Custom Styles]----------------------------------

function BookingForm() {
  // ----------------------------------[Load Map]----------------------------------
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  // ----------------------------------[States]----------------------------------

  const [pickUPLocationError, setPickUPLocationError] = useState("");
  const [hourpickUPLocationError, setHourPickUPLocationError] = useState("");
  const [dropLocationError, setDropLocationError] = useState("");
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [oneWayTrip, setOneWayTrip] = useState(true);
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");
  const [currentDate, setCurrentDate] = useState(formattedDatexxx);
  const [pickupTime, setPickupTime] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [toastError, setToastError] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [fromLocation, setFromLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [returnTrip, setReturnTrip] = useState("No");
  const [returnDate, setReturnDate] = useState(formattedDatexxx);
  const [returnTime, setReturnTime] = useState("12:00 PM");
  const [tripType, setTripType] = useState("one-way");
  const [packageAmount, , setPackageAmount] = useState(0);
  // ----------------------------------[Refs]----------------------------------
  const originRef = useRef();
  const hourlyOriginRef = useRef();
  const destinationRef = useRef();
  const hourlyRef = useRef();

  // ----------------------------------[Store]----------------------------------
  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);

  const dispatch = useDispatch();

  // ----------------------------------[Round current time to selected Time]----------------------------------
  function roundToNearest15Minutes(time) {
    const [hour, minute, period] = time.match(/(\d+):(\d+) (AM|PM)/).slice(1);
    const roundedMinute = Math.ceil(minute / 15) * 15;
    if (roundedMinute === 60) {
      return `${hour}:00 ${period}`;
    } else {
      const newPeriod = hour < 12 ? "AM" : "PM";
      const roundedHour = hour % 12 || 12;
      return `${String(roundedHour)}:${String(roundedMinute)} ${newPeriod}`;
    }
  }

  useEffect(() => {
    dispatch(wayPoints([]));
    sessionStorage.removeItem("waypoints");
  }, []);

  useEffect(() => {
    const now = new Date();
    const currentHours = now.getHours();
    var currentMinutes = now.getMinutes();

    if (currentMinutes > 45) {
      currentMinutes = currentHours + 1;
    }
    const period = currentHours >= 12 ? "PM" : "AM";
    const roundedTimings = roundToNearest15Minutes(
      `${currentHours % 12 || 12}:${String(currentMinutes).padStart(
        2,
        "0"
      )} ${period}`
    );
    setTimeout(() => {
      setPickupTime(`${roundedTimings}`);
    }, 100);
  }, []);

  // ----------------------------------[Handle Sessiondata]----------------------------------
  useEffect(() => {
    const data = JSON.parse(sessionStorage.getItem("locationData"));
    if (data) {
      setOneWayTrip(data.rideType === "oneway-trip");
      setCurrentDate(data.pickupDate);
    } else {
      setOneWayTrip("oneway-trip");
      const today = new Date();
      const formattedDate = `${today.getDate().toString().padStart(2, "0")}-${(
        today.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}-${today.getFullYear()}`;
      setCurrentDate(formattedDate);
    }
    setFromLocation(data?.source);
    setDropLocation(data?.destination);
    setSelectedTime(data?.hour);
    setPickupTime(data?.pickupTime);
    // eslint-disable-next-line
  }, []);

  // ----------------------------------[Current Data]----------------------------------
  useEffect(() => {
    const today = new Date();
    const formattedDate = `${today.getDate().toString().padStart(2, "0")}-${(
      today.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}-${today.getFullYear()}`;
    setCurrentDate(formattedDate);
  }, []);

  const pickUpContainer = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "5px",
  };

  let sumOfKms = 0;
  let sumOfTime = 0;

  async function calculateRoute() {
    try {
      if (
        originRef.current.value === "" ||
        destinationRef.current.value === ""
      ) {
        setPickUPLocationError("Required");
        setDropLocationError("Rquired");
      } else {
        // eslint-disable-next-line no-undef
        const directionsService = new google.maps.DirectionsService();
        const results = await directionsService.route({
          origin: originRef.current.value,
          destination: destinationRef.current.value,
          // eslint-disable-next-line no-undef
          travelMode: google.maps.TravelMode.DRIVING,
        });

        results.routes[0].legs.forEach((leg) => {
          sumOfKms += leg.distance.value; // Changed 'step.distance.value' to 'leg.distance.value'
          sumOfTime += parseInt(leg.duration.value); // Changed 'step.distance.value' to 'leg.distance.value'
        });

        setDistance(sumOfKms);
        setDuration(sumOfTime);
      }
    } catch (error) {
      alert("Directions not available");
    }
  }

  const getDistance = async (from, to) => {
    const directionsService = new window.google.maps.DirectionsService();

    const waypointsTT = wayPointsList?.map((item) => ({
      location: item?.content,
      stopover: true,
    }));

    const request = {
      origin: from,
      destination: to,
      optimizeWaypoints: true,
      waypoints: waypointsTT,
      provideRouteAlternatives: true,
      avoidFerries: true,
      unitSystem: window.google.maps.UnitSystem.IMPERIAL,
      travelMode: window.google.maps.TravelMode.DRIVING,
      // draggable: false,
    };

    return new Promise((resolve, reject) => {
      directionsService.route(request, (result, status) => {
        if (status === "OK") {
          resolve(result.routes);
        } else {
          reject(new Error("Directions request failed due to " + status));
        }
      });
    });
  };

  const reserveAction = async () => {
    var hours = 0;
    dispatch(getAllVehicles());

    if (wayPointsList.some((item) => item.content.includes("Task"))) {
      setToastError(true);
      setToastMessage("Please select/remove empty stop");
      return;
    }

    if (
      originRef.current.value === "" ||
      originRef.current.value === undefined ||
      originRef.current.value === null
    ) {
      setPickUPLocationError("Please select pickup location");
      setToastMessage("Please select pickup location");
      setToastError(true);
      return;
    }
    if (
      destinationRef.current.value === "" ||
      destinationRef.current.value === undefined ||
      destinationRef.current.value === null
    ) {
      setDropLocationError("Please select dropoff location");
      setToastMessage("Please select dropoff location");
      setToastError(true);
      return;
    }
    if (
      currentDate === "" ||
      currentDate === undefined ||
      currentDate === null
    ) {
      setPickupDateError("Please select date");
      setToastMessage("Please select date");
      setToastError(true);
      return;
    }
    if (pickupTime === "" || pickupTime === null || pickupTime === undefined) {
      setPickupTimeError("Please select time");
      setToastMessage("Please select time");
      setToastError(true);
      return;
    }

    if (hourlyRef.current && hourlyRef.current.value !== undefined) {
      // Now you can safely use hourlyRef.current.value
      hours = parseInt(hourlyRef.current.value);
    } else {
      hours = 0; // Default value if hourlyRef.current.value is not available
    }

    const distanceAndTime = await getDistanceAndTime(
      originRef.current.value,
      destinationRef.current.value
    );

    const data = {
      rideType: returnTrip === "Yes" ? "round-trip" : "oneway-trip",
      source: originRef.current.value,
      destination: destinationRef.current.value,
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: hours,
      travelTime: distanceAndTime?.hour,
      travelLength: distanceAndTime?.distance,
      returnDate,
      returnTime,
    };

    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(changeTabIndexState(2));
    if (wayPointsList.length === 0) {
      sessionStorage.setItem("waypoints", "[]");
    }
  };

  const getDistanceAndTime = async (from, to) => {
    const data = await getDistance(from, to);

    let totalKmsxx = 0;
    let totalTimexx = 0;

    data[0]?.legs.forEach((leg, i) => {
      totalKmsxx += parseFloat(leg.distance.value);
      totalTimexx += parseFloat(leg.duration.value);
    });

    return {
      distance: ((totalKmsxx / 1000) * 0.621371).toFixed(2),
      hour: totalTimexx,
    };
  };

  const mapSelector = () => {
    return (
      <div className="d-flex flex-column align-items-center">
        <div className="d-flex flex-column w-100">
          <small>Pickup Address</small>
          <Autocomplete>
            <input
              className="form-control"
              type="text"
              value={fromLocation}
              ref={originRef}
              onBlur={() => {
                setFromLocation(originRef.current.value);
              }}
              onChange={(e) => {
                setFromLocation(e.target.value);
                setPickUPLocationError("");
              }}
              placeholder="Search Location"
            />
          </Autocomplete>
          <div className="text-danger">{pickUPLocationError}</div>
        </div>
        <DraggableWaypoints />
        {wayPointsList.length < 4 ? (
          <div
            className="mt-2"
            style={{
              padding: "6px 13px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => addWaypoint()}
          >
            <span
              style={{ fontSize: "13px", lineHeight: "0", fontWeight: "bold" }}
            >
              +{" "}
            </span>
            <span style={{ fontSize: "13px" }}>Add Stop</span>
          </div>
        ) : null}
        <div className="d-flex flex-column w-100  mt-2">
          <small>Dropoff Location</small>
          <Autocomplete onPlaceChanged={() => calculateRoute()}>
            <input
              type="text"
              className="form-control"
              value={dropLocation}
              ref={destinationRef}
              onBlur={() => {
                setDropLocation(destinationRef.current.value);
              }}
              onChange={(e) => {
                setDropLocation(e.target.value);
                setDropLocationError("");
              }}
              placeholder="Search Location"
            />
          </Autocomplete>
          <div className="text-danger">{dropLocationError}</div>
        </div>
      </div>
    );
  };

  // Waypoints
  const addWaypoint = () => {
    if (wayPointsList.length < 4) {
      const newWaypoint = {
        id: (wayPointsList.length + 1).toString(),
        content: "Task " + (wayPointsList.length + 1),
        amount: 40,
      };

      const updatedWayPointsList = [...wayPointsList, newWaypoint];
      dispatch(wayPoints(updatedWayPointsList));
      sessionStorage.setItem("waypoints", JSON.stringify(updatedWayPointsList));
    }
  };

  useEffect(() => {
    if (toastError) {
      toast.error(toastMessage, {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setToastError(false);
    }
    // eslint-disable-next-line
  }, [toastError]);

  const reserveHourlyAction = () => {
    dispatch(getAllVehicles());
    if (hourlyOriginRef.current.value === "") {
      setHourPickUPLocationError("Please select Pickup Location");
      setToastMessage("Please select Pickup Location");
      setToastError(true);
      return;
    }

    if (currentDate === "") {
      setPickupDateError("Please select Pickup Date");
      setToastMessage("Please select Pickup Date");
      setToastError(true);
      return;
    }

    const data = {
      rideType: oneWayTrip ? "oneway-trip" : "hourly-trip",
      source: hourlyOriginRef.current.value,
      destination: "",
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: hourlyRef.current.value,
      travelTime: duration,
      travelLength: distance,
    };
    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    sessionStorage.setItem("waypoints", "[]");
    dispatch(changeTabIndexState(2));
  };

  if (!isLoaded) {
    return <div>Loading...</div>; // Or any loading indicator
  }

  // Get the current date
  const currentDatex = moment();

  // Function to disable dates before the current date
  const disabledDate = (date) => {
    return date && date < currentDatex.startOf("day");
  };

  const selectPackage = (res) => {
    dispatch(setPackageVehicles(res?.vehicles));
    const data = {
      rideType: "package-trip",
      source: hourlyOriginRef.current.value,
      destination: "",
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: 0,
      travelTime: "",
      travelLength: "",
      packageAmount,
      returnDate,
      returnTime,
    };
    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(changeTabIndexState(2));
    if (wayPointsList.length === 0) {
      sessionStorage.setItem("waypoints", "[]");
    }
  };

  return (
    <div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className=" d-flex flex-column">
        <div className="d-flex justify-content-center">
          <div
            className="bookingSelectorParent p-3"
            style={{
              textAlign: "center",
              width: "200px",
              cursor: "pointer",
              color: "white",
              fontWeight: "900",
              background: tripType === "one-way" ? "#c19b65" : "black",
            }}
            onClick={() => {
              setOneWayTrip(true);
              setTripType("one-way");
              dispatch(wayPoints([]));
              sessionStorage.removeItem("waypoints");
              const existingData = JSON.parse(
                sessionStorage.getItem("locationData")
              );
              const updatedData = {
                ...existingData,
                destination: "",
              };
              sessionStorage.setItem(
                "locationData",
                JSON.stringify(updatedData)
              );
            }}
          >
            One Way
          </div>
          <div
            className="bookingSelectorParent p-3"
            style={{
              textAlign: "center",
              width: "200px",
              cursor: "pointer",
              color: "white",
              fontWeight: "900",
              background: tripType === "hourly" ? "#c19b65" : "black",
            }}
            onClick={() => {
              setOneWayTrip(false);
              setTripType("hourly");
            }}
          >
            Hourly
          </div>
        </div>
        {tripType === "one-way" ? (
          <div>
            <div className="p-4 pickupContainer" style={pickUpContainer}>
              {mapSelector()}
              <div className="d-flex flex-column ">
                <small>Pickup Date</small>
                <DatePicker
                  className="form-control"
                  disabledDate={disabledDate}
                  allowClear={false}
                  format={dateFormat}
                  // value={currentDate}
                  // defaultValue={dayjs(currentDate, dateFormat)}
                  onChange={(date, dateString) => {
                    setCurrentDate(dateString);
                    setPickupDateError("");
                  }}
                />
                <div className="text-danger">{pickupDateError}</div>
              </div>
              <div className="d-flex flex-column ">
                <small>Pickup Time</small>
                <select
                  className="form-select"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                >
                  {timings.map((res, i) => (
                    <option value={res} key={i}>
                      {res}
                    </option>
                  ))}
                </select>
                <div className="text-danger">{pickupTimeError}</div>
              </div>

              <div className="d-flex flex-column w-100 pkp-container mt-2">
                <small>Return Trip</small>
                <div className="d-flex mt-2">
                  <div
                    style={{
                      cursor: "pointer",
                      textAlign: "center",
                      background: returnTrip === "Yes" ? "white" : "#1e1e1e",
                      color: returnTrip === "Yes" ? "#1e1e1e" : "white",
                      border: "1px solid white",
                      width: "100%",
                      borderRadius: "5px 0 0 5px",
                      padding: "5px",
                    }}
                    onClick={() => setReturnTrip("Yes")}
                  >
                    Yes
                  </div>
                  <div
                    style={{
                      cursor: "pointer",
                      textAlign: "center",
                      background: returnTrip === "No" ? "white" : "#1e1e1e",
                      color: returnTrip === "No" ? "#1e1e1e" : "white",
                      border: "1px solid white",
                      width: "100%",
                      borderRadius: "0 5px 5px 0",
                      padding: "5px",
                    }}
                    onClick={() => setReturnTrip("No")}
                  >
                    No
                  </div>
                </div>
              </div>

              <div
                className="d-flex flex-column align-items-center roundTripContainer"
                style={{
                  overflow: "auto",
                  height: returnTrip === "No" ? "0" : "200px",
                }}
              >
                <div className="d-flex flex-column w-100 pkp-container">
                  <small>Return Date & Time</small>
                  <DatePicker
                    className="form-control"
                    disabledDate={disabledDate}
                    allowClear={false}
                    format={dateFormat}
                    // defaultValue={dayjs(currentDate, dateFormat)}
                    onChange={(date, dateString) => {
                      // setCurrentDate(dateString);
                      setReturnDate(dateString);
                      // setPickupDateError("");
                    }}
                  />

                  <div className="d-flex flex-column ">
                    <small>Pickup Time</small>
                    <select
                      className="form-select"
                      value={returnTime}
                      onChange={(e) => setReturnTime(e.target.value)}
                    >
                      {timings.map((res, i) => (
                        <option value={res} key={i}>
                          {res}
                        </option>
                      ))}
                    </select>
                    <div className="text-danger">{pickupTimeError}</div>
                  </div>
                </div>
              </div>

              <div
                className="text-center mt-3 reserveButtonHome"
                onClick={() => reserveAction()}
              >
                Reserve Now
              </div>
            </div>
          </div>
        ) : tripType === "hourly" ? (
          <div>
            <div className="p-4 pickupContainer" style={pickUpContainer}>
              <div>
                <div className="d-flex flex-column align-items-center">
                  <div className="d-flex flex-column w-100 ">
                    <small>Pickup Address</small>
                    <Autocomplete>
                      <input
                        type="text"
                        className="form-control"
                        ref={hourlyOriginRef}
                        value={fromLocation}
                        onBlur={(e) => {
                          setFromLocation(hourlyOriginRef.current.value);
                        }}
                        onChange={(e) => {
                          setFromLocation(e.target.value);
                          setHourPickUPLocationError("");
                        }}
                      />
                    </Autocomplete>
                    <div className="text-danger">{hourpickUPLocationError}</div>
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column ">
                <small>Pickup Date</small>
                <DatePicker
                  className="form-control"
                  disabledDate={disabledDate}
                  allowClear={false}
                  format={dateFormat}
                  // defaultValue={dayjs(currentDate, dateFormat)}
                  onChange={(date, dateString) => {
                    setCurrentDate(dateString);
                    setPickupDateError("");
                  }}
                />
                <div className="text-danger">{pickupDateError}</div>
              </div>
              <div className="d-flex flex-column  ">
                <small>Pickup Time </small>
                <select
                  className="form-select"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                >
                  {timings.map((res, i) => (
                    <option value={res} key={i}>
                      {res}
                    </option>
                  ))}
                </select>
              </div>
              <div className="d-flex flex-column  ">
                <small>For Hours</small>
                <select
                  className="form-select"
                  value={selectedTime}
                  ref={hourlyRef}
                  onChange={(e) => setSelectedTime(e.target.value)}
                >
                  <option value={1}>1 Hr</option>
                  <option value={2}>2 Hr</option>
                  <option value={3}>3 Hr</option>
                  <option value={4}>4 Hr</option>
                  <option value={5}>5 Hr</option>
                  <option value={6}>6 Hr</option>
                  <option value={7}>7 Hr</option>
                  <option value={8}>8 Hr</option>
                  <option value={9}>9 Hr</option>
                  <option value={10}>10 Hr</option>
                  <option value={11}>11 Hr</option>
                  <option value={12}>12 Hr</option>
                  <option value={13}>13 Hr</option>
                  <option value={14}>14 Hr</option>
                </select>
              </div>
              <div
                className="text-center mt-3 reserveButtonHome"
                onClick={() => reserveHourlyAction()}
              >
                Reserve Now
              </div>
            </div>
          </div>
        ) : tripType === "package" ? (
          <div>
            <label>Pickup Location</label>
            <Autocomplete>
              <input
                type="text"
                className="form-control mt-4"
                ref={hourlyOriginRef}
                value={fromLocation}
                onBlur={(e) => {
                  setFromLocation(hourlyOriginRef.current.value);
                }}
                onChange={(e) => {
                  setFromLocation(e.target.value);
                  setHourPickUPLocationError("");
                }}
              />
            </Autocomplete>
            <div className="d-flex flex-column mt-2">
              <small>Pickup Date</small>
              <DatePicker
                className="form-control"
                disabledDate={disabledDate}
                allowClear={false}
                format={dateFormat}
                // defaultValue={dayjs(currentDate, dateFormat)}
                onChange={(date, dateString) => {
                  setCurrentDate(dateString);
                  setPickupDateError("");
                }}
              />
              <div className="text-danger">{pickupDateError}</div>
            </div>
            <div className="d-flex flex-column mt-2">
              <small>Pickup Time</small>
              <select
                className="form-select"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
              >
                {timings.map((res, i) => (
                  <option value={res} key={i}>
                    {res}
                  </option>
                ))}
              </select>
              <div className="text-danger">{pickupTimeError}</div>
            </div>
            <TripPackageComponent onClick={(value) => selectPackage(value)} />
          </div>
        ) : null}
        <div className="w-100"></div>
      </div>
    </div>
  );
}

export default BookingForm;
