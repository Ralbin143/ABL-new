import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { newAdminiTrip } from "../../store/Trips/TripSlice";
import { getAllUsers } from "../../store/Users/UserSlice";
import { useNavigate } from "react-router-dom";
import { CheckNightCalculation } from "./CheckNightCalculation";
import { useJsApiLoader } from "@react-google-maps/api";
import { getTaxSliceItem } from "../../store/Tax/TaxSlice";
import TripSummaryBaseRateItemContainer from "./TripSummaryBaseRateItemContainer";
import {
  setMainTripMeetAndGreet,
  setMeetGreetCost,
  setMultiCityBaseRate,
} from "../../store/Places/Places";
import TripSummaryReturnBaseRateContainer from "./TripSummaryReturnBaseRateContainer";
import MulticityTripItemExtraComponent from "./MulticityTripItemExtraComponent";
import CarSeatSectorComponent from "./CarSeatSectorComponent";
import FlightInfoInput from "../FlightInfoInput";
import { useTripPassengerPricing } from "../../features/trips/hooks/useTripPassengerPricing";
import {
  PassengerDetailsSection,
  FlightAndSeatsSection,
  PricingSummarySection,
} from "../../features/trips/components/TripPassengerFormSections";

const libraries = ["places"];

function TripPassengerComponent() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const dispatch = useDispatch();
  const Navigate = useNavigate();

  const { singleVehicle } = useSelector((state) => state?.vehicle);
  const { customers } = useSelector((state) => state?.users);
  const { selectedCustomer } = useSelector((state) => state?.customer);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const locations = useSelector((state) => state?.places?.locations) || {};
  const multicityData = locations?.multicityData || [];

  const hotelTripData = useSelector((state) => state?.hotelTripData);

  const { taxData } = useSelector((state) => state?.tax);

  useEffect(() => {
    dispatch(getTaxSliceItem());
  }, []);

  const [noOfPassengers, setNoOfPassengers] = useState(1);
  const [noOfBags, setNoOfBags] = useState(1);
  const [occcation, setOcccation] = useState("Airport Transfer");
  const [driverId, setDriverId] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [meetGreet, setMeetGreet] = useState("No");
  const [paymentMode, setPaymentMode] = useState("Online");
  const [tripOccasionDetails, setSetTripOccasionDetails] = useState("");
  const [checkInBags, setCheckInBags] = useState(0);
  const [carryBags, setCarryBags] = useState(0);
  const [gratuityAmount, setGratuityAmount] = useState(8);

  const [multiCityList, setMultiCityList] = useState([]);

  const [flightInfo, setFlightInfo] = useState("");

  const [discount, setDiscount] = useState(0);
  const [totalKms, setTotalKms] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [seats, setSeats] = useState([]);
  const [returnSeats, setReturnSeats] = useState([]);
  const [isSaveLoading, setIsSaveLoading] = useState(false);

  const [returnnoOfPassengers, setreturnNoOfPassengers] = useState(1);
  const [returnnoOfBags, setReturnnoOfBags] = useState(0);
  const [returncarryOnBagsCount, setReturncarryOnBagsCount] = useState(0);
  const [returncheckedBagCount, setReturncheckedBagCount] = useState("");
  const [returnmeetAndGreet, setReturnmeetAndGreet] = useState("No");
  const [returngratuityAmount, setReturngratuityAmount] = useState(8);
  const [returnFlightInfo, setReturnFlightInfo] = useState("");
  const [returnShortDescription, setReturnShortDescription] = useState("");

  const [areYouPassenger, setAreYouPassenger] = useState(true);
  const [passengerName, setPassengerName] = useState("");
  const [passengerContactNo, setPassengerContactNo] = useState("");

  const [discountType, setDiscountType] = useState("percentage");

  const {
    mainTripPrimeTimeCost,
    calculateBaseRateMultiCity,
    returnBaseRate,
    returnGratuity,
    calculateDiscount,
    grandTotal,
    getTax,
    mainGratuity,
    calculateBaseRate,
    additionalSeatCost,
    returnGratuityCost,
    returnTripPrimeTime,
    sumOfBaseRates,
  } = useTripPassengerPricing({
    locations,
    singleVehicle,
    taxData,
    seats,
    returnSeats,
    meetGreet,
    returnmeetAndGreet,
    gratuityAmount,
    returngratuityAmount,
    wayPoints,
    discount,
    discountType,
    multiCityList,
    totalKms,
  });

  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };

  const handleAddSeat = () => {
    const seatIndex = seats.findIndex((seat) => seat.type === selectedSeat);
    if (seatIndex >= 0) {
      handleIncrement(seatIndex);
    } else {
      setSeats([
        ...seats,
        { type: selectedSeat, count: 1, seatCost: taxData[0]?.carSeatCost },
      ]);
    }
  };

  const handleIncrement = (index) => {
    const totalSeats = seats.reduce((total, seat) => total + seat.count, 0);

    if (totalSeats <= 5) {
      const newSeats = seats.map((seat, i) =>
        i === index ? { ...seat, count: seat.count + 1 } : seat,
      );

      setSeats(newSeats);
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  const handleDecrement = (index) => {
    const newSeats = seats.map((seat, i) =>
      i === index && seat.count > 1 ? { ...seat, count: seat.count - 1 } : seat,
    );
    setSeats(newSeats);
  };

  const handleRemoveSeat = (index) => {
    const newSeats = seats.filter((seat, i) => i !== index);
    setSeats(newSeats);
  };

  useEffect(() => {
    if (
      locations &&
      locations.rideType === "hotel-trip" &&
      locations.rideType === "hotel-trip-multi-city"
    ) {
      setDiscount(parseFloat(hotelTripData?.discount));
    }
  }, []);

  const generateMulticityData = async () => {
    let list = [];

    for (const item of locations?.multicityData || []) {
      const result = await getDistanceAndTime(item.from, item.to);
      list.push({
        from: item.from,
        to: item.to,
        distance: result.distance,
        time: result.hour,
        pickupDate: item.pickupDate,
        pickupTime: item.pickupTime,
        isPrimeTime: CheckNightCalculation(item?.pickupTime)?.isNightTime
          ? "Yes"
          : "No",
        baseRate: 10,
      });
    }

    setMultiCityList(list);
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

  const setGratuity = (e) => {
    if (
      e.target.value === "" ||
      e.target.value === undefined ||
      e.target.value === null
    ) {
      setGratuityAmount(0);
    } else {
      setGratuityAmount(e.target.value);
    }
  };

  useEffect(() => {
    generateMulticityData();
    dispatch(getAllUsers());
  }, []);

  const saveAction = () => {
    makePaymentAction();
  };

  const [wheelChair, setWheelChair] = useState("No");

  const makePaymentAction = async () => {
    setIsSaveLoading(true);

    const totKms = "";

    const bookingData = {
      source: locations?.source,
      destination: locations?.destination,
      routeNo: locations?.routeNo,
      customerId: selectedCustomer?.user_id,
      customerName: selectedCustomer?.fullName,
      vehicleId: singleVehicle?._id,
      scheduleDate: locations?.pickupDate,
      scheduleTime: locations?.pickupTime,
      shortDescription: shortDescription,
      tripStatus: "Pending",
      noOfPassengers: noOfPassengers,
      noOfBags: noOfBags,
      meetAndGreet: meetGreet,
      meetAndGreetCost: taxData[0]?.meetGreetCost,
      totalAmount: Math.ceil(grandTotal()),
      tripOccasion: occcation,
      tripOccasionDetails: tripOccasionDetails,
      totalKms: totalKms,
      stops: wayPoints,
      rideType: locations?.rideType,
      totalHours: locations?.hour,
      checkInBags: checkInBags,
      carryBags: carryBags,
      gratuityAmount: gratuityAmount,
      flightInformation: flightInfo,
      needCarSeat: locations?.needCarSeat,
      seatCount: seats,
      paymentMode: paymentMode,
      emailId: locations?.emailId,
      discount: calculateDiscount(),
      // bagType: bagType,
      wheelChair: wheelChair,
      nightCharge: CheckNightCalculation(locations?.pickupTime).isNightTime
        ? "20"
        : "0",
      baseRate: Math.ceil(calculateBaseRate()),
      tax: getTax(),
      packageName: locations?.packageName,
      returnDate: locations?.returnDate,
      returnTime: locations?.returnTime,
      returnnoOfPassengers,
      returnnoOfBags,
      returncarryOnBagsCount,
      returncheckedBagCount,
      returnmeetAndGreet,
      returngratuityAmount,
      returnseats: returnSeats,
      returnCharge: Math.ceil(returnBaseRate()),
      returnViaSameRoute: "Yes",
      returnNightCharge:
        locations?.rideType === "round-trip" && locations?.returnTime !== ""
          ? CheckNightCalculation(locations?.returnTime).isNightTime
            ? "Night"
            : "Day"
          : "Day",
      gratuityFinalAmount: Math.ceil(mainGratuity()),
      returngratuityFinalAmount: Math.ceil(returnGratuity()),
      hotelBookingId: hotelTripData?.hotelBookingId,
      staffId: hotelTripData?.staffId,
      hotelId: hotelTripData?.hotelId,
      multicityData: locations?.multicityData,
      driverId: driverId,
      subTotal: sumOfBaseRates(),
      returnFlightInfo,
      returnShortDescription,
      returnwayPoints: wayPoints,

      additionalPassengerDetails: {
        passengerName,
        passengerContactNo,
      },
    };

    await dispatch(newAdminiTrip(bookingData)).then((response) => {
      if (response.type === "new-admin0-trip/fulfilled") {
        Navigate("/trips");
      }
    });
    setIsSaveLoading(false);
  };

  useEffect(() => {
    refreshMultiCityData();
  }, []);

  const refreshMultiCityData = async () => {
    if (locations.rideType === "multi-city-trip") {
      multicityData.map((res, i) => {
        dispatch(
          setMultiCityBaseRate({
            index: i,
            data: calculateBaseRateMultiCity(res?.travelLength),
          }),
        );
      });
    }
  };

  return (
    <div>
      <div
        className="my-2"
        style={{
          border: "1px solid #d2d2d2",
          background: "#e0e0e0",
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
            background: "#000",
            color: "white",
            padding: "10px",
          }}
        >
          <div className="d-flex justify-content-between">
            <div>
              <small>Pickup Location</small>
              <div> {locations?.source}</div>
              <div></div>
              <small>Dropoff Location</small>
              <div>{locations?.destination}</div>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <div>
              <small>Scheduled Date:</small>
              <div>
                {locations?.pickupDate}, {locations?.pickupTime}
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="d-flex gap-2 passenger-component">
          <div className="w-100">
            <small>Number of Passengers</small>
            <select
              className="form-select"
              onChange={(e) => setNoOfPassengers(e.target.value)}
            >
              {Array.from(
                { length: parseInt(singleVehicle.maxPersons) },
                (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </div>
          <div className="w-100">
            <small>Number of Bags</small>
            <select
              className="form-select"
              onChange={(e) => setNoOfBags(e.target.value)}
            >
              {Array.from(
                { length: parseInt(singleVehicle.maxBags) },
                (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </div>
          <div className="w-100  passenger-component">
            <div className="w-100">
              <small>Carry Bags </small>
              <select
                className="form-select"
                onChange={(e) => setCarryBags(e.target.value)}
              >
                {noOfBags - checkInBags === 0 ? (
                  <option>0</option>
                ) : (
                  Array.from(
                    { length: noOfBags - checkInBags + 1 },
                    (_, index) => <option key={index}>{index}</option>,
                  )
                )}
              </select>
            </div>
            <div className="w-100">
              <small>Checkin Bags</small>
              <select
                className="form-select"
                onChange={(e) => setCheckInBags(e.target.value)}
              >
                {noOfBags - carryBags === 0 ? (
                  <option>0</option>
                ) : (
                  Array.from(
                    { length: noOfBags - carryBags + 1 },
                    (_, index) => <option key={index}>{index}</option>,
                  )
                )}
              </select>
            </div>
          </div>
        </div>
        <FlightAndSeatsSection
          flightInfo={flightInfo}
          setFlightInfo={setFlightInfo}
          occcation={occcation}
          setOcccation={setOcccation}
          setSetTripOccasionDetails={setSetTripOccasionDetails}
          customers={customers}
          setDriverId={setDriverId}
          setShortDescription={setShortDescription}
          handleSelectChange={handleSelectChange}
          handleAddSeat={handleAddSeat}
          seats={seats}
          handleDecrement={handleDecrement}
          handleIncrement={handleIncrement}
          handleRemoveSeat={handleRemoveSeat}
          meetGreet={meetGreet}
          setMeetGreet={setMeetGreet}
          onMeetGreetChange={(value) => {
            setMeetGreet(value);
            dispatch(setMainTripMeetAndGreet(value));
            dispatch(
              setMeetGreetCost(parseFloat(taxData[0]?.meetGreetCost || 0)),
            );
          }}
          gratuityAmount={gratuityAmount}
          setGratuityAmount={setGratuityAmount}
          setGratuity={setGratuity}
        />
        <hr />
        {
          <TripSummaryBaseRateItemContainer
            baseRate={calculateBaseRate()}
            primeTime={mainTripPrimeTimeCost()}
            meetAndGreet={meetGreet}
            meetAndGreetCost={taxData[0]?.meetGreetCost}
            carSeats={additionalSeatCost()}
            gratuity={gratuityAmount}
            totalBaseRate={10}
          />
        }
      </div>
      {/* Return Data */}
      <div
        className="my-2"
        style={{
          display: locations?.rideType === "round-trip" ? "block" : "none",
          border: "1px solid #d2d2d2",
          background: "#e0e0e0",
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
            background: "#000",
            color: "white",
            padding: "10px",
          }}
        >
          <div className="d-flex justify-content-between">
            <div>
              <small>Pickup Location</small>
              <div> {locations?.destination}</div>
            </div>
            <div>
              <small>Dropoff Location</small>
              <div>{locations?.source}</div>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <div>
              <small>Scheduled Date:</small>
              <div>
                {locations?.returnDate}, {locations?.returnTime}
              </div>
            </div>
          </div>
        </div>
        <div className=" passenger-component mt-3">
          <div className="w-100">
            <small>Return Passengers</small>
            <select
              value={returnnoOfPassengers}
              className="form-select"
              onChange={(e) => setreturnNoOfPassengers(e.target.value)}
            >
              {Array.from(
                { length: parseInt(singleVehicle.maxPersons) },
                (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </div>
          <div className="w-100">
            <small>Number of Bags</small>
            <select
              value={returnnoOfBags}
              className="form-select"
              onChange={(e) => setReturnnoOfBags(e.target.value)}
            >
              {Array.from(
                { length: parseInt(singleVehicle.maxBags) },
                (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </div>
          <div className="w-100">
            <small>Carry Bags </small>
            <select
              value={returncarryOnBagsCount}
              className="form-select"
              onChange={(e) => setReturncarryOnBagsCount(e.target.value)}
            >
              {noOfBags - checkInBags === 0 ? (
                <option>0</option>
              ) : (
                Array.from(
                  { length: noOfBags - checkInBags + 1 },
                  (_, index) => <option key={index}>{index}</option>,
                )
              )}
            </select>
          </div>
          <div className="w-100">
            <small>Checkin Bags</small>
            <select
              value={returncheckedBagCount}
              className="form-select"
              onChange={(e) => setReturncheckedBagCount(e.target.value)}
            >
              {noOfBags - carryBags === 0 ? (
                <option>0</option>
              ) : (
                Array.from({ length: noOfBags - carryBags + 1 }, (_, index) => (
                  <option key={index}>{index}</option>
                ))
              )}
            </select>
          </div>
        </div>
        <div className=" passenger-component mt-3">
          <div className="w-100">
            <small>Meet & Greet</small>
            <select
              className="form-select"
              value={returnmeetAndGreet}
              onChange={(e) => setReturnmeetAndGreet(e.target.value)}
            >
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>

          <div className="w-100">
            <small>Return Wheelchair</small>
            <select
              className="form-select"
              value={wheelChair}
              onChange={(e) => setWheelChair(e.target.value)}
            >
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>
          <div className="w-100">
            <small>Fuel Surcharge (%)</small>
            <input
              type="number"
              value={returngratuityAmount}
              onChange={(e) => setReturngratuityAmount(e.target.value)}
              onBlur={(e) => setReturngratuityAmount(e.target.value)}
              className="form-control"
            />
          </div>
        </div>
        <div className=" passenger-component mt-3">
          <div className="w-100">
            <small>Flight Information</small>
            <FlightInfoInput
              value={returnFlightInfo}
              placeholder="Flight no. e.g. AA100"
              onChange={(val) => setReturnFlightInfo(val)}
            />
          </div>
          <div className="w-100">
            <small>Additional Info</small>
            <textarea
              rows={4}
              type="text"
              value={returnShortDescription}
              onChange={(e) => setReturnShortDescription(e.target.value)}
              placeholder="Additional Info"
              className="form-control"
            />
          </div>
          <div className="w-100">
            <CarSeatSectorComponent
              onChange={(value) => {
                setReturnSeats(value);
              }}
            />
          </div>
        </div>
        <hr />
        <div>
          {locations?.rideType === "round-trip" && (
            <TripSummaryReturnBaseRateContainer
              baseRate={returnBaseRate()}
              primeTime={returnTripPrimeTime()}
              meetAndGreet={returnmeetAndGreet}
              meetAndGreetCost={taxData[0]?.meetGreetCost}
              carSeats={returnSeats}
              gratuity={returnGratuityCost()}
            />
          )}
        </div>
      </div>

      <div>
        <div style={{ borderTop: "3px solid #000000" }} />
      </div>
      {locations?.rideType === "multi-city-trip" && (
        <MulticityTripItemExtraComponent />
      )}

      <PassengerDetailsSection
        areYouPassenger={areYouPassenger}
        setAreYouPassenger={setAreYouPassenger}
        passengerName={passengerName}
        setPassengerName={setPassengerName}
        passengerContactNo={passengerContactNo}
        setPassengerContactNo={setPassengerContactNo}
      />

      <PricingSummarySection
        discount={discount}
        setDiscount={setDiscount}
        discountType={discountType}
        setDiscountType={setDiscountType}
        sumOfBaseRates={sumOfBaseRates}
        taxData={taxData}
        getTax={getTax}
        calculateDiscount={calculateDiscount}
        grandTotal={grandTotal}
        isSaveLoading={isSaveLoading}
        saveAction={saveAction}
      />
    </div>
  );
}

export default TripPassengerComponent;
