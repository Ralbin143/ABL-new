import { Input, Select } from "antd";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setMultiCityAdditionalInfo,
  setMultiCityCarSeatsRate,
  setMultiCityFlightInfo,
  setMulticityGratuityPrecentage,
  setMultiCityMeetAndGreet,
} from "../../store/Places/Places";
import { CheckNightCalculation } from "./CheckNightCalculation";
import { useJsApiLoader } from "@react-google-maps/api";
import CarSeatSectorComponent from "./CarSeatSectorComponent";
import FlightInfoInput from "../FlightInfoInput";

const libraries = ["places"];

function MulticityTripItemExtraComponent() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries,
  });
  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [seats, setSeats] = useState([]);

  const dispatch = useDispatch();
  // safe selectors with defaults
  const { singleVehicle } = useSelector((state) => state?.vehicle);
  const locations = useSelector((state) => state?.places?.locations) || {};
  const multicityData = locations?.multicityData || [];
  const { taxData } = useSelector((state) => state?.tax) || [];

  const updateMeetAndGreet = (i, value) => {
    dispatch(setMultiCityMeetAndGreet({ index: i, data: value }));
  };

  const checkNightTime = (time) => {
    const primeTimeCost = parseFloat(taxData[0]?.primeTimeCost) || 0;
    const isPrimeTime = CheckNightCalculation(time)?.isNightTime;

    return isPrimeTime ? Math.ceil(primeTimeCost) : 0;
  };

  const additionalSeatCost = (res) => {
    // Example: use number of car seats and seat rate from taxData

    const carSeatList = res?.additionalSeats;
    const sum = carSeatList.reduce(
      (sum, item) => sum + item.count * item.seatCost,
      0
    );

    return Math.ceil(sum);
  };

  // calculate total for a single segment (synchronous, uses precomputed baseRates)
  const calculateGravity = (res, index) => {
    const baseRate = calculateVehiclePrice(res?.travelLength);
    const meetGreet =
      res?.meetAndGreet === "Yes" ? parseFloat(res?.meetAndGreetCost || 0) : 0;
    const seatCost = additionalSeatCost(res);
    const primeTime = checkNightTime(res?.scheduledTime);
    const gratuity = (parseFloat(res?.gratuity || 0) || 0) / 100;
    const sum = baseRate + seatCost + primeTime + meetGreet;
    const gratuityAmount = sum * gratuity;

    return Math.ceil(gratuityAmount);
  };

  const calculateTotal = (res, index) => {
    const baseRate = calculateVehiclePrice(res?.travelLength);
    const meetGreet =
      res?.meetAndGreet === "Yes" ? parseFloat(res?.meetAndGreetCost || 0) : 0;
    const seatCost = additionalSeatCost(res);
    const primeTime = checkNightTime(res?.scheduledTime);
    const gratuity = (parseFloat(res?.gratuity || 0) || 0) / 100;
    const sum = baseRate + seatCost + primeTime + meetGreet;
    const gratuityAmount = sum * gratuity;

    return Math.ceil(gratuityAmount) + Math.ceil(sum);
  };

  const calculateVehiclePrice = (res) => {
    const base = parseFloat(singleVehicle?.basePrice || 0);
    const baseDistance = parseFloat(singleVehicle?.baseDistance || 0);
    const perUnit = parseFloat(singleVehicle?.pricePerUnitDistance || 0);
    const extraDistance = parseFloat(res) - baseDistance;
    const extraCost = perUnit * extraDistance;
    const result = extraDistance <= 0 ? base : base + extraCost;

    return Math.ceil(result);
  };

  if (!isLoaded) return null;

  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };

  const handleAddSeat = (tripIndex) => {
    const seatIndex = seats.findIndex((seat) => seat.type === selectedSeat);
    if (seatIndex >= 0) {
      handleIncrement(seatIndex, tripIndex);
    } else {
      setSeats([
        ...seats,
        { type: selectedSeat, count: 1, seatCost: taxData[0]?.carSeatCost },
      ]);
      dispatch(
        setMultiCityCarSeatsRate([
          ...seats,
          { index: tripIndex, data: newSeats },
        ])
      );
    }
  };

  const handleIncrement = (index, tripIndex) => {
    const totalSeats = seats.reduce((total, seat) => total + seat.count, 0);

    if (totalSeats <= 5) {
      const newSeats = seats.map((seat, i) =>
        i === index ? { ...seat, count: seat.count + 1 } : seat
      );

      setSeats(newSeats);
      dispatch(setMultiCityCarSeatsRate({ index: tripIndex, data: newSeats }));
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  return (
    <>
      {multicityData.map((res, i) => (
        <div
          className="my-2"
          key={i}
          style={{
            border: "1px solid #d2d2d2",
            padding: "10px",
            borderBottom: "3px solid black",
            marginBottom: "10px",
            paddingBottom: "10px",
          }}
        >
          <div
            className="mb-3"
            style={{
              margin: "-10px",
              background: "#ededed",
              padding: "10px",
            }}
          >
            <div className="d-flex justify-content-between">
              <div>
                <small>Pickup Location</small>
                <div>{res?.from}</div>
              </div>
              <div>
                <small>Dropoff Location</small>
                <div>{res?.to}</div>
              </div>
            </div>
            <div className="d-flex justify-content-between">
              <div>
                <small>Scheduled Date:</small>
                <div>
                  {res?.scheduledDate}, {res?.scheduledTime}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="row">
              <div className="d-flex flex-column col-12 col-md-4">
                <small>Meet &amp; Greet</small>
                <Select
                  value={res?.meetAndGreet}
                  onChange={(value) => updateMeetAndGreet(i, value)}
                  options={[
                    { label: "Yes", value: "Yes" },
                    { label: "No", value: "No" },
                  ]}
                />
              </div>
              <div className="col-12 col-md-4">
                <small>Fuel Surcharge (%)</small>
                <Input
                  type="number"
                  value={res?.gratuity || ""}
                  // Consider dispatching an action to update gratuity in Redux if needed
                  onChange={(e) => {
                    dispatch(
                      setMulticityGratuityPrecentage({
                        index: i,
                        data: e.target.value,
                      })
                    );
                  }}
                />
              </div>
              <div className="col-12 col-md-4">
                <small>Flight no.</small>
                <FlightInfoInput
                  value={res?.flightInformation}
                  placeholder="Flight no. e.g. AA100"
                  onChange={(val) => {
                    dispatch(
                      setMultiCityFlightInfo({ index: i, data: val })
                    );
                  }}
                />
              </div>
              <div>
                <small>Additional Informations</small>
                <Input.TextArea
                  value={res?.shortDescription}
                  onChange={(e) => {
                    dispatch(
                      setMultiCityAdditionalInfo({
                        index: i,
                        data: e.target.value,
                      })
                    );
                  }}
                />
              </div>

              <div>
                <CarSeatSectorComponent
                  onChange={(value) => {
                    dispatch(
                      setMultiCityCarSeatsRate({ index: i, data: value })
                    );
                  }}
                />
              </div>
            </div>
            <hr style={{ borderTop: "dotted 1px" }} />
            <div>
              <div className="w-100 d-flex">
                <div style={{ width: "100%" }} className="text-end">
                  Base Rate
                </div>
                <div style={{ width: "200px" }} className="text-end">
                  ${calculateVehiclePrice(res?.travelLength).toFixed(2)}
                </div>
              </div>

              <div className="w-100 d-flex">
                <div style={{ width: "100%" }} className="text-end">
                  Additional Seat rate
                </div>
                <div style={{ width: "200px" }} className="text-end">
                  ${additionalSeatCost(res).toFixed(2)}
                </div>
              </div>

              <div className="w-100 d-flex">
                <div style={{ width: "100%" }} className="text-end">
                  Prime Time
                </div>
                <div style={{ width: "200px" }} className="text-end">
                  ${checkNightTime(res?.scheduledTime).toFixed(2)}
                </div>
              </div>

              <div className="w-100 d-flex">
                <div style={{ width: "100%" }} className="text-end">
                  Meet & Greet
                </div>
                <div style={{ width: "200px" }} className="text-end">
                  $
                  {res?.meetAndGreet === "Yes"
                    ? parseFloat(res?.meetAndGreetCost || 0).toFixed(2)
                    : "0.00"}
                </div>
              </div>

              <div className="w-100 d-flex">
                <div style={{ width: "100%" }} className="text-end">
                 Fuel Surcharge (%)
                </div>
                <div style={{ width: "200px" }} className="text-end">
                  ${calculateGravity(res, i).toFixed(2)}
                </div>
              </div>
              <div className="w-100 d-flex">
                <strong style={{ width: "100%" }} className="text-end">
                  Total rate
                </strong>
                <strong style={{ width: "200px" }} className="text-end">
                  ${calculateTotal(res, i).toFixed(2)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default MulticityTripItemExtraComponent;
