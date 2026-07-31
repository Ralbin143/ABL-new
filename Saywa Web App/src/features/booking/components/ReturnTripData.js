import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BsInfoCircleFill } from "react-icons/bs";
import AppSwitch from '@/shared/ui/AppSwitch';
import AppTooltip from '@/shared/ui/AppTooltip';
import { FaDeleteLeft } from "react-icons/fa6";
import { FaWheelchair } from "react-icons/fa";
import {
  setCarryOnBagsCount,
  setCheckedBagCount,
  setGratuityAmount,
  setMeetAndGreet,
  setNeedWheelChair,
  setNoOfBags,
  setNoOfPassengers,
  setReturnCharge,
  setReturnDistance,
  setReturnFlightInfo,
  setReturnShortDescription,
  setReturnViaSameRoute,
  setSeats,
} from '@/store/returnTripData/ReturnTripSlice';
import FlightInfoInput from '@/features/booking/components/FlightInfoInput';
import { FLIGHTS_SEARCH, APP_API_KEY } from '@/shared/config/apiConst';

function ReturnTripData() {
  const dispatch = useDispatch();
  const { returnData } = useSelector((state) => state?.returnData);
  const { locations } = useSelector((state) => state?.locations);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const [CarSeatTottle, setCarSeatTottle] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [noOfPersonError, setNoOfPersonError] = useState(false);
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { taxData } = useSelector((state) => state?.tax);

  useEffect(() => {
    dispatch(setCheckedBagCount(returnData?.noOfBags));
  }, [returnData?.noOfBags]);

  const bagSeting = () => {
    let countChuckIn = returnData?.noOfBags - returnData?.checkedBagCount;
    setCarryOnBagsCount(countChuckIn);
  };
  useEffect(() => {
    bagSeting();
  }, [returnData?.checkedBagCount, returnData?.noOfBags]);

  const handleOptionChange = (event) => {
    dispatch(setMeetAndGreet(event.target.value));
  };
  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };
  const handleAddSeat = () => {
    const seatIndex = returnData?.seats.findIndex(
      (seat) => seat.type === selectedSeat,
    );
    if (seatIndex >= 0) {
      handleIncrement(seatIndex);
    } else {
      dispatch(
        setSeats([
          ...returnData?.seats,
          { type: selectedSeat, count: 1, seatCost: taxData[0]?.carSeatCost },
        ]),
      );
    }
  };
  const setCarryBagAction = (value, e) => {
    dispatch(setCarryOnBagsCount(value));
    dispatch(setCheckedBagCount(returnData?.noOfBags - value));
  };
  const setCheckBagAction = (value, e) => {
    dispatch(setCheckedBagCount(parseInt(value)));
    dispatch(setCarryOnBagsCount(parseInt(e) - parseInt(value)));
  };
  const handleIncrement = (index) => {
    const totalSeats = returnData?.seats.reduce(
      (total, seat) => total + seat.count,
      0,
    );

    if (totalSeats <= 5) {
      const newSeats = returnData?.seats.map((seat, i) =>
        i === index
          ? {
              ...seat,
              count: seat.count + 1,
              seatCost: taxData[0]?.carSeatCost,
            }
          : seat,
      );

      dispatch(setSeats(newSeats));
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  const handleDecrement = (index) => {
    const newSeats = returnData?.seats.map((seat, i) =>
      i === index && seat.count > 1 ? { ...seat, count: seat.count - 1 } : seat,
    );
    dispatch(setSeats(newSeats));
  };

  const handleRemoveSeat = (index) => {
    const newSeats = returnData?.seats.filter((seat, i) => i !== index);
    dispatch(setSeats(newSeats));
  };

  const calculateReturnTripDistance = async () => {
    const currentDistance = await calculateRoute();
    const baseDistanceCharge = parseFloat(vehicles[0]?.basePrice);
    const additionalDistanceCharge = parseFloat(
      vehicles[0]?.pricePerUnitDistance,
    );
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);

    if (currentDistance >= baseDistance) {
      const basePrice = baseDistanceCharge;
      const extraDistance = currentDistance - baseDistance;
      const extraDistanceCharge = extraDistance * additionalDistanceCharge;
      const total = basePrice + extraDistanceCharge;
      // const total = extraDistanceCharge;

      dispatch(setReturnCharge(total));
    } else {
      const total = baseDistanceCharge;
      dispatch(setReturnCharge(total));
    }
  };

  const calculateReturnTripDistanceSameRoute = async () => {
    const currentDistance = parseFloat(locations?.travelLength);
    const baseDistanceCharge = parseFloat(vehicles[0]?.basePrice);

    const additionalDistanceCharge = parseFloat(
      vehicles[0]?.pricePerUnitDistance,
    );
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);

    if (currentDistance >= baseDistance) {
      const basePrice = baseDistanceCharge;
      const extraDistance = currentDistance - baseDistance;
      const extraDistanceCharge = extraDistance * additionalDistanceCharge;
      const total = basePrice + extraDistanceCharge;
      // const total = extraDistanceCharge;

      // dispatch(setReturnCharge(total));

      sessionStorage.setItem("returnCharge", total);
    } else {
      const total = baseDistanceCharge;
      sessionStorage.setItem("returnCharge", total);

      // dispatch(setReturnCharge(total));
    }
  };

  const calculateRoute = async () => {
    const directionsService = new window.google.maps.DirectionsService();
    let finalDistance = 0;
    await directionsService.route(
      {
        origin: locations?.destination,
        destination: locations?.source,
        optimizeWaypoints: true,
        provideRouteAlternatives: true,
        avoidFerries: true,
        unitSystem: window.google.maps.UnitSystem.IMPERIAL,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (results, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          let totalKms = 0;

          // results?.routes[results?.routes.length - 1].legs?.forEach(
          results?.routes[0].legs?.forEach((leg, i) => {
            totalKms += leg?.distance?.value;
          });

          finalDistance = (totalKms / 1000) * 0.621371;
        } else {
          console.error("Directions request failed due to: " + status);
        }
      },
    );
    dispatch(setReturnDistance(finalDistance.toFixed(2)));
    return finalDistance;
  };

  return (
    <div className="  mt-2">
      <div>
        <div
          className="review-booking-card p-13 mt-3"
          style={{
            // border: "1px solid #b5b5b575",
            borderRadius: "15px",
          }}
        >
          <div style={{ fontWeight: "600", color: "#dcdcdc" }} className="mb-2">
            Return Trip Details
          </div>
          <div className="psngr-dtls-container gap-2">
            {wayPoints?.length !== 0 && (
              <div className="pkp-containerz w-100">
                <small>Return via same route</small>
                <div className="d-flex gap-4">
                  <div className="d-flex gap-1">
                    <input
                      type="radio"
                      id="return-via-same-route-yes"
                      name="returnViaSameRoute"
                      checked={
                        returnData?.returnViaSameRoute !== "No" ? true : false
                      }
                      onChange={() => {
                        dispatch(setReturnViaSameRoute("Yes"));
                        calculateReturnTripDistanceSameRoute();
                      }}
                    />
                    <label htmlFor="return-via-same-route-yes">Yes</label>
                  </div>
                  <div className="d-flex gap-1">
                    <input
                      type="radio"
                      id="return-via-same-route-no"
                      name="returnViaSameRoute"
                      checked={
                        returnData?.returnViaSameRoute === "No" ? true : false
                      }
                      onChange={() => {
                        dispatch(setReturnViaSameRoute("No"));
                        calculateReturnTripDistance();
                      }}
                    />
                    <label htmlFor="return-via-same-route-no">No</label>
                  </div>
                </div>
              </div>
            )}

            <div className="pkp-containerz d-flex flex-column w-100">
              <div className="d-flex justify-content-between">
                <small>Meet & Greet</small>
                <AppTooltip
                  placement="top"
                  color="black"
                  zIndex={999999}
                  title={
                    <div style={{ fontSize: "13px", fontWeight: "400" }}>
                      "Meet-and-greet limo service will meet (and greet) you at
                      the airport. When you get off your flight, there will be
                      someone there to greet you and take care of your luggage.
                      They will then escort you to the awaiting limousine
                      outside and the chauffeur will take you to your requested
                      destination"
                    </div>
                  }
                >
                  <span>
                    <BsInfoCircleFill />
                  </span>
                </AppTooltip>
              </div>

              <div className="d-flex  gap-4">
                {returnData?.meetAndGreet == "Yes" ? true : false}
                <div className="">
                  <input
                    type="radio"
                    id="rmeet-yes"
                    name="rmeet"
                    value={"Yes"}
                    checked={returnData?.meetAndGreet == "Yes" ? true : false}
                    onChange={handleOptionChange}
                  />
                  <label htmlFor="rmeet-yes">&nbsp; Yes </label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="rmeet-no"
                    name="rmeet"
                    value={"No"}
                    checked={returnData?.meetAndGreet == "No" ? true : false}
                    onChange={handleOptionChange}
                  />
                  <label htmlFor="rmeet-no"> &nbsp;No</label>
                </div>
              </div>
            </div>
            <div className="pkp-containerz d-flex flex-column w-100">
              <div className="d-flex align-items-center gap-2">
                <small>Fuel Surcharge</small>
                <small style={{ fontSize: "8px" }}></small>
              </div>
              <div>
                <input
                  disabled
                  type="text"
                  className="emptyInputOne"
                  value={"0%"}
                />
              </div>
            </div>
          </div>
          <div
            style={{ fontWeight: "600", color: "#dcdcdc" }}
            className="mt-3 mb-2"
          >
            Additional Information
          </div>
          <div className="psngr-dtls-container gap-2">
            <div className="pkp-containerz w-100" style={{ display: "none" }}>
              <small>Do you need car seat?</small>
              <div className="d-flex gap-2  gap-4">
                <div>
                  <input
                    type="radio"
                    id="car-seat-yes"
                    name="carseat"
                    className="me-1"
                    checked={CarSeatTottle}
                    onClick={() => setCarSeatTottle(true)}
                  />
                  <label
                    htmlFor="car-seat-yes"
                    onClick={() => setCarSeatTottle(true)}
                  >
                    Yes
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="car-seat-no"
                    name="carseat"
                    className="me-1"
                    checked={CarSeatTottle ? false : true}
                    onClick={() => setCarSeatTottle(false)}
                  />
                  <label
                    htmlFor="car-seat-no"
                    onClick={() => setCarSeatTottle(false)}
                  >
                    No
                  </label>
                </div>
              </div>
            </div>
            <div className="pkp-containerz">
              <small>+ Add Seat</small>
              <div className="d-flex align-items-center">
                <select
                  className="w-100"
                  onChange={handleSelectChange}
                  style={{
                    padding: "3px 10px",
                    border: "0",
                    background: "#282828",
                    color: "#b5b5b5",
                    borderRadius: "5px 0 0 5px",
                  }}
                >
                  <option>Infant (ages 0-1)</option>
                  <option>Toddler Seat (ages 1-3)</option>
                  <option>Booster Seat (ages 3-6)</option>
                </select>
                <div
                  style={{
                    border: "1px solid #343434",
                    textAlign: "center",
                    width: "40px",
                    padding: "10px",
                    height: "30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    borderRadius: "0 5px 5px 0",
                    background: "#343434",
                    color: "#d6d6d6",
                  }}
                  onClick={handleAddSeat}
                >
                  +
                </div>
              </div>
              {returnData?.seats.length > 0 && <hr />}
              <ul style={{ margin: "0", padding: "0" }}>
                {returnData?.seats.map((seat, index) => (
                  <li
                    key={index}
                    className="d-flex align-items-center justify-content-between"
                  >
                    <div>
                      <small>{seat.type}</small>
                    </div>
                    <div className="d-flex align-items-center gap-0">
                      <div
                        style={{
                          border: "1px solid white",
                          textAlign: "center",
                          width: "40px",
                          padding: "10px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          marginLeft: "10px",
                        }}
                        onClick={() => handleDecrement(index)}
                      >
                        -
                      </div>
                      <input
                        type="text"
                        value={seat.count}
                        readOnly
                        style={{
                          width: "40px",
                          textAlign: "center",
                        }}
                      />
                      <div
                        style={{
                          border: "1px solid white",
                          textAlign: "center",
                          width: "40px",
                          padding: "10px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                        onClick={() => handleIncrement(index)}
                      >
                        +
                      </div>
                      <FaDeleteLeft
                        size={20}
                        style={{
                          marginLeft: "10px",
                          cursor: "pointer",
                        }}
                        onClick={() => handleRemoveSeat(index)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pkp-containerz w-100 mt-2">
            <small>Flight Information (Optional)</small>
            <FlightInfoInput
              className="emptyInput"
              placeholder="Flight no. e.g. AA100"
              value={returnData?.returnFlightInfo || ""}
              apiUrl={FLIGHTS_SEARCH}
              apiKey={APP_API_KEY}
              onChange={(val) => {
                dispatch(setReturnFlightInfo(val));
              }}
            />
          </div>{" "}
          <div className="pkp-containerz mt-2">
            <small>Description</small>
            <textarea
              className="emptyInput"
              placeholder="Please tell us your needs, eg: Need wheel chair."
              onChange={(e) => {
                dispatch(setReturnShortDescription(e.target.value));
              }}
              rows={5}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReturnTripData;
