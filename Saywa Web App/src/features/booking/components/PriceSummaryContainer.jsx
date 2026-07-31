import { useSelector } from "react-redux";
import ReviewBookingMainTripPriceDetailsContainer from "./review_bookings/ReviewBookingMainTripPriceDetailsContainer";
import ReviewBookingReturnTripPriceDetailsContainer from "./review_bookings/ReviewBookingReturnTripPriceDetailsContainer";
import ReviewBookingHourlyTripPriceDetailsContainer from "./review_bookings/ReviewBookingHourlyTripPriceDetailsContainer";
import ReviewBookingMultiCityTripPriceDetailsContainer from "./review_bookings/ReviewBookingMultiCityTripPriceDetailsContainer";
import { CheckNightCalculation } from "./CheckNightCalculation";
import ReviewBookingPackageTripPriceContainer from "./review_bookings/ReviewBookingPackageTripPriceContainer";

function PriceSummaryContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { locations } = useSelector((state) => state?.locations);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const calculateAdditionalMile = () => {
    const mainDistance = locations?.travelLength;
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const netDistance = mainDistance - baseDistance;
    return Math.ceil(netDistance > 0 ? netDistance : 0);
  };
  const sumOfBaseRate = () => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const additionalDistance = calculateAdditionalMile();
    const additionalDistancePrice = parseFloat(
      vehicles[0]?.pricePerUnitDistance
    );
    const additionalRate = additionalDistance * additionalDistancePrice;
    return Math.ceil(
      baseRate +
        additionalRate +
        calculateAdditionalStopCost() +
        primeTimeCost()
    );
  };

  const calculateAdditionalStopCost = () => {
    const stopCost = vehicles[0]?.stopPrice;
    const noOfStops = wayPoints.length;
    return locations?.rideType === "multi-city-trip"
      ? 0
      : Math.ceil(stopCost * noOfStops);
  };

  const primeTimeCost = () => {
    const isPrimeTime = CheckNightCalculation(
      locations?.pickupTime
    ).isNightTime;
    const primeTimeCost = taxData[0]?.primeTimeCost;

    return isPrimeTime ? primeTimeCost : 0;
  };

  const multiCityBaseRate = () => {
    let sum = 0;
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const unitPerDistance = parseFloat(vehicles[0]?.pricePerUnitDistance);
    locations?.multicityData.forEach((element) => {
      console.log(element);
      const additionalDistance = calculateMultiCityAdditionalMile(
        element?.distance
      );
      const additionalRate = additionalDistance * unitPerDistance;
      const primeTime = primeTimeCharge(element?.isPrimeTime);

      const total = baseRate + primeTime + additionalRate;
      sum += total;
    });

    return locations?.rideType === "multi-city-trip" ? sum : 0;
  };

  const primeTimeCharge = (value) => {
    const primeTimeValue = isTaxSuccess ? taxData[0]?.primeTimeCost : 0;
    return value === "Yes" ? primeTimeValue : 0;
  };

  const calculateMultiCityAdditionalMile = (value) => {
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const distance = parseFloat(value);
    const additionalDistance = Math.ceil(distance - baseDistance);
    return additionalDistance > 0 ? additionalDistance : 0;
  };

  const grandTotalBaseRate = () => {
    const primeTimeCost = sumOfBaseRate();
    return primeTimeCost + multiCityBaseRate();
  };

  return (
    <div>
      <div
        style={{
          fontWeight: "600",
          fontSize: "20px",
          marginBottom: "20px",
        }}
      >
        Price Details
      </div>
      <hr />
      {locations.rideType === "oneway-trip" ||
      locations?.rideType === "round-trip" ? (
        <ReviewBookingMainTripPriceDetailsContainer />
      ) : locations?.rideType === "multi-city-trip" ? (
        <ReviewBookingMainTripPriceDetailsContainer />
      ) : locations.rideType === "hourly-trip" ? (
        <ReviewBookingHourlyTripPriceDetailsContainer />
      ) : locations.rideType === "package-trip" ? (
        <ReviewBookingPackageTripPriceContainer />
      ) : null}
      {locations?.rideType === "round-trip" && (
        <ReviewBookingReturnTripPriceDetailsContainer />
      )}
      {locations?.rideType === "multi-city-trip" && (
        <ReviewBookingMultiCityTripPriceDetailsContainer />
      )}
    </div>
  );
}

export default PriceSummaryContainer;
