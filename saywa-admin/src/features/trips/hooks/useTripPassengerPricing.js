import { CheckNightCalculation } from "../../../Components/new_trip_components/CheckNightCalculation";

/** Pure night-charge helpers (wrappers around CheckNightCalculation). */
export function isNightTime(time) {
  return Boolean(CheckNightCalculation(time)?.isNightTime);
}

export function nightChargeLabel(time) {
  return isNightTime(time) ? "Night" : "Day";
}

export function nightChargeAmount(time, nightAmount = "20") {
  return isNightTime(time) ? nightAmount : "0";
}

export function checkNightTimeCost(time, taxData) {
  const primeTimeCost = parseFloat(taxData?.[0]?.primeTimeCost) || 0;
  return isNightTime(time) ? Math.ceil(primeTimeCost) : 0;
}

/**
 * Pricing / night-charge / gratuity calculations for TripPassengerComponent.
 * Preserves original closure-based behavior — pass the same state deps.
 */
export function useTripPassengerPricing({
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
}) {
  const getAdditionalSeatCost = () => {
    return seats?.reduce((total, res) => total + (res?.count || 0), 0) * 25;
  };

  const mainTripPrimeTimeCost = () => {
    if (taxData) {
      const primeTimeCost = taxData[0]?.primeTimeCost;

      const result = CheckNightCalculation(locations?.pickupTime).isNightTime
        ? primeTimeCost
        : "0";

      return Math.ceil(result);
    }
  };

  const calculateBaseRateMultiCity = (res) => {
    const base = parseFloat(singleVehicle?.basePrice || 0);
    const baseDistance = parseFloat(singleVehicle?.baseDistance || 0);
    const perUnit = parseFloat(singleVehicle?.pricePerUnitDistance || 0);
    const extraDistance = parseFloat(res) - baseDistance;
    const extraCost = perUnit * extraDistance;
    const result = extraDistance <= 0 ? base : base + extraCost;

    return Math.ceil(result);
  };

  const multiCityPrimeTime = () => {
    if (locations.rideType === "multi-city-trip") {
      const sumOfPrimeTimeDistance = locations?.multicityData?.reduce(
        (acc, curr) =>
          CheckNightCalculation(curr.pickupTime)?.isNightTime
            ? acc + CheckNightCalculation(curr.pickupTime)?.amount
            : acc,
        0,
      );

      return sumOfPrimeTimeDistance;
    } else {
      return 0;
    }
  };

  const baseRateAmount = () => {
    let sum = 0;
    if (locations?.rideType === "package-trip") {
      sum = parseFloat(locations?.packageAmount);
    } else if (locations?.rideType === "hourly-trip") {
      let hours = parseFloat(locations?.hour);
      let hourlyRate = parseFloat(singleVehicle?.pricePerUnitHour);
      sum = hours * hourlyRate;
    } else if (
      locations?.rideType === "hotel-trip" ||
      locations?.rideType === "hotel-trip-multi-city" ||
      locations?.rideType === "multi-city-trip"
    ) {
      var basePrice = 0;
      var kms =
        totalKms - parseFloat(singleVehicle?.baseDistance) <= 0
          ? 0
          : totalKms - parseFloat(singleVehicle?.baseDistance);

      var ratePerAdditionalKms = parseFloat(
        singleVehicle?.pricePerUnitDistance,
      );

      basePrice =
        kms * ratePerAdditionalKms + parseFloat(singleVehicle?.basePrice);

      sum = basePrice + calculateMulticityRate();
    } else if (locations?.rideType === "oneway-trip") {
      let vehicleBaseKm = parseFloat(singleVehicle?.baseDistance);
      let currentDistance = totalKms;
      let finalDistance = currentDistance - vehicleBaseKm;

      let basePrice = parseFloat(singleVehicle?.basePrice);
      let amountAfterBaseDistance = parseFloat(
        singleVehicle?.pricePerUnitDistance,
      );
      if (finalDistance <= 0) {
        sum = basePrice;
      } else {
        let fD = finalDistance * amountAfterBaseDistance;
        sum = fD + basePrice;
      }
    } else if (locations?.rideType === "round-trip") {
      var kmsRound =
        totalKms - parseFloat(singleVehicle?.baseDistance) <= 0
          ? 0
          : totalKms - parseFloat(singleVehicle?.baseDistance);

      var ratePerAdditionalKmsRound = parseFloat(
        singleVehicle?.pricePerUnitDistance,
      );
      const kmss = kmsRound;
      let basePriceMain =
        kmss * ratePerAdditionalKmsRound +
        parseFloat(singleVehicle?.basePrice);

      sum = basePriceMain + getAdditionalStopCost();
    }
    return Math.ceil(sum);
  };

  const calculateMulticityRate = () => {
    const baseDistance = parseFloat(singleVehicle?.baseDistance);
    const baseRate = parseFloat(singleVehicle?.basePrice);
    const priceForAdditionalDistance = parseFloat(
      singleVehicle?.pricePerUnitDistance,
    );
    let sumOfAmount = 0;

    multiCityList.forEach((element) => {
      const currentDistance = parseFloat(element?.distance);
      let additionalDistance = currentDistance - baseDistance;

      let amountForThisCity;
      const sumOfAdditionalDistance =
        additionalDistance * priceForAdditionalDistance;
      if (currentDistance > baseDistance) {
        amountForThisCity = sumOfAdditionalDistance + baseRate;
      } else {
        amountForThisCity = baseRate;
      }
      sumOfAmount += amountForThisCity;
    });

    return locations?.rideType === "multi-city-trip" ? sumOfAmount : 0;
  };

  const returnBaseRate = () => {
    return Math.ceil(calculateBaseRate());
  };

  const returnGratuity = () => {
    let baseRates = returnSubtotal();

    let gratuity = (baseRates * returngratuityAmount) / 100;
    return gratuity;
  };

  const getSubTotal = () => {
    let mainSubTotal = mainTripSubTotal();
    let returnSubtotalValue = 0;
    if (locations?.rideType === "round-trip") {
      returnSubtotalValue = returnSubtotal();
    }
    return mainSubTotal + returnSubtotalValue;
  };

  const returnSubtotal = () => {
    if (locations?.rideType === "round-trip") {
      let baseRate = returnBaseRate();
      let primeTime = returnPrimeTime();
      let sum =
        parseFloat(baseRate) +
        primeTime +
        (returnmeetAndGreet === "Yes" ? taxData[0]?.meetGreetCost : 0);

      return sum;
    } else {
      return 0;
    }
  };

  const calculateGratuity = () => {
    return Math.ceil(mainGratuity() + returnGratuity());
  };

  const calculateDiscount = () => {
    let subTotalSum = sumOfBaseRates();

    if (discountType === "percentage") {
      let Sum = subTotalSum;
      let discountAmount = Sum * discount;
      return discountAmount / 100;
    } else {
      return discount;
    }
  };

  const grandTotal = () => {
    let subTotalSum = sumOfBaseRates();
    let Sum = subTotalSum + getTax() - calculateDiscount();
    return Sum;
  };

  const getTax = () => {
    let subTotal = getSubTotal() + parseFloat(calculateGratuity());
    return Math.ceil((subTotal * parseFloat(taxData[0]?.value)) / 100);
  };

  const returnPrimeTime = () => {
    let primeTime = 0;
    if (locations?.rideType === "round-trip") {
      primeTime = CheckNightCalculation(locations?.returnTime).isNightTime
        ? 20
        : 0;
    }
    return primeTime;
  };

  const mainPrimeTime = () => {
    let primeTime = 0;

    primeTime = CheckNightCalculation(locations?.pickupTime).isNightTime
      ? 20
      : 0;

    let multicityPrimeTime = multiCityPrimeTime();
    return primeTime + multicityPrimeTime;
  };

  const mainTripSubTotal = () => {
    const baseRate = calculateBaseRate();
    let subTotal = baseRateAmount();
    let primeTime = mainPrimeTime();
    let additionalSeatCostVal = getAdditionalSeatCost();
    let meetAndGreet = meetGreet === "Yes" ? 25 : 0;
    let stopPrice = getAdditionalStopCost();
    let sum =
      baseRate +
      primeTime +
      additionalSeatCostVal +
      meetAndGreet +
      stopPrice;
    // return sum;
    return 100;
  };

  const mainGratuity = () => {
    let baseRate = mainTripSubTotal();
    let gratuity = gratuityAmount;
    return (baseRate * gratuity) / 100;
  };

  const getAdditionalStopCost = () => {
    let stopsCharges = 0;

    const NoOfStops = wayPoints?.length || 0;
    const stopCharge = parseFloat(singleVehicle?.stopPrice || 0);
    stopsCharges += NoOfStops * stopCharge;

    return stopsCharges;
  };

  const calculateBaseRate = () => {
    let sum = 0;
    if (
      locations?.rideType === "oneway-trip" ||
      locations?.rideType === "round-trip" ||
      locations?.rideType === "multi-city-trip"
    ) {
      let vehicleBaseKm = parseFloat(singleVehicle?.baseDistance);
      let currentDistance = parseFloat(locations?.travelLength);
      let finalDistance = currentDistance - vehicleBaseKm;

      let basePrice = parseFloat(singleVehicle?.basePrice);

      let amountAfterBaseDistance = parseFloat(
        singleVehicle?.pricePerUnitDistance,
      );

      if (finalDistance <= 0) {
        sum = basePrice;
      } else {
        let fD = finalDistance * amountAfterBaseDistance;

        sum = fD + basePrice;
      }
    }

    if (locations?.rideType === "hourly-trip") {
      const totalHours = parseFloat(locations?.hour);
      const ratePerHour = parseFloat(singleVehicle?.pricePerUnitHour);
      sum = totalHours * ratePerHour;
    }

    if (locations?.rideType === "package-trip") {
      sum = parseFloat(locations?.packageAmount);
    }

    return Math.ceil(sum);
  };

  const calculateMeetAndGreet = () => {
    return meetGreet === "Yes" ? taxData[0]?.meetGreetCost : 0;
  };

  const additionalStopCost = () => {
    if (
      locations.rideType === "oneway-trip" ||
      locations?.rideType === "round-trip"
    ) {
      const wayPointsCost = parseFloat(singleVehicle?.stopPrice);
      const wayPointsAmount = wayPoints?.length * wayPointsCost;
      return Math.ceil(wayPointsAmount);
    }

    return 0;
  };

  const additionalSeatCost = () => {
    const carSeatList = seats;
    const sum = carSeatList.reduce(
      (sum, item) => sum + item.count * item.seatCost,
      0,
    );

    return Math.ceil(sum);
  };

  const total = () => {
    const baseRate = calculateBaseRate();
    const stopCost = additionalStopCost();
    const seatCost = additionalSeatCost();
    const primeTime = mainTripPrimeTimeCost();
    const meetAndGreet = calculateMeetAndGreet();

    const sum = baseRate + stopCost + seatCost + primeTime + meetAndGreet;

    return sum;
  };

  const gratuity = () => {
    const gratuityPercentage = parseFloat(gratuityAmount) / 100;
    const amount = total();
    return Math.ceil(amount * gratuityPercentage);
  };

  const totalBaseRate = () => {
    return Math.ceil(total() + gratuity());
  };

  const returnTotal = () => {
    const baseRate = returnBaseRate();
    const stopCost = additionalStopCost();
    const seatCost = returnSeatCosts();
    const primeTime = returnTripPrimeTime();
    const meetAndGreet = returnMeetAndGreet();
    const sum = baseRate + stopCost + seatCost + primeTime + meetAndGreet;
    return sum;
  };

  const returnSeatCosts = () => {
    const carSeatList = returnSeats;
    return carSeatList.reduce(
      (sum, item) => sum + item.count * item.seatCost,
      0,
    );
  };

  const returnGratuityCost = () => {
    const gratuityPercentage = parseFloat(returngratuityAmount) / 100;
    const amount = returnTotal();
    const result = amount * gratuityPercentage;
    return Math.ceil(result);
  };

  const returnTotalBaseRate = () => {
    const sum = returnTotal() + returnGratuityCost();

    return Math.ceil(sum);
  };

  const returnSeatCost = () => {
    return 0;
  };

  const returnTripPrimeTime = () => {
    if (locations?.rideType === "round-trip") {
      if (taxData) {
        const primeTimeCost = taxData[0]?.primeTimeCost;

        const result = CheckNightCalculation(locations?.returnTime).isNightTime
          ? primeTimeCost
          : "0";

        return parseFloat(result);
      }
    }
  };

  const returnMeetAndGreet = () => {
    if (taxData) {
      return returnmeetAndGreet === "Yes" ? taxData[0]?.meetGreetCost : 0;
    }
  };

  const sumOfBaseRates = () => {
    let baseRateSum = 0;

    baseRateSum = firstTripTotal();

    if (locations?.rideType === "round-trip") {
      baseRateSum += returnTotalBaseRate();
    } else if (locations?.rideType === "multi-city-trip") {
      baseRateSum += calculateMultiCityBaseRateSum();
    }

    return baseRateSum;
  };

  const multiadditionalSeatCost = (res) => {
    const carSeatList = res?.additionalSeats;
    const sum = carSeatList.reduce(
      (sum, item) => sum + item.count * item.seatCost,
      0,
    );

    return Math.ceil(sum);
  };

  const calculateMultiCityBaseRateSum = () => {
    let sum = 0;
    locations?.multicityData?.map((res) => {
      const distance = res?.travelLength;
      const base = parseFloat(singleVehicle?.basePrice || 0);
      const baseDistance = parseFloat(singleVehicle?.baseDistance || 0);
      const perUnit = parseFloat(singleVehicle?.pricePerUnitDistance || 0);
      const extraDistance = parseFloat(distance) - baseDistance;
      const extraCost = perUnit * extraDistance;
      const result = extraDistance <= 0 ? base : base + extraCost;
      const seatCost = multiadditionalSeatCost(res);
      const meetGreetVal =
        res?.meetAndGreet === "Yes"
          ? parseFloat(res?.meetAndGreetCost || 0)
          : 0;
      const primeTime = checkNightTime(res?.scheduledTime);
      const gratuityPct = (parseFloat(res?.gratuity || 0) || 0) / 100;
      const tttotal = result + seatCost + primeTime + meetGreetVal;
      const gratuityAmt = tttotal * gratuityPct;

      const totalVal = tttotal + gratuityAmt;

      sum += totalVal;
    });
    return Math.ceil(sum);
  };

  const calculateVehiclePrice = (totalKmsVal) => {
    const base = parseFloat(singleVehicle?.basePrice || 0);
    const baseDistance = parseFloat(singleVehicle?.baseDistance || 0);
    const perUnit = parseFloat(singleVehicle?.pricePerUnitDistance || 0);
    const extraDistance = totalKmsVal - baseDistance;
    const result = extraDistance <= 0 ? base : base + perUnit * extraDistance;

    return Math.ceil(result);
  };

  const checkNightTime = (time) => {
    return checkNightTimeCost(time, taxData);
  };

  const calculateTotal = (res) => {
    const baseRate = calculateVehiclePrice(res?.travelLength);
    const meetGreetVal =
      res?.meetAndGreet === "Yes" ? parseFloat(res?.meetAndGreetCost || 0) : 0;
    const seatCost = additionalSeatCost(res);
    const primeTime = checkNightTime(res?.scheduledTime);
    const gratuityPct = (parseFloat(res?.gratuity || 0) || 0) / 100;

    const sum = baseRate + seatCost + primeTime + meetGreetVal + gratuityPct;
    const gratuityAmt = sum * gratuityPct;

    void (sum + gratuityAmt); // preserve original unused grandTotal calc
    return Math.ceil(baseRate);
    // return Math.ceil(grandTotalVal);
  };

  const firstTripTotal = () => {
    return totalBaseRate();
  };

  return {
    getAdditionalSeatCost,
    mainTripPrimeTimeCost,
    calculateBaseRateMultiCity,
    multiCityPrimeTime,
    baseRateAmount,
    calculateMulticityRate,
    returnBaseRate,
    returnGratuity,
    getSubTotal,
    returnSubtotal,
    calculateGratuity,
    calculateDiscount,
    grandTotal,
    getTax,
    returnPrimeTime,
    mainPrimeTime,
    mainTripSubTotal,
    mainGratuity,
    getAdditionalStopCost,
    calculateBaseRate,
    calculateMeetAndGreet,
    additionalStopCost,
    additionalSeatCost,
    total,
    gratuity,
    totalBaseRate,
    returnTotal,
    returnSeatCosts,
    returnGratuityCost,
    returnTotalBaseRate,
    returnSeatCost,
    returnTripPrimeTime,
    returnMeetAndGreet,
    sumOfBaseRates,
    multiadditionalSeatCost,
    calculateMultiCityBaseRateSum,
    calculateTotal,
    calculateVehiclePrice,
    checkNightTime,
    firstTripTotal,
    isNightTime,
    nightChargeLabel,
    nightChargeAmount,
  };
}

export default useTripPassengerPricing;
