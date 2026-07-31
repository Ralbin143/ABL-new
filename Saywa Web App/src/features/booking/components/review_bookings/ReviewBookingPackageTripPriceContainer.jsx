import React from "react";
import { useSelector } from "react-redux";
import { CheckNightCalculation } from "../CheckNightCalculation";

function ReviewBookingPackageTripPriceContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { locations } = useSelector((state) => state?.locations);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const primeTimeCost = () => {
    const isPrimeTime = CheckNightCalculation(
      locations?.pickupTime
    ).isNightTime;
    const primeTimeCost = taxData[0]?.primeTimeCost;

    return isPrimeTime ? primeTimeCost : 0;
  };

  const additionalSeatCosts = () => {
    let sumOfAdditionalSeats = 0;
    locations?.seats.forEach((seat) => {
      const seatCost = parseFloat(seat?.seatCost);
      const seatCount = parseFloat(seat?.count);
      sumOfAdditionalSeats += seatCost * seatCount;
    });
    return Math.ceil(sumOfAdditionalSeats);
  };

  const sumOfBaseRate = () => {
    const baseRate =
      locations?.rideType === "package-trip"
        ? locations?.baseRate
        : parseFloat(locations?.totalAmount);

    const meetAndGreet =
      locations?.meetAndGreet === "Yes"
        ? parseFloat(taxData[0]?.meetGreetCost)
        : 0;

    return Math.ceil(
      baseRate + additionalSeatCosts() + primeTimeCost() + meetAndGreet
    );
  };
  const gratuityCost = () => {
    const baseRateCost = sumOfBaseRate();
    const gratuityPercentage = parseFloat(locations?.gratuity) / 100;
    const gratuityAmount = baseRateCost * gratuityPercentage;
    return Math.ceil(gratuityAmount);
  };

  return (
    isTaxSuccess && (
      <div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Package Cost
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${Math.ceil(locations?.baseRate).toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>Prime Time</div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${primeTimeCost().toFixed(2)}
          </div>
        </div>

        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Meet & Greet
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            $
            {Math.ceil(
              locations?.meetAndGreet === "Yes"
                ? parseFloat(taxData[0]?.meetGreetCost)
                : 0
            ).toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Additional Seat Cost
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${Math.ceil(additionalSeatCosts()).toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>Fuel Surcharge</div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${Math.ceil(gratuityCost()).toFixed(2)}
          </div>
        </div>
      </div>
    )
  );
}

export default ReviewBookingPackageTripPriceContainer;
