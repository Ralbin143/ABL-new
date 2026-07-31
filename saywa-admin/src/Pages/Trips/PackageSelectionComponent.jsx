import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import dayjs from "dayjs";
import { DatePicker } from "antd";
import customParseFormat from "dayjs/plugin/customParseFormat";
import moment from "moment";
import { setPackageVehicles } from "../../store/Vehicles/VehicleSlice";
import { location } from "../../store/Places/Places";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import TripPackageComponent from "../../Components/new_trip_components/TripPackageComponent";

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
function PackageSelectionComponent() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });
  const dispatch = useDispatch();
  const [hourpickUPLocationError, setHourPickUPLocationError] = useState("");
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [currentDate, setCurrentDate] = useState(formattedDatexxx);
  const [pickupTime, setPickupTime] = useState(timings[0]);
  const [fromLocation, setFromLocation] = useState("");
  const [packageAmount, , setPackageAmount] = useState(0);

  const hourlyOriginRef = useRef();

  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);

  const currentDatex = moment();
  const disabledDate = (date) => {
    return date && date < currentDatex.startOf("day");
  };

  const selectPackage = (res) => {
    if (
      hourlyOriginRef.current.value === null ||
      hourlyOriginRef.current.value === undefined ||
      hourlyOriginRef.current.value === ""
    ) {
      setHourPickUPLocationError("Please select pickup location");
      return;
    }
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
      packageName: res?.PackageName,
      packageAmount,
    };
    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(changeTabIndexState(2));
    if (wayPointsList.length === 0) {
      sessionStorage.setItem("waypoints", "[]");
    }
  };

  return isLoaded ? (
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
      <div className="text-danger">{hourpickUPLocationError}</div>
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
      <TripPackageComponent
        onClick={(value) => {
          selectPackage(value);
        }}
      />
    </div>
  ) : (
    <div>Loading...</div>
  );
}

export default PackageSelectionComponent;
