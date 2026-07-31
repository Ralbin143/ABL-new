import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { useSelector } from "react-redux";
import {
  setFromLocation,
  setToLocation,
} from "../../store/HotelTripData/HotelTripData";
import { Button, DatePicker } from "antd";
import moment from "moment";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { getAllVehicles } from "../../store/Vehicles/VehicleSlice";
import { location } from "../../store/Places/Places";
import { IoMdCloseCircle } from "react-icons/io";
import { useLocation } from "react-router-dom";
import { CheckNightCalculation } from "../../Components/new_trip_components/CheckNightCalculation";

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

function MultiCityTripComponent() {
  const loc = useLocation();

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const fromLocationRef = useRef();
  const toLocationRef = useRef();
  const dispatch = useDispatch();

  const { fromLocation, toLocation, staffId, hotelId, hotelBookingId } =
    useSelector((state) => state?.hotelTripData);
  const { taxData } = useSelector((state) => state?.tax);

  const [fromLocationError, setFromLocationError] = useState("");
  const [toLocationError, setToLocationError] = useState("");

  const today = new Date();
  const formattedDatexxx = `${today.getDate().toString().padStart(2, "0")}-${(
    today.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${today.getFullYear()}`;
  const [currentDate, setCurrentDate] = useState(formattedDatexxx);
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickupTime, setPickupTime] = useState(timings[0]);
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [locationList, setLocationList] = useState([]);

  const dateFormat = "MM-DD-YYYY";
  const currentDatex = moment();
  const disabledDate = (date) => {
    return date && date < currentDatex.startOf("day");
  };

  const returnMulticityDistrance = () => {
    return data;
  };

  const selectPackage = async () => {
    const mainDistanceAndTime = await getDistanceAndTime(
      fromLocationRef.current.value,
      toLocationRef.current.value
    );

    const newMultiCityList = await Promise.all(
      locationList.map(async (res, i) => {
        const distanceAndTime = await getDistanceAndTime(
          res?.from,
          res?.to,
          res.scheduledTime
        );

        return {
          ...res,
          travelTime: distanceAndTime?.hour,
          travelLength: distanceAndTime?.distance,
          isPrimeTime: CheckNightCalculation(res.scheduledTime)?.isNightTime
            ? "Yes"
            : "No",
        };
      })
    );

    const data = {
      rideType:
        loc.pathname !== "/multi_city_trip"
          ? "hotel-trip-multi-city"
          : "multi-city-trip",
      source: fromLocationRef.current.value,
      destination: toLocationRef.current.value,
      routeNo: 0,
      pickupDate: currentDate,
      pickupTime: pickupTime,
      travelTime: mainDistanceAndTime?.hour,
      travelLength: mainDistanceAndTime?.distance,
      hour: 0,
      hotelId,
      staffId,
      hotelBookingId,
      multicityData: newMultiCityList,
    };

    dispatch(location(data));
    sessionStorage.setItem("locationData", JSON.stringify(data));
    dispatch(getAllVehicles());
    dispatch(changeTabIndexState(2));

    sessionStorage.setItem("waypoints", "[]");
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

  const getDistance = async (from, to) => {
    const directionsService = new window.google.maps.DirectionsService();

    const request = {
      origin: from,
      destination: to,
      optimizeWaypoints: true,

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

  const addAnotherLocation = () => {
    if (
      fromLocation === null ||
      fromLocation === undefined ||
      fromLocation === ""
    ) {
      setFromLocationError("Please enter  location");
      return;
    }
    if (toLocation === null || toLocation === undefined || toLocation === "") {
      setToLocationError("Please enter  location");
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
      scheduledDate: formattedDatexxx,
      scheduledTime: timings[0],
      status: "Pending",
      additionalSeats: [],
    };

    setLocationList([...locationList, data]);
  };

  const calculateDistance = async (origin, destination) => {
    if (!origin || !destination || origin === "" || destination === "")
      return "";

    const service = new window.google.maps.DistanceMatrixService();

    return new Promise((resolve, reject) => {
      service.getDistanceMatrix(
        {
          origins: [origin],
          destinations: [destination],
          travelMode: window.google.maps.TravelMode.DRIVING,
          unitSystem: window.google.maps.UnitSystem.IMPERIAL,
        },
        (response, status) => {
          if (status === "OK") {
            const distanceText =
              response.rows[0].elements[0].status === "OK"
                ? response.rows[0].elements[0].distance.text
                : "";
            resolve(distanceText);
          } else {
            console.error("Distance Matrix error:", status);
            reject("");
          }
        }
      );
    });
  };

  const updateLocationField = async (index, field, value) => {
    const updatedList = [...locationList];
    updatedList[index][field] = value;
    updatedList[index].meetAndGreetCost = taxData[0]?.meetGreetCost;
    updatedList[index].primeTimeCost = taxData[0]?.primeTimeCost;
    updatedList[index].meetAndGreet = "No";
    updatedList[index].gratuity = 8;

    setLocationList(updatedList);
  };

  const removeItem = (index) => {
    const updatedList = locationList.filter((_, i) => i !== index);
    setLocationList(updatedList);
  };
  return (
    isLoaded && (
      <div>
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
                  dispatch(setFromLocation(fromLocationRef.current.value));
                }}
                onChange={(e) => {
                  dispatch(setFromLocation(e.target.value));
                  setFromLocationError("");
                }}
              />
            </Autocomplete>
            <small className="text-danger">{fromLocationError}</small>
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
                  setToLocationError("");
                }}
              />
            </Autocomplete>
            <small className="text-danger">{toLocationError}</small>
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
        </div>

        <div>
          {locationList.map((res, i) => (
            <div className="d-flex gap-3">
              <div className="d-flex flex-column mt-2">
                <small>Pickup Location {i + 1}</small>
                <Autocomplete>
                  <input
                    type="text"
                    className="form-control"
                    value={res.from}
                    onChange={(e) =>
                      updateLocationField(i, "from", e.target.value)
                    }
                    onBlur={(e) =>
                      updateLocationField(i, "from", e.target.value)
                    }
                  />
                </Autocomplete>
              </div>
              <div className="d-flex flex-column mt-2">
                <small>Dropoff Location {i + 1}</small>
                <Autocomplete>
                  <input
                    type="text"
                    className="form-control"
                    value={res.to}
                    onChange={(e) =>
                      updateLocationField(i, "to", e.target.value)
                    }
                    onBlur={(e) => updateLocationField(i, "to", e.target.value)}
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
                    //   value={moment(res.pickupDate).format("YYYY-MM-DD")}
                    onChange={(date, dateString) =>
                      updateLocationField(i, "scheduledDate", dateString)
                    }
                  />
                  <div className="text-danger">{pickupDateError}</div>
                </div>
              </div>
              <div className="d-flex flex-column mt-2">
                <small>Pickup Time</small>
                <select
                  className="form-select"
                  value={res.scheduledTime}
                  onChange={(e) =>
                    updateLocationField(i, "scheduledTime", e.target.value)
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
                className="mt-4"
                style={{ cursor: "pointer" }}
                onClick={() => removeItem(i)}
              >
                <IoMdCloseCircle color="red" size={"20px"} />
              </div>
            </div>
          ))}
        </div>
        <hr />
        <div
          className="my-3"
          style={{ cursor: "pointer" }}
          onClick={addAnotherLocation}
        >
          + Add another location
        </div>
        <div className="text-center">
          <Button onClick={selectPackage}>Book Now</Button>
        </div>
      </div>
    )
  );
}

export default MultiCityTripComponent;
