import React, { useRef } from "react";
import { useState } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { Button, DatePicker } from "antd";
import moment from "moment";
import { location } from "../../store/Places/Places";
import { useDispatch } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { getAllVehicles } from "../../store/Vehicles/VehicleSlice";
import { useSelector } from "react-redux";
import {
  setFromLocation,
  setToLocation,
} from "../../store/HotelTripData/HotelTripData";
import MultiCityTripComponent from "./MultiCityTripComponent";

const libraries = ["places"];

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

function NewAffliatedBookingSelection() {
  const dispatch = useDispatch();
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const [selectedTab, setSelectedTab] = useState("Basic");

  const { fromLocation, toLocation, staffId, hotelId, hotelBookingId } =
    useSelector((state) => state?.hotelTripData);

  const handleTabChange = (tab) => {
    setSelectedTab(tab);
  };

  const tabItem = (item) => ({
    fontWeight: item === selectedTab ? "bold" : "normal",
    cursor: "pointer",
    borderBottom: item === selectedTab ? "3px solid #ccc" : "0",
  });

  const fromLocationRef = useRef();
  // const [fromLocation, setFromLocation] = useState("");
  // const [toLocation, setToLocation] = useState("");

  const dateFormat = "MM-DD-YYYY";

  const formattedDatexxx = moment(new Date()).format("YYYY-MM-DD");
  const [currentDate, setCurrentDate] = useState(formattedDatexxx);
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTime, setPickupTime] = useState(timings[0]);
  const [pickupTimeError, setPickupTimeError] = useState("");

  const toLocationRef = useRef();

  const currentDatex = moment();
  const disabledDate = (date) => {
    return date && date < currentDatex.startOf("day");
  };

  const selectPackage = () => {
    const data = {
      rideType: "hotel-trip",
      source: fromLocationRef.current.value,
      destination: toLocationRef.current.value,
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: 0,
      travelTime: currentDate,
      travelLength: pickupTime,
      hotelId,
      staffId,
      hotelBookingId,
    };
    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(getAllVehicles());
    dispatch(changeTabIndexState(2));
    // if (wayPointsList.length === 0) {
    sessionStorage.setItem("waypoints", "[]");
    // }
  };

  return (
    isLoaded && (
      <div>
        <div
          className="d-flex gap-3"
          style={{ borderBottom: "1px solid #ccc" }}
        >
          <div
            style={tabItem("Basic")}
            onClick={() => handleTabChange("Basic")}
          >
            Regular
          </div>
          <div
            style={tabItem("Multi-City")}
            onClick={() => handleTabChange("Multi-City")}
          >
            Multi City
          </div>
        </div>

        {selectedTab === "Basic" ? (
          <div className="d-flex gap-3 align-items-end mt-3">
            <div className="d-flex flex-column mt-2">
              <small>Pickup Location</small>
              <Autocomplete>
                <input
                  type="text"
                  className="form-control"
                  ref={fromLocationRef}
                  value={fromLocation}
                  onBlur={(e) => {
                    console.log(fromLocationRef.current.value);

                    dispatch(setFromLocation(fromLocationRef.current.value));
                  }}
                  onChange={(e) => {
                    dispatch(setFromLocation(e.target.value));
                  }}
                />
              </Autocomplete>
            </div>
            <div className="d-flex flex-column mt-2">
              <small>Dropoff Location</small>
              <Autocomplete>
                <input
                  type="text"
                  className="form-control"
                  ref={toLocationRef}
                  value={toLocation}
                  onBlur={(e) => {
                    dispatch(setToLocation(toLocationRef.current.value));
                  }}
                  onChange={(e) => {
                    dispatch(setToLocation(e.target.value));
                  }}
                />
              </Autocomplete>
            </div>
            <div>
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
            <div>
              <Button onClick={() => selectPackage()}>Book Now</Button>
            </div>
          </div>
        ) : selectedTab === "Multi-City" ? (
          <div className="d-flex gap-3 mt-3">
            <MultiCityTripComponent />
          </div>
        ) : null}
      </div>
    )
  );
}

export default NewAffliatedBookingSelection;
