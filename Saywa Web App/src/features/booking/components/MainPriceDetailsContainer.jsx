import PriceSummaryContainer from "./PriceSummaryContainer";
import AdditionalItemsListContainer from "./AdditionalItemsListContainer";
import TripSummaryContainer from "./TripSummaryContainer";
import { useSelector } from "react-redux";
import { CheckNightCalculation } from "./CheckNightCalculation";

function MainPriceDetailsContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { locations } = useSelector((state) => state?.locations);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);
  const { returnData } = useSelector((state) => state?.returnData);

  const calculateAdditionalMile = () => {
    const mainDistance = locations?.travelLength;
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const netDistance = mainDistance - baseDistance;
    return Math.ceil(netDistance > 0 ? netDistance : 0);
  };

  const multiCityBaseRate = () => {
    let sum = 0;
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const unitPerDistance = parseFloat(vehicles[0]?.pricePerUnitDistance);
    locations?.multicityData?.forEach((element) => {
      const additionalDistance = calculateMultiCityAdditionalMile(
        element?.distance
      );
      const additionalRate = additionalDistance * unitPerDistance;
      const primeTime = primeTimeCharge(element?.isPrimeTime);

      let sumOfAdditionalSeats = 0;
      element?.additionalSeats.forEach((seat) => {
        const seatCost = parseFloat(seat?.seatCost);
        const seatCount = parseFloat(seat?.count);
        sumOfAdditionalSeats += seatCost * seatCount;
      });

      const gratuityPercentage = parseFloat(element?.gratuity) || 0;
      const total =
        baseRate + primeTime + additionalRate + sumOfAdditionalSeats;
      const gratuityAmount = Math.ceil((total * gratuityPercentage) / 100);

      sum += Math.ceil(total + gratuityAmount);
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
    const result =
      locations?.rideType === "hourly-trip"
        ? hourlyBaseRate()
        : locations?.rideType === "package-trip"
        ? packageBaseRate()
        : locations?.rideType === "oneway-trip"
        ? sumOfBaseRate()
        : locations?.rideType === "round-trip"
        ? sumOfBaseRate() + returnBaseRate()
        : locations?.rideType === "multi-city-trip"
        ? sumOfBaseRate() + multiCityBaseRate()
        : 0;
    return result;
  };

  const sumOfBaseRate = () => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const additionalDistance = calculateAdditionalMile();

    const additionalDistancePrice = parseFloat(
      vehicles[0]?.pricePerUnitDistance
    );
    const primeTimeCost = taxData[0]?.primeTimeCost;
    const primeTime = CheckNightCalculation(locations?.pickupTime).isNightTime
      ? primeTimeCost
      : 0;

    const meetAndGreetFee =
      locations?.meetAndGreet === "Yes"
        ? parseFloat(taxData[0]?.meetGreetCost)
        : 0;
    let sum = 0;
    locations?.seats.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      sum += seatCost * seatCount;
    });

    const additionalSeatCost = sum;
    const additionalRate = additionalDistance * additionalDistancePrice;

    const sumOfBaseRate =
      baseRate +
      additionalRate +
      primeTime +
      calculateAdditionalStopCost() +
      meetAndGreetFee +
      additionalSeatCost;

    const gratuityPercentage = parseFloat(locations?.gratuity) || 0;
    const gratuityAmount = Math.ceil(
      (sumOfBaseRate * gratuityPercentage) / 100
    );

    const totalWithGratuity = sumOfBaseRate + gratuityAmount;
    return Math.ceil(totalWithGratuity);
  };

  const calculateAdditionalStopCost = () => {
    const totalStops = wayPoints.length;
    const stopCost = parseFloat(vehicles[0]?.stopPrice);
    return Math.ceil(totalStops * stopCost);
  };

  const returnBaseRate = () => {
    if (locations?.rideType === "round-trip") {
      // BASE RATE

      console.log("locations?.travelLength", locations?.travelLength);
      console.log("returnData?.returnDistance", returnData?.returnDistance);
      const distance =
        returnData?.returnViaSameRoute === "Yes"
          ? Math.ceil(parseFloat(locations?.travelLength))
          : Math.ceil(parseFloat(returnData?.returnDistance));
      const baseRateAmt = parseFloat(vehicles[0]?.basePrice);
      const baseDistance = parseFloat(vehicles[0]?.baseDistance);
      const rateAfterBaseDistance = parseFloat(
        vehicles[0]?.pricePerUnitDistance
      );

      const distanceDiffrence = distance - baseDistance;
      const additionalDistanceCost =
        distanceDiffrence <= 0 ? 0 : distanceDiffrence * rateAfterBaseDistance;

      const baseRate = Math.ceil(baseRateAmt + additionalDistanceCost);

      // BASE RATE

      const returnPrimeTime = CheckNightCalculation(locations?.returnTime)
        .isNightTime
        ? taxData[0]?.primeTimeCost
        : 0;

      const returnMeetAndGreet =
        returnData?.meetAndGreet === "Yes"
          ? parseFloat(taxData[0]?.meetGreetCost)
          : 0;

      let sum = 0;
      returnData?.seats.forEach((element) => {
        const seatCost = parseFloat(element?.seatCost);
        const seatCount = parseFloat(element?.count);
        sum += seatCost * seatCount;
      });

      const returnStops =
        returnData?.returnViaSameRoute === "Yes"
          ? calculateAdditionalStopCost()
          : 0;

      const subTotal =
        baseRate + returnPrimeTime + returnMeetAndGreet + sum + returnStops;

      const gratuityPercentage = parseFloat(returnData?.gratuityAmount) || 0;
      const gratuityAmount = Math.ceil((subTotal * gratuityPercentage) / 100);
      const gTotal = subTotal;

      return gTotal + gratuityAmount;
    }
    return 0;
  };

  const packageBaseRate = () => {
    if (locations?.rideType === "package-trip") {
      const vehicleCost = locations?.baseRate;
      const primeTimeCost = taxData[0]?.primeTimeCost;
      const primeTime = CheckNightCalculation(locations?.pickupTime).isNightTime
        ? primeTimeCost
        : 0;
      const meetAndGreet =
        locations?.meetAndGreet === "Yes"
          ? parseFloat(taxData[0]?.meetGreetCost)
          : 0;
      let sumOfAdditionalSeats = 0;
      locations?.seats.forEach((seat) => {
        const seatCost = parseFloat(seat?.seatCost);
        const seatCount = parseFloat(seat?.count);
        sumOfAdditionalSeats += seatCost * seatCount;
      });

      const sum = vehicleCost + primeTime + meetAndGreet + sumOfAdditionalSeats;
      const gratuityPercentage = parseFloat(locations?.gratuity) / 100;

      const gratuityAmount = sum * gratuityPercentage;
      return sum + gratuityAmount;
    }
    return 0;
  };

  const hourlyBaseRate = () => {
    if (locations?.rideType === "hourly-trip") {
      const hourlyRate = parseFloat(vehicles[0]?.pricePerUnitHour);
      const hours = parseFloat(locations?.hour);
      const totalHourlyRate = hourlyRate * hours;
      const primeTimeRate = parseFloat(taxData[0]?.primeTimeCost);

      const meetAndGreet =
        locations?.meetAndGreet === "Yes"
          ? parseFloat(taxData[0]?.meetGreetCost)
          : 0;

      let sumOfAdditionalSeats = 0;
      locations?.seats.forEach((seat) => {
        const seatCost = parseFloat(seat?.seatCost);
        const seatCount = parseFloat(seat?.count);
        sumOfAdditionalSeats += seatCost * seatCount;
      });

      const primeTime = CheckNightCalculation(locations?.pickupTime).isNightTime
        ? primeTimeRate
        : 0;
      const sum =
        totalHourlyRate + meetAndGreet + primeTime + sumOfAdditionalSeats;

      const gratuityPercentage = parseFloat(locations?.gratuity) || 0;
      const gratuityAmount = Math.ceil((sum * gratuityPercentage) / 100);

      return Math.ceil(sum + gratuityAmount);
    }
    return 0;
  };

  return (
    <div
      className="review-booking-card p-13 "
      style={{
        borderRadius: "15px",
        position: "sticky",
        top: "10px",
        color: "#dcdcdc !important",
        boxShadow: "-10px -5px 40px 0 rgba(0, 0, 0, .1)",
      }}
    >
      <PriceSummaryContainer />
      <hr />
      <AdditionalItemsListContainer totalBaseRate={grandTotalBaseRate()} />
      <hr />
      <TripSummaryContainer
        totalBaseRate={grandTotalBaseRate()}
        returnBaseRate={returnBaseRate()}
        multiCityBaseRate={multiCityBaseRate()}
      />
    </div>
  );
}

export default MainPriceDetailsContainer;
