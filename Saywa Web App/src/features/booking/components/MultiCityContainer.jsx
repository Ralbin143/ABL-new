import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { useNavigate } from "react-router-dom";
import { location } from '@/store/Places';
import { activeStepx } from '@/store/StepperSlice';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import { Button } from '@mui/material';
import AppModal from '@/shared/ui/AppModal';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  Autocomplete as MuiAutocomplete,
  Popper,
  TextField,
} from "@mui/material";
import { setBookingFormTab } from '@/store/appSettings/AppSettingsSlice';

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
function CustomPopper(props) {
  return (
    <Popper
      {...props}
      sx={{
        "& .MuiAutocomplete-paper": {
          backgroundColor: "#4e4e4e",
          color: "#fff",
        },
        "& .MuiAutocomplete-option": {
          color: "#fff",
          "&:hover": {
            backgroundColor: "#333",
          },
          "&[aria-selected='true']": {
            backgroundColor: "#444",
          },
        },
      }}
    />
  );
}

function MultiCityTripComponent() {
  const Navigate = useNavigate();

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const fromLocationRef = useRef();
  const toLocationRef = useRef();
  const dispatch = useDispatch();

  const [fromLocations, setFromLocations] = useState("");
  const [toLoction, setToLoction] = useState("");
  const [flagDateSeting, setFlagDateSeting] = useState(true);
  const [currentDate, setCurrentDate] = useState(null);
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupDateErrorr, setPickupDateErrorr] = useState("");
  const [pickupTime, setPickupTime] = useState();
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [pickUPLocationError, setPickUPLocationError] = useState("");
  const [dropPLocationError, setDropPLocationError] = useState("");
  const [multiCityErrors, setMultiCityErrors] = useState([]);
  const [oneWayTripModel, setOneWayTripModel] = useState(false);

  const currentDates = new Date();
  const startHour = flagDateSeting
    ? (currentDates.getMinutes() + 90) % 60 <= 30
      ? currentDates.getHours() + Math.floor(90 / 60) + 1
      : currentDates.getHours() + Math.floor(90 / 60)
    : 0;
  const startMinute = flagDateSeting
    ? (currentDates.getMinutes() + 90) % 60
    : 0;

  const resetHour =
    (startHour >= 23 && startMinute >= 45) || startHour >= 24 ? 0 : startHour;
  const restMinute =
    (startHour >= 23 && startMinute >= 45) || startHour >= 24 ? 0 : startMinute;

  const sHour =
    restMinute >= 0 && restMinute <= 15
      ? resetHour
      : restMinute > 15 && restMinute <= 30
        ? resetHour
        : restMinute > 30 && restMinute <= 45
          ? resetHour
          : restMinute < 59 && restMinute >= 46
            ? resetHour + 1
            : "";

  const sMinute =
    restMinute === 0
      ? 0
      : restMinute >= 0 && restMinute <= 15
        ? 15
        : restMinute > 15 && restMinute <= 30
          ? 30
          : restMinute > 30 && restMinute <= 45
            ? 45
            : restMinute <= 59 && restMinute > 45
              ? 0
              : "";
  const timeSlots = Array.from(
    new Array((24 - sHour) * 4 - Math.floor(sMinute / 15)),
  ).map((_, index) => {
    const totalMinutes = sMinute + index * 15;
    const currentHour = (sHour + Math.floor(totalMinutes / 60)) % 24;
    const currentMinute = totalMinutes % 60;
    let period = "AM";

    if (currentHour >= 12) {
      period = "PM";
    }

    const formattedHour = currentHour % 12 === 0 ? 12 : currentHour % 12;
    const formattedMinute = currentMinute === 0 ? "00" : currentMinute;

    return `${formattedHour}:${formattedMinute} ${period}`;
  });

  const validateTrips = () => {
    const newErrors = locationList.map((trip, index) => {
      const error = {};
      Object.entries(trip).forEach(([key, value]) => {
        if (typeof value === "string" && (!value || value.trim() === "")) {
          error[key] = "Required";
        }

        // if (!value || value.trim() === "") {
        //   error[key] = `Required`;
        // }

        // if ((key === "pickupDate" || key === "pickupTime") && !value) {
        //   error[key] = "Required";
        // }
      });

      return error;
    });
    setMultiCityErrors(newErrors);

    const hasErrors = newErrors.some((err) => Object.keys(err).length > 0);

    return hasErrors;
  };

  const selectPackage = async () => {
    if (validateTrips()) return;

    if (fromLocationRef.current.value === "") {
      setPickUPLocationError("Required");
      return;
    }
    if (toLocationRef.current.value === "") {
      setDropPLocationError("Required");
      return;
    }

    if (
      currentDate === undefined ||
      currentDate === null ||
      currentDate === ""
    ) {
      setPickupDateErrorr("Please choose pickup date");
      return;
    }

    if (pickupTime === null || pickupTime === undefined || pickupTime === "") {
      setPickupTimeError("Please choose pickup time");
      return;
    }

    if (locationList.length === 0) {
      setOneWayTripModel(true);
      return;
    }

    const data = {
      rideType: "multi-city-trip",
      source: fromLocationRef.current.value,
      destination: toLocationRef.current.value,
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: 0,
      travelTime: 0,
      travelLength: await calculateTotalDistance(),
      returnTrip: [],
      returnDistances: 0,
      seats: [],
      gratuity: "8",
      multicityData: locationList,
      additionalPassengerDetails: [
        {
          passengerName: "",
          passengerContactNo: "",
        },
      ],
    };

    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(activeStepx(0));
    Navigate("/reservation");
    sessionStorage.setItem("waypoints", "[]");
  };

  const [locationList, setLocationList] = useState([]);

  const addAnotherLocation = () => {
    if (fromLocationRef.current.value === "") {
      setPickUPLocationError("Required");
      return;
    }
    if (toLocationRef.current.value === "") {
      setDropPLocationError("Required");
      return;
    }

    if (
      currentDate === undefined ||
      currentDate === null ||
      currentDate === ""
    ) {
      setPickupDateErrorr("Please choose pickup date");
      return;
    }

    let fromValue = "";

    if (locationList.length > 0) {
      fromValue = locationList[locationList.length - 1].to;
    } else {
      fromValue = toLocationRef.current?.value || "";
    }

    const data = {
      from: fromValue,
      to: "",
      pickupDate:
        locationList.length > 0
          ? (locationList[locationList.length - 1]?.pickupDate ?? "")
          : currentDate,
      pickupTime: timings[0],
      additionalSeats: [],
      gratuity : "8",
      status: "Pending",
    };

    setLocationList([...locationList, data]);
  };

  const updateLocationField = async (index, field, value) => {
    const updatedList = [...locationList];
    updatedList[index][field] = value;
    setLocationList(updatedList);
  };

  const removeItem = (index) => {
    const updatedList = locationList.filter((_, i) => i !== index);
    setLocationList(updatedList);
  };

  const calculateTotalDistance = async () => {
    try {
      let totalDistance = 0;
      const directionsService = new window.google.maps.DirectionsService();
      const results = await directionsService.route({
        origin: fromLocationRef.current.value,
        destination: toLocationRef.current.value,
        // eslint-disable-next-line no-undef
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      results.routes[0].legs.forEach((leg) => {
        const distanceStr = leg.distance.text;
        const distanceNum = parseFloat(distanceStr);

        totalDistance += distanceNum;
        // sumOfTime += parseInt(leg.duration.value);
      });

      return totalDistance;
    } catch (error) {}
  };

  useEffect(() => {
    const data = JSON.parse(sessionStorage.getItem("locationData"));
    if (data) {
      setFromLocations(data?.source || "");
      setToLoction(data?.destination || "");

      setLocationList(data?.multicityData || []);

      // Prefer stored date/time if exists, otherwise default to today's date
      setCurrentDate(data?.pickupDate || "");
      setPickupTime(data?.pickupTime || "");
    } else {
      // Default values when no session data exists
      setCurrentDate(null);
      setPickupTime("");
    }
  }, []);

  const onewayTripData = async () => {
    const data = {
      rideType: "oneway-trip",
      source: fromLocationRef.current.value,
      destination: toLocationRef.current.value,
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      hour: 0,
      travelTime: 0,
      travelLength: await calculateTotalDistance(),
      returnTrip: [],
      returnDistances: 0,
      seats: [],
      gratuity: "8",
      multicityData: locationList,
      additionalPassengerDetails: [
        {
          passengerName: "",
          passengerContactNo: "",
        },
      ],
    };

    dispatch(location(data));
    dispatch(setBookingFormTab("oneway-trip"));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    setOneWayTripModel(false);
  };

  return (
    isLoaded && (
      <div>
        <div className="d-flex flex-column flex-md-row gap-3  mt-3">
          <div className="d-flex flex-column w-100">
            <div className="d-flex flex-column mt-2 pkp-container w-100">
              <small>Pickup Location</small>
              <Autocomplete
                options={{
                  componentRestrictions: { country: ["us", "ca", "cr"] }, // Restrict to US and Canada
                }}
              >
                <input
                  type="text"
                  className="emptyInputOne"
                  ref={fromLocationRef}
                  value={fromLocations}
                  onBlur={(e) => {
                    setFromLocations(fromLocationRef.current.value);
                    setPickUPLocationError("");
                  }}
                  onChange={(e) => {
                    setPickUPLocationError("");
                    setFromLocations(e.target.value);
                  }}
                />
              </Autocomplete>{" "}
              <div className="text-danger">{pickUPLocationError}</div>
            </div>
            <div className="d-flex flex-column mt-2 pkp-container">
              <small>Dropoff Location</small>
              <Autocomplete
                options={{
                  componentRestrictions: { country: ["us", "ca", "cr"] },
                }}
              >
                <input
                  type="text"
                  className="emptyInputOne"
                  ref={toLocationRef}
                  value={toLoction}
                  onBlur={(e) => {
                    setToLoction(toLocationRef.current.value);
                  }}
                  onChange={(e) => {
                    setDropPLocationError("");
                    setToLoction(e.target.value);
                    // dispatch(setToLocation(e.target.value));
                  }}
                />
              </Autocomplete>{" "}
              <div className="text-danger">{dropPLocationError}</div>
            </div>
          </div>

          <div className="w-100">
            <div className="d-flex flex-column">
              <div className="d-flex flex-column mt-2 pkp-container">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <small>Pickup Date</small>
                  <DatePicker
                    className="plain-date-picker  ms-3"
                    style={{ marginTop: "10px" }}
                    value={
                      currentDate &&
                      dayjs(currentDate, ["MM-DD-YYYY", "YYYY-MM-DD"])
                    }
                    shouldDisableDate={(current) => current && current < dayjs().startOf("day")}
                    format={"MM-DD-YYYY"}
                    onChange={(date) => {
                      setPickupDateErrorr("");
                      setCurrentDate(date ? date.format("MM-DD-YYYY") : "");
                    }}
                  />
                  <small className="text-danger">{pickupDateErrorr}</small>
                </LocalizationProvider>
              </div>
            </div>
            <div className="d-flex flex-column mt-2 pkp-container">
              <small>Pickup Time</small>

              <select
                className="emptyInputOne"
                value={pickupTime}
                defaultValue={pickupTime}
                onChange={(e) => {
                  setPickupTimeError("");
                  setPickupTime(e.target.value);
                }}
              >
                <option selected hidden value={""}></option>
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

        <div>
          {locationList.map((res, i) => (
            <div>
              <hr className="w-100" />
              <div className="d-flex flex-column flex-md-row gap-3" key={i}>
                <hr className="d-bloc d-md-none" />
                <div className="d-flex flex-column w-100">
                  <div className="d-flex flex-column mt-2 pkp-container">
                    <small>Pickup Location {i + 2}</small>
                    <Autocomplete
                      options={{
                        componentRestrictions: { country: ["us", "ca", "cr"] }, // Restrict to US and Canada
                      }}
                    >
                      <input
                        type="text"
                        className="emptyInputOne"
                        value={res.from}
                        onChange={(e) =>
                          updateLocationField(i, "from", e.target.value)
                        }
                        onBlur={(e) =>
                          updateLocationField(i, "from", e.target.value)
                        }
                      />
                    </Autocomplete>{" "}
                    <small className="text-danger">
                      {multiCityErrors[i]?.from}
                    </small>
                  </div>
                  <div className="d-flex flex-column mt-2 pkp-container">
                    <small>Dropoff Location {i + 2}</small>
                    <Autocomplete
                      options={{
                        componentRestrictions: { country: ["us", "ca", "cr"] }, // Restrict to US and Canada
                      }}
                    >
                      <input
                        type="text"
                        className="emptyInputOne"
                        value={res.to}
                        onChange={(e) =>
                          updateLocationField(i, "to", e.target.value)
                        }
                        onBlur={(e) =>
                          updateLocationField(i, "to", e.target.value)
                        }
                      />
                    </Autocomplete>

                    <small className="text-danger">
                      {multiCityErrors[i]?.to}
                    </small>
                  </div>
                </div>
                <div className="d-flex flex-column w-100">
                  <div className="d-flex flex-column mt-2 pkp-container">
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <small>Pickup Date</small>
                      <DatePicker
                        autoComplete="off"
                        className="plain-date-picker  ms-3"
                        style={{ marginTop: "10px" }}
                        value={
                          locationList[i]?.pickupDate
                            ? dayjs(locationList[i].pickupDate, [
                                "MM-DD-YYYY",
                                "YYYY-MM-DD",
                              ])
                            : null
                        }
                        format={"MM-DD-YYYY"}
                        minDate={
                          i === 0
                            ? currentDate
                              ? dayjs(currentDate, ["MM-DD-YYYY", "YYYY-MM-DD"])
                              : dayjs()
                            : locationList[i - 1]?.pickupDate
                              ? dayjs(locationList[i - 1].pickupDate, [
                                  "MM-DD-YYYY",
                                  "YYYY-MM-DD",
                                ])
                              : dayjs()
                        }
                        
                        disablePast
                        onChange={(newValue) => {
                          if (
                            newValue &&
                            newValue.isValid &&
                            newValue.isValid()
                          ) {
                            const formatted =
                              dayjs(newValue).format("MM-DD-YYYY");
                            updateLocationField(i, "pickupDate", formatted);
                          }
                        }}
                      />

                      <div className="text-danger">{pickupDateError}</div>
                    </LocalizationProvider>{" "}
                  </div>

                  <div className="d-flex flex-column mt-2 pkp-container">
                    <small>Pickup Time</small>
                    <select
                      className="emptyInputOne"
                      defaultValue={new Date()}
                      value={res.pickupTime}
                      onChange={(e) =>
                        updateLocationField(i, "pickupTime", e.target.value)
                      }
                    >
                      {timings.map((res, i) => (
                        <option value={res} key={i}>
                          {res}
                        </option>
                      ))}
                    </select>
                    <div className="text-danger">{pickupTimeError}</div>
                  </div>
                  <div
                    className="text-end"
                    style={{ cursor: "pointer" }}
                    onClick={() => removeItem(i)}
                  >
                    Remove
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <hr />
        <div className="d-flex justify-content-center">
          {locationList.length <= 4 && (
            <div
              className="mb-3"
              style={{
                cursor: "pointer",
                background: "rgb(30, 30, 30)",
                padding: "6px 13px",
                borderRadius: "5px",
                marginBottom: "8px",
                display: "block",
              }}
              onClick={addAnotherLocation}
            >
              + Add another location
            </div>
          )}
        </div>
        <div className="text-center">
          <MyButtonMain title={"Book now"} onClick={selectPackage} />
        </div>
        <AppModal
          centered
          open={oneWayTripModel}
          footer={false}
          style={{ padding: "0" }}
          onCancel={() => setOneWayTripModel(false)}
        >
          <div>
            <strong>Confirm</strong>
            <div>
              It looks like you haven’t chosen any multi-city stops. Would you
              like to continue with a one-way trip?
            </div>
            <div className="mt-3 d-flex justify-content-around">
              <Button
                onClick={() => {
                  setOneWayTripModel(false);
                }}
              >
                No
              </Button>
              <Button
                onClick={() => {
                  onewayTripData();
                }}
              >
                Yes{" "}
              </Button>
            </div>
          </div>
        </AppModal>
      </div>
    )
  );
}

export default MultiCityTripComponent;
