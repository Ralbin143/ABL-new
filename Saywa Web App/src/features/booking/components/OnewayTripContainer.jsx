import { useEffect, useRef, useState } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import DraggableWaypoints from '@/features/booking/components/home/DraggableWaypoints';
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { wayPoints } from '@/store/WaypointSlice';
import DateTimePicker from '@/features/booking/components/home/DateTimePicker';
import { useNavigate } from "react-router-dom";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import { activeStepx } from '@/store/StepperSlice';
import { location } from '@/store/Places';
import { CheckNightCalculation } from "./CheckNightCalculation";
import { setReturnNightCharge } from '@/store/returnTripData/ReturnTripSlice';

const libraries = ["places"];

function OnewayTripContainer() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);
  const { appSettings } = useSelector((state) => state?.appSettings);

  const dispatch = useDispatch();
  const Navigate = useNavigate();

  const [fromLocation, setFromLocation] = useState("");
  const [pickupDateError, setPickupDateError] = useState("");
  const [pickUPLocationError, setPickUPLocationError] = useState("");
  const [dropLocationError, setDropLocationError] = useState("");
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [currentDate, setCurrentDate] = useState(null);
  const [pickupDateErrorr, setPickupDateErrorr] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnTrip, setReturnTrip] = useState("No");
  const [oneWayTrip, setOneWayTrip] = useState(true);
  const [stopError, setStopError] = useState("");

  const [returnDate, setReturnDate] = useState("");
  const [returnDateError, setReturnDateError] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [returnTimeError, setReturnTimeError] = useState("");

  useEffect(() => {
    const dataLocation = JSON.parse(sessionStorage.getItem("locationData"));
    if (dataLocation) {
      setFromLocation(dataLocation?.source || "");
      setDropLocation(dataLocation?.destination || "");

      // Prefer stored date/time if exists, otherwise default to today's date
      setCurrentDate(dataLocation?.pickupDate || null);
      setPickupTime(dataLocation?.pickupTime || "");
    } else {
      // Default values when no session data exists
      setCurrentDate(null);
      setPickupTime("");
    }
  }, []);

  useEffect(() => {
    if (
      currentDate !== null ||
      currentDate !== undefined ||
      currentDate !== "" ||
      currentDate !== "Invalid Date"
    ) {
      setPickupDateErrorr("");
      return;
    }
  }, [currentDate]);

  useEffect(() => {
    if (pickupTime !== null || pickupTime !== undefined || pickupTime !== "") {
      setPickupTimeError("");
      return;
    }
  }, [pickupTime]);

  const originRef = useRef();
  const hourlyRef = useRef();
  const destinationRef = useRef();

  let sumOfKms = 0;
  let sumOfTime = 0;

  const addWaypoint = () => {
    if (wayPointsList.length < 4) {
      const newWaypoint = {
        id: (wayPointsList.length + 1).toString(),
        content: "Task " + (wayPointsList.length + 1),
      };

      const updatedWayPointsList = [...wayPointsList, newWaypoint]; // Create a new array to maintain immutability
      dispatch(wayPoints(updatedWayPointsList));
      sessionStorage.setItem("waypoints", JSON.stringify(updatedWayPointsList));
    }
  };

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
          sumOfKms += leg.distance.value;
          sumOfTime += parseInt(leg.duration.value);
        });

        setDistance(sumOfKms);
        setDuration(sumOfTime);
      }
    } catch (error) {
      alert("Directions not available");
    }
  }

  const mapSelector = () => {
    return (
      isLoaded && (
        <div className="d-flex flex-column align-items-center">
          <div className="d-flex flex-column w-100 pkp-container">
            <small>Pickup Address</small>

            <Autocomplete
              options={{
                componentRestrictions: { country: ["us", "ca", "cr"] },
              }}
            >
              <input
                type="text"
                className="emptyInputOne"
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
          {stopError && (
            <div
              style={{ height: "20px", fontSize: "12px" }}
              className="text-danger"
            >
              {stopError}
            </div>
          )}
          {wayPointsList?.length < 4 ? (
            <div
              className="mt-2"
              style={{
                background: "#1e1e1e",
                padding: "6px 13px",
                borderRadius: "5px",
                cursor: "pointer",
                marginBottom: "8px",
              }}
              onClick={() => addWaypoint()}
            >
              <span
                style={{
                  fontSize: "13px",
                  lineHeight: "0",
                  fontWeight: "bold",
                }}
              >
                +{" "}
              </span>
              <span style={{ fontSize: "13px" }}>Add Stop</span>
            </div>
          ) : null}
          <div style={{ height: "5px" }}>&nbsp;</div>
          <div
            className="d-flex flex-column w-100 pkp-container"
            style={{ marginBottom: "5px" }}
          >
            <small>Dropoff Location</small>
            <Autocomplete
              options={{
                componentRestrictions: { country: ["us", "ca", "cr"] }, // Restrict to US and Canada
              }}
              onPlaceChanged={() => calculateRoute()}
            >
              <input
                type="text"
                className="emptyInputOne inpddd"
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
      )
    );
  };

  const reserveAction = () => {
    if (originRef.current.value.length <= 4) {
      setPickUPLocationError("Invalid location");
      return;
    }
    if (
      destinationRef.current.value === "" ||
      destinationRef.current.value === undefined ||
      destinationRef.current.value === null
    ) {
      setDropLocationError("Please select dropoff location");
      return;
    }
    if (destinationRef.current.value.length <= 4) {
      setDropLocationError("Invalid location");
      return;
    }

    if (
      currentDate === undefined ||
      currentDate === "" ||
      currentDate === null ||
      currentDate === "Invalid Date"
    ) {
      setPickupDateErrorr("Please select date");
      return;
    }

    if (returnTrip === "Yes") {
      if (
        returnDate === undefined ||
        returnDate === "" ||
        returnDate === null ||
        returnDate === "Invalid Date"
      ) {
        setReturnDateError("Please select date");
        return;
      }
      if (
        returnTime === undefined ||
        returnTime === "" ||
        returnTime === null
      ) {
        setReturnTimeError("Please select time");
        return;
      }

      dispatch(
        setReturnNightCharge(
          CheckNightCalculation(returnTime)?.isNightTime ? "Yes" : "No",
        ),
      );
    }

    const service = new window.google.maps.places.AutocompleteService();
    const inputPlace = originRef.current.value;
    service.getPlacePredictions(
      { input: inputPlace },
      (predictions, status) => {
        if (
          status !== window.google.maps.places.PlacesServiceStatus.OK ||
          predictions.length === 0
        ) {
          setPickUPLocationError("Invalid Location");

          return;
        } else {
          const placeId = predictions[0].place_id;
          const detailsService = new window.google.maps.places.PlacesService(
            document.createElement("div"),
          );
          detailsService.getDetails({ placeId }, (placeDetails, status) => {
            if (
              status !== window.google.maps.places.PlacesServiceStatus.OK ||
              !placeDetails
            ) {
              setPickUPLocationError("Unable to validate location");
              return;
            }

            const countryComponent = placeDetails.address_components.find(
              (component) => component.types.includes("country"),
            );
            if (
              !countryComponent ||
              !["US", "CA", "CR"].includes(countryComponent.short_name)
            ) {
              setPickUPLocationError("Location must be within the US");
              return;
            }

            const dropService =
              new window.google.maps.places.AutocompleteService();
            const droIinputPlace = destinationRef.current.value;

            dropService.getPlacePredictions(
              { input: droIinputPlace },
              (dpredictions, status) => {
                if (
                  status !== window.google.maps.places.PlacesServiceStatus.OK ||
                  predictions.length === 0
                ) {
                  setDropLocationError("Invalid Location");
                  return;
                } else {
                  const dropPlaceId = dpredictions[0].place_id;
                  const dropDetailsService =
                    new window.google.maps.places.PlacesService(
                      document.createElement("div"),
                    );

                  dropDetailsService.getDetails(
                    { placeId: dropPlaceId },
                    (dropplaceDetails, status) => {
                      if (
                        status !==
                          window.google.maps.places.PlacesServiceStatus.OK ||
                        !dropplaceDetails
                      ) {
                        setDropLocationError("Unable to validate location");
                        return;
                      }

                      const dropCountryComponent =
                        dropplaceDetails.address_components.find((component) =>
                          component.types.includes("country"),
                        );
                      if (
                        !dropCountryComponent ||
                        !["US", "CA", "CR"].includes(
                          dropCountryComponent.short_name,
                        )
                      ) {
                        setDropLocationError("Location must be within the US");
                        return;
                      }

                      var hours = 0;

                      if (
                        wayPointsList.some((item) =>
                          item.content.includes("Task"),
                        )
                      ) {
                        setStopError("Please select/remove empty stop");
                        return;
                      }

                      if (
                        originRef.current.value === "" ||
                        originRef.current.value === undefined ||
                        originRef.current.value === null
                      ) {
                        setPickUPLocationError("Please select pickup location");
                        return;
                      }

                      if (
                        pickupTime === "" ||
                        pickupTime === null ||
                        pickupTime === undefined
                      ) {
                        setPickupTimeError("Please select time");
                        return;
                      }

                      if (
                        hourlyRef.current &&
                        hourlyRef.current.value !== undefined
                      ) {
                        hours = parseInt(hourlyRef.current.value);
                      } else {
                        hours = 0;
                      }
                      var returnDistances =
                        (parseFloat(distance) / 1000) * 0.621371;

                      const data = {
                        rideType: oneWayTrip
                          ? returnTrip === "Yes"
                            ? "round-trip"
                            : "oneway-trip"
                          : "hourly-trip",
                        source: originRef.current.value,
                        destination: destinationRef.current.value,
                        routeNo: 0,
                        pickupDate: currentDate,
                        pickupTime: pickupTime,
                        hour: hours,
                        travelTime: duration,
                        travelLength: (parseFloat(distance) / 1000) * 0.621371,
                        returnTrip: returnTrip,
                        returnDate,
                        returnTime,
                        returnDistances:
                          (parseFloat(distance) / 1000) * 0.621371,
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

                      sessionStorage.setItem(
                        "locationData",
                        JSON.stringify(data),
                      );
                      sessionStorage.setItem(
                        "returnDistance",
                        JSON.stringify(returnDistances),
                      );
                      dispatch(activeStepx(0));

                      if (wayPointsList.length === 0) {
                        sessionStorage.setItem("waypoints", "[]");
                      }
                      Navigate("/reservation");
                    },
                  );
                }
              },
            );
          });
        }
      },
    );
  };

  return (
    <div>
      {mapSelector()}
      <div style={{ marginBottom: "5px" }}>
        <DateTimePicker
          setCurrentDate={(value) => {
            setCurrentDate(value);
          }}
          setPickupDateError={(value) => {}}
          pickupDateError={pickupDateErrorr}
          setPickupTime={(value) => {
            // if (value === "Invalid Date") {
            setPickupTime(value);
            // }
          }}
          pickupTimeError={pickupTimeError}
          itemDate={currentDate}
          itemTime={pickupTime}
        />
      </div>
      <div
        className="d-flex flex-column w-100 pkp-container "
        style={{ marginBottom: "5px" }}
      >
        <small>Round Trip</small>
        <div className="d-flex mt-2">
          <div
            style={{
              cursor: "pointer",
              textAlign: "center",
              background:
                returnTrip === "Yes"
                  ? `#${appSettings?.secondaryColor}`
                  : "#1e1e1e",
              color: "white",
              border: `1px solid #${appSettings?.secondaryColor}`,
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
              background:
                returnTrip === "No"
                  ? `#${appSettings?.secondaryColor}`
                  : "#1e1e1e",
              color: "white",
              border: `1px solid #${appSettings?.secondaryColor}`,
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
        style={{ height: returnTrip === "No" ? "0" : "280px" }}
      >
        <div
          className="d-flex flex-column w-100 pkp-container"
          style={{ marginBottom: "5px" }}
        >
          <small>Return Date & Time</small>
          <DateTimePicker
            setCurrentDate={(value) => {
              setReturnDateError("");
              setReturnDate(value);
            }}
            setPickupDateError={(value) => {}}
            pickupDateError={returnDateError}
            // setPickupTime={setReturnTime}
            setPickupTime={(value) => {
              setReturnTimeError("");
              setReturnTime(value);
            }}
            pickupTimeError={returnTimeError}
            disabledDate={currentDate}
            itemDate={returnDate}
            itemTime={returnTime}
          />
        </div>
      </div>
      <div className="mt-3" style={{ marginTop: "20px" }}>
        <MyButtonMain title={"Book now"} onClick={() => reserveAction()} />
      </div>
    </div>
  );
}

export default OnewayTripContainer;
