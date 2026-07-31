import { useEffect, useRef, useState } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import DateTimePicker from '@/features/booking/components/home/DateTimePicker';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { activeStepx } from '@/store/StepperSlice';
import { location } from '@/store/Places';
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';

const libraries = ["places"];

function HourlyContainer() {
  const Navigate = useNavigate();
  const dispatch = useDispatch();

  const hourlyOriginRef = useRef();
  const hourlyRef = useRef();

  const [fromLocation, setFromLocation] = useState("");
  const [hourpickUPLocationError, setHourPickUPLocationError] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [pickUpDateErrorr, setpickUpDateErrorr] = useState("");

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  useEffect(() => {
    if (
      currentDate !== null ||
      currentDate !== undefined ||
      currentDate !== ""
    ) {
      setpickUpDateErrorr("");
      return;
    }
  }, [currentDate]);

  const reserveHourlyAction = () => {
    if (hourlyOriginRef.current.value === "") {
      setHourPickUPLocationError("Please select Pickup Location");
      // setToastMessage("Please select Pickup Location");
      // setToastError(true);
      return;
    }

    if (hourlyOriginRef.current.value.length <= 4) {
      setHourPickUPLocationError("Invalid location");
      return;
    }

    const service = new window.google.maps.places.AutocompleteService();
    const inputPlace = hourlyOriginRef.current.value;

    service.getPlacePredictions(
      { input: inputPlace },
      (predictions, status) => {
        if (
          status !== window.google.maps.places.PlacesServiceStatus.OK ||
          predictions.length === 0
        ) {
          setHourPickUPLocationError("Invalid Location");
          return;
        } else {
          const placeId = predictions[0].place_id;
          const detailsService = new window.google.maps.places.PlacesService(
            document.createElement("div")
          );
          detailsService.getDetails({ placeId }, (placeDetails, status) => {
            if (
              status !== window.google.maps.places.PlacesServiceStatus.OK ||
              !placeDetails
            ) {
              setHourPickUPLocationError("Unable to validate location");
              return;
            }
            const countryComponent = placeDetails.address_components.find(
              (component) => component.types.includes("country")
            );
            if (
              !countryComponent ||
              !["US", "CA", "CR"].includes(countryComponent.short_name)
            ) {
              setHourPickUPLocationError("Invalid Location");
              return;
            }

            if (
              currentDate === null ||
              currentDate === undefined ||
              currentDate === "" ||
              currentDate === "Invalid Date"
            ) {
              setpickUpDateErrorr("Please select pickup date");
              return;
            }

            if (
              pickupTime === undefined ||
              pickupTime === null ||
              pickupTime === ""
            ) {
              setPickupTimeError("Please select time");
              return;
            }

            const data = {
              rideType: "hourly-trip",
              source: hourlyOriginRef.current.value,
              destination: "",
              pickupDate: currentDate,
              pickupTime: pickupTime,
              hour: hourlyRef.current.value,
              travelTime: "",
              travelLength: "",
              seats: [],
              gratuity: "8",
              multicityData: [],
              additionalPassengerDetails: [
                {
                  passengerName: "",
                  passengerContactNo: "",
                },
              ],
            };

            dispatch(location(data));
            sessionStorage.setItem("locationData", JSON.stringify(data));
            sessionStorage.setItem("waypoints", "[]");
            dispatch(activeStepx(0));
            Navigate("/reservation");
          });
        }
      }
    );
  };

  useEffect(() => {
    const data = JSON.parse(sessionStorage.getItem("locationData"));
    if (data) {
      setFromLocation(data?.source || "");

      // Prefer stored date/time if exists, otherwise default to today's date
      setCurrentDate(data?.pickupDate || null);
      setPickupTime(data?.pickupTime || "");
    } else {
      // Default values when no session data exists
      setCurrentDate(null);
      setPickupTime("");
    }
  }, []);

  return (
    isLoaded && (
      <div>
        <div
          className="d-flex flex-column w-100 pkp-container"
          style={{ marginBottom: "5px" }}
        >
          <small>Pickup Address</small>
          <Autocomplete
            options={{
              componentRestrictions: { country: ["us", "ca", "cr"] },
            }}
          >
            <input
              type="text"
              className="emptyInputOne"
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

        <div
          className="d-flex flex-column pkp-container"
          style={{ marginBottom: "5px" }}
        >
          <small>For Hours</small>
          <select
            value={selectedTime}
            className="emptyInputOne"
            ref={hourlyRef}
            onChange={(e) => setSelectedTime(e.target.value)}
          >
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

        <div style={{ marginBottom: "10px" }}>
          <DateTimePicker
            setCurrentDate={(value) => {
              setCurrentDate(value);
            }}
            // setCurrentDate={setCurrentDate}
            setPickupDateError={(value) => {}}
            pickupDateError={pickUpDateErrorr}
            setPickupTime={(value) => {
              setPickupTime(value);
              setPickupTimeError("");
            }}
            pickupTimeError={pickupTimeError}
            itemDate={currentDate}
            itemTime={pickupTime}
          />
        </div>

        <div className="mt-2">
          <MyButtonMain
            title={"Book now"}
            onClick={() => reserveHourlyAction()}
          />
        </div>
      </div>
    )
  );
}

export default HourlyContainer;
