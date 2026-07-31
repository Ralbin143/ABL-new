import { useEffect, useState } from "react";
import AppCheckbox from '@/shared/ui/AppCheckbox';
import { Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { activeStepx } from '@/store/StepperSlice';
import { resetSuccess } from '@/store/orders/OrderSlice';
import Cookies from "js-cookie";
import { location } from '@/store/Places';
import { CheckNightCalculation } from "./CheckNightCalculation";
import dayjs from 'dayjs';

function TripSummaryContainer({
  totalBaseRate,
  returnBaseRate,
  multiCityBaseRate,
}) {
  const dispatch = useDispatch();
  const [isTermsAgreed, setIsTermsAgreed] = useState(false);

  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { vehicle } = useSelector((state) => state?.selectedVehicle);
  const { appSettings } = useSelector((state) => state?.appSettings);
  const { locations } = useSelector((state) => state?.locations);
  const { returnData } = useSelector((state) => state?.returnData);
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);
  const [multiCityList, setMultiCityList] = useState([]);

  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  useEffect(() => {
    generateMulticityData();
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
      });
    }

    setMultiCityList(list);
  };

  const calculateMulticityRate = () => {
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const priceForAdditionalDistance = parseFloat(
      vehicles[0]?.pricePerUnitDistance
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

  const agreeTerms = (e) => {
    const checked =
      typeof e === "boolean" ? e : Boolean(e?.target?.checked ?? e);
    setIsTermsAgreed(checked);
  };

  const makePaymentAction = () => {
    dispatch(resetSuccess(false));
    const userCookie = Cookies.get("udtl");
    let customerId = null;

    if (userCookie) {
      try {
        const userData = JSON.parse(userCookie);
        customerId = userData.uid;
      } catch (error) {
        console.error("Error parsing user cookie:", error);
      }
    }

    const returnBaseRateAmount = () => {
      if (locations?.rideType === "round-trip") {
        // BASE RATE

        const distance =
          returnData?.returnViaSameRoute === "Yes"
            ? Math.ceil(parseFloat(locations?.travelLength))
            : returnData?.returnDistance;
        const baseRateAmt = parseFloat(vehicles[0]?.basePrice);
        const baseDistance = parseFloat(vehicles[0]?.baseDistance);
        const rateAfterBaseDistance = parseFloat(
          vehicles[0]?.pricePerUnitDistance
        );

        const distanceDiffrence = Math.ceil(distance - baseDistance);
        const additionalDistanceCost =
          distanceDiffrence <= 0
            ? 0
            : distanceDiffrence * rateAfterBaseDistance;

        const baseRate =
          Math.ceil(baseRateAmt) + Math.ceil(additionalDistanceCost);

        // BASE RATE

        return baseRate;
      }
      return 0;
    };
    const calculateAdditionalMile = () => {
      const mainDistance = locations?.travelLength;
      const baseDistance = parseFloat(vehicles[0]?.baseDistance);
      const netDistance = mainDistance - baseDistance;
      return Math.ceil(netDistance > 0 ? netDistance : 0);
    };

    const firstBaseRateAmount = () => {
      if (locations?.rideType === "oneway-trip") {
        const baseRate = parseFloat(vehicles[0]?.basePrice);
        const additionalDistance = calculateAdditionalMile();
        const additionalDistancePrice = parseFloat(
          vehicles[0]?.pricePerUnitDistance
        );
        const additionalCost = additionalDistance * additionalDistancePrice;
        const firstBaseRate = additionalCost + baseRate;
        return parseFloat(firstBaseRate);
      }

      if (locations?.rideType === "round-trip") {
        const baseRate = parseFloat(vehicles[0]?.basePrice);
        const additionalDistance = calculateAdditionalMile();
        const additionalDistancePrice = parseFloat(
          vehicles[0]?.pricePerUnitDistance
        );
        const additionalCost = additionalDistance * additionalDistancePrice;
        const firstBaseRate = additionalCost + baseRate;
        return parseFloat(firstBaseRate);
      }
      if (locations?.rideType === "multi-city-trip") {
        const baseRate = parseFloat(vehicles[0]?.basePrice);
        const additionalDistance = calculateAdditionalMile();
        const additionalDistancePrice = parseFloat(
          vehicles[0]?.pricePerUnitDistance
        );
        const additionalCost = additionalDistance * additionalDistancePrice;
        const firstBaseRate = additionalCost + baseRate;
        return parseFloat(firstBaseRate);
      }

      if (locations?.rideType === "hourly-trip") {
        const hour = parseFloat(locations?.hour);
        const hourlyrate = parseFloat(vehicles[0]?.pricePerUnitHour);
        return hour * hourlyrate;
      }

      if (locations?.rideType === "package-trip") {
        const sum = parseFloat(locations?.baseRate);
        return sum;
      }

      // const primeTimeCost = taxData[0]?.primeTimeCost;
      // const primeTime = CheckNightCalculation(locations?.pickupTime).isNightTime
      //   ? primeTimeCost
      //   : 0;
      // const returnBaseRateamt =
      //   locations?.rideType === "round-trip" ? parseFloat(returnBaseRate) : 0;
      // const multiCityBaseRateamt =
      //   locations?.rideType === "multi-city-trip"
      //     ? parseFloat(multiCityBaseRate)
      //     : 0;
      // const baseRateamt = parseFloat(totalBaseRate) - primeTime;
      // return baseRateamt - returnBaseRateamt - multiCityBaseRateamt;
    };

    const bookingData = {
      baseRate: firstBaseRateAmount(),
      totalBaseRate: totalBaseRate,
      customerId: customerId,
      carryBags: locations?.carryBags,
      checkedBags: locations?.checkedBags,
      destination: locations?.destination,
      discount: calculateDiscount(),
      flightInformation: locations?.flightInformation,
      gratuity: locations?.gratuity,
      gratuityFinalAmount: Math.ceil(calculateGratuity()),
      hour: locations.hour,
      isPrimeTime: locations?.isPrimeTime === "Yes" ? "Yes" : "No",
      meetAndGreet: locations?.meetAndGreet,
      meetAndGreetCost: taxData[0]?.meetGreetCost,
      multicityData: locations?.multicityData || [],
      nightCharge: locations?.isPrimeTime,
      noOfBags: locations?.noOfBags,
      noOfPassengers: locations?.noOfPassengers,
      PackageName: locations?.PackageName,
      pickupDate: locations?.pickupDate,
      pickupTime: locations?.pickupTime,
      primeTimeCost: taxData[0]?.primeTimeCost,
      returncarryOnBagsCount: returnData?.returncarryOnBagsCount,
      returnCharge: returnBaseRateAmount(),
      returncheckedBagCount: returnData?.returncheckedBagCount,
      returnDate: locations?.returnDate,
      returngratuityAmount: returnData?.returngratuityAmount,
      returngratuityFinalAmount: Math.ceil(calcualteReturnGratuity()),
      returnnoOfBags: returnData?.returnnoOfBags,
      returnnoOfPassengers: returnData?.returnnoOfPassengers,
      returnmeetAndGreet: returnData?.returnmeetAndGreet,
      returnSubTotal: Math.ceil(sumOfReturnSubTotal()),
      returnseats: returnData?.returnseats,
      returnTime: locations?.returnTime,
      rideType: locations?.rideType,
      routeNo: locations?.routeNo,
      seats: locations?.seats,
      shortDescription: locations?.shortDescription,
      source: locations?.source,
      stops: wayPointsList,
      subTotal: finalSubTotal(),
      //  Math.ceil(
      //   calculateSubTotal() + Math.ceil(sumOfReturnSubTotal())
      // ),
      tax: Math.ceil(calculateTax()),
      totalAmount:
        calculateGrandTotal() < 0 ? 0 : Math.ceil(calculateGrandTotal()),
      travelLength: locations?.travelLength,
      tripOccasion: locations?.tripOccasion,
      tripOccasionDetails: locations?.tripOccasionDetails,
      tripStatus: "Booked",
      vehicleId: vehicle,
      voucherCode: locations?.voucherCode,
      walletAmount: locations.walletAmount ? locations.walletAmount : "0",
      returnFlightInfo: locations?.returnFlightInfo,
      returnShortDescription: locations?.returnShortDescription,
      // voucherAmount: referalOfferValue,
      // walletBalance: walletBalance,
      // returnneedWheelChair: returnData?.returnneedWheelChair,
      additionalPassengerDetails: locations?.additionalPassengerDetails,
    };

    dispatch(location(bookingData));
    dispatch(activeStepx(2));
    // }
  };

  const calcualteBaseRate = () => {
    var basePrice = 0;
    let totalKms = locations.travelLength;

    if (locations?.rideType === "oneway-trip") {
      var kms =
        totalKms - parseFloat(vehicles[0]?.baseDistance) <= 0
          ? 0
          : totalKms - parseFloat(vehicles[0]?.baseDistance);
      var ratePerAdditionalKms = parseFloat(vehicles[0]?.pricePerUnitDistance);
      basePrice =
        Math.ceil(kms) * ratePerAdditionalKms +
        parseFloat(vehicles[0]?.basePrice);
    } else if (locations.rideType === "hourly-trip") {
      var hrs = locations.hour;
      var ratePerHour = parseFloat(vehicles[0]?.pricePerUnitHour);
      basePrice = hrs * ratePerHour;
    } else if (locations.rideType === "package-trip") {
      basePrice = parseFloat(locations?.baseRate);
    } else if (locations?.rideType === "round-trip") {
      var kms =
        totalKms - parseFloat(vehicles[0]?.baseDistance) <= 0
          ? 0
          : totalKms - parseFloat(vehicles[0]?.baseDistance);

      var ratePerAdditionalKms = parseFloat(vehicles[0]?.pricePerUnitDistance);
      const kmss = kms;
      let basePriceMain =
        kmss * ratePerAdditionalKms + parseFloat(vehicles[0]?.basePrice);

      basePrice = basePriceMain;
    } else if (locations?.rideType === "multi-city-trip") {
      var kms =
        totalKms - parseFloat(vehicles[0]?.baseDistance) <= 0
          ? 0
          : totalKms - parseFloat(vehicles[0]?.baseDistance);

      var ratePerAdditionalKms = parseFloat(vehicles[0]?.pricePerUnitDistance);

      basePrice =
        kms * ratePerAdditionalKms + parseFloat(vehicles[0]?.basePrice);
    }

    return basePrice;
  };

  const finalBaseRate = () => {
    return parseFloat(totalBaseRate);
  };

  const finalSubTotal = () => {
    return finalBaseRate();
  };

  const calculateSubTotal = () => {
    return finalSubTotal();
  };

  const calculateGratuity = () => {
    let meetGreet =
      locations?.meetAndGreet === "Yes" ? taxData[0]?.meetGreetCost : 0;
    let additionalSeatscount = locations?.seats?.reduce(
      (total, seat) => total + seat.count,
      0
    );
    let carSeatCost = isTaxSuccess ? taxData[0]?.carSeatCost : 0;
    let additionalSeats = additionalSeatscount * carSeatCost;

    const bbaserrate = finalBaseRate() - returnBaseRate;

    const baseRate = bbaserrate + meetGreet + additionalSeats;

    let gratuityPercentage = parseFloat(locations?.gratuity);
    let regularGratuity = (baseRate * gratuityPercentage) / 100;
    // let regularGratuity = (calculateSubTotal() * gratuityPercentage) / 100;

    return regularGratuity;
  };

  const calculateTax = () => {
    let sumOfSubTotal = calculateSubTotal() + sumOfReturnSubTotal();
    let sumOfGratuity = calculateGratuity() + calcualteReturnGratuity();
    let preTaxAmount = sumOfSubTotal + sumOfGratuity;
    const taxDatas = isTaxSuccess ? parseInt(taxData[0].value) : 0;
    return Math.ceil((preTaxAmount * taxDatas) / 100);
  };

  const calculateDiscount = () => {
    let discountAmount = locations?.discount ? locations?.discount : 0;
    return Math.ceil(discountAmount);
  };

  const calculateAdditionalStopCost = () => {
    const stopCost = vehicles[0]?.stopPrice;
    const noOfStops = wayPoints.length;

    return Math.ceil(stopCost * noOfStops);
  };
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
  const calculateGrandTotal = () => {
    let sumOfSubTotal = finalSubTotal();
    // Math.ceil(sumOfReturnSubTotal()) + Math.ceil(sumOfBaseRate());

    return sumOfSubTotal + calculateTax() - calculateDiscount();
  };

  const sumOfReturnBaseRate = () => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const additionalDistance = calculateReturnAdditionalMile();
    const additionalDistancePrice = parseFloat(
      vehicles[0]?.pricePerUnitDistance
    );
    const stopCost = calculateReturnAdditionalStopCost();

    const additionalRate = additionalDistance * additionalDistancePrice;
    return Math.ceil(
      baseRate + additionalRate + stopCost + returnPrimeTimeCost()
    );
  };
  const calculateReturnAdditionalMile = () => {
    const mainDistance =
      returnData?.returnViaSameRoute === "Yes"
        ? locations?.travelLength
        : locations?.returnDistances;
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const netDistance = mainDistance - baseDistance;
    return Math.ceil(netDistance > 0 ? netDistance : 0);
  };

  const calculateReturnAdditionalStopCost = () => {
    const stopCost = vehicles[0]?.stopPrice;
    const noOfStops = wayPoints.length;

    return Math.ceil(
      returnData?.returnViaSameRoute === "Yes" ? stopCost * noOfStops : 0
    );
  };

  const primeTimeCost = () => {
    const isPrimeTime = CheckNightCalculation(
      locations?.pickupTime
    ).isNightTime;
    const primeTimeCost = taxData[0]?.primeTimeCost;

    return isPrimeTime ? primeTimeCost : 0;
  };
  const returnPrimeTimeCost = () => {
    if (locations?.rideType === "round-trip") {
      const isPrimeTime = CheckNightCalculation(
        locations?.returnTime
      ).isNightTime;
      const primeTimeCost = taxData[0]?.primeTimeCost;
      return isPrimeTime ? primeTimeCost : 0;
    }

    return 0;
  };

  const sumOfReturnSubTotal = () => {
    let returnBaseRate = 0;
    if (locations?.rideType === "round-trip") {
      returnBaseRate = sumOfReturnBaseRate();
    } else {
      returnBaseRate = 0;
    }

    return Math.ceil(returnBaseRate);
  };

  const calcualteReturnGratuity = () => {
    let returnGratuity = parseFloat(returnData?.gratuityAmount) || 0;

    let retunGratuityFinalAmount =
      (sumOfReturnSubTotal() * returnGratuity) / 100;
    return locations?.rideType === "round-trip" ? retunGratuityFinalAmount : 0;
  };

  // NEW CALCULATION

  const totalGratuity = () => {
    // const mainTripGratuity = calculateGratuity();
    let mainTripGratuity =
      Math.ceil(calculateGratuity()) + Math.ceil(calcualteReturnGratuity());

    return mainTripGratuity;
  };

  return (
    <div>
      <div className="d-flex justify-content-between">
        <div style={{ fontSize: ".9rem" }}>Sub total</div>
        <div>$ {Math.ceil(finalSubTotal()).toFixed(2)}</div>
      </div>
      {/* <div className="d-flex justify-content-between">
        <div style={{ fontSize: ".9rem" }}>Gratuity</div>
        <div>$ {Math.ceil(totalGratuity()).toFixed(2)}</div>
      </div> */}
      <div className="d-flex justify-content-between">
        <div style={{ fontSize: ".9rem" }}>Tax ({taxData[0]?.value}%)</div>
        <div>$ {Math.ceil(calculateTax()).toFixed(2)}</div>
      </div>{" "}
      <hr />
      <div className="d-flex justify-content-between">
        <div
          style={{
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          Total Fee
        </div>
        <div
          className="text-end"
          style={{ fontSize: "25px", fontWeight: "600" }}
        >
          ${" "}
          {calculateGrandTotal() < 0
            ? "0.00"
            : Math.ceil(calculateGrandTotal()).toFixed(2)}
        </div>
      </div>
      <AppCheckbox
        checked={isTermsAgreed}
        onChange={(e) => agreeTerms(e)}
      >
        <div
          style={{
            fontSize: "12px",
            fontWeight: "400",
            color: "#dcdcdc",
          }}
        >
          I have read and agree to the{" "}
          <a
            style={{
              fontSize: "12px",
              color: "white",
              borderBottom: "1px solid",
              fontWeight: "400",
            }}
            href={`${process.env.REACT_APP_URL}/terms-conditions-privacy-policy`}
            target="_blank"
            rel="nofollow"
          >
            Terms &amp; Policies
          </a>
        </div>
      </AppCheckbox>
      <div className="mt-3">
        <Button
          variant="contained"
          disabled={!isTermsAgreed}
          style={{
            background: !isTermsAgreed
              ? "#262626"
              : `#${appSettings?.primaryColor}`,
            color: !isTermsAgreed ? "#585858" : "black",
          }}
          className="w-100"
          onClick={() => makePaymentAction()}
        >
          CONTINUE
        </Button>
      </div>
    </div>
  );
}

export default TripSummaryContainer;
