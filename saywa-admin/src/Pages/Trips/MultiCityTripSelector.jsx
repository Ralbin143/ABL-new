import { Button, DatePicker, Input } from "antd";
import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { useSelector } from "react-redux";
import { getAllVehicles } from "../../store/Vehicles/VehicleSlice";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import moment from "moment";

const dateFormat = "MM-DD-YYYY";
const libraries = ["places"];
const today = new Date();
const formattedDatexxx = `${today.getDate().toString().padStart(2, "0")}-${(
  today.getMonth() + 1
)
  .toString()
  .padStart(2, "0")}-${today.getFullYear()}`;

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

function MultiCityTripSelector() {
  const dispatch = useDispatch();
  const { tabIndexState } = useSelector((state) => state?.trips);

  const [fromLocation, setFromLocation] = useState("");
  const [pickUPLocationError, setPickUPLocationError] = useState("");
  const [currentDate, setCurrentDate] = useState(formattedDatexxx);
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");

  const originRef = useRef();

  const currentDatex = moment();
  const disabledDate = (date) => {
    return date && date < currentDatex.startOf("day");
  };
  return (
    <div>
      <div className="d-flex gap-3">
        <div className="d-flex flex-column">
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
      </div>
    </div>
  );
}

export default MultiCityTripSelector;
