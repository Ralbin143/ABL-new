import { useSelector } from "react-redux";
import { CheckNightCalculation } from "../CheckNightCalculation";

function ReviewBookingHourlyTripPriceDetailsContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { locations } = useSelector((state) => state?.locations);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const primeTimeCost = () => {
    const isPrimeTime = CheckNightCalculation(
      locations?.pickupTime,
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

  const calculateCost = () => {
    const totalHours = locations?.hour;
    const hourlyRate = parseFloat(vehicles[0]?.pricePerUnitHour);
    const cost = totalHours * hourlyRate;
    const primeTimeCosts = primeTimeCost();
    const additionalSeatCost = additionalSeatCosts();
    const meetAndGreetCost =
      locations?.meetAndGreet === "Yes"
        ? parseFloat(taxData[0]?.meetGreetCost)
        : 0;

    const gratuityAmount =
      cost + primeTimeCosts + additionalSeatCost + meetAndGreetCost;
    return Math.ceil(gratuityAmount);
  };

  const gratuityCost = () => {
    const baseHourlyCost = calculateCost();

    const gratuityPercentage = parseFloat(locations?.gratuity) / 100;

    const gratuityAmount = baseHourlyCost * gratuityPercentage;
    return Math.ceil(gratuityAmount);
  };
  return (
    isTaxSuccess && (
      <div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>Hours</div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            {locations?.hour} Hours
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Rate per Hour
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${parseFloat(vehicles[0]?.pricePerUnitHour).toFixed(2)}
          </div>
        </div>
        {CheckNightCalculation(locations?.pickupTime).isNightTime && (
          <div className="d-flex justify-content-between">
            <div style={{ fontSize: "14px", fontWeight: "300" }}>
              Prime Time Cost
            </div>
            <div style={{ fontSize: "14px", fontWeight: "300" }}>
              ${primeTimeCost().toFixed(2)}
            </div>
          </div>
        )}
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Meet & Greet
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            $
            {parseFloat(
              locations?.meetAndGreet === "Yes"
                ? parseFloat(taxData[0]?.meetGreetCost)
                : 0,
            ).toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Additional Seat Cost
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${additionalSeatCosts().toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Fuel Surcharge ({locations?.gratuity}%)
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${gratuityCost().toFixed(2)}
          </div>
        </div>

        <div className="d-flex justify-content-between">
          <div>Total Cost</div>
          <div>${Math.ceil(calculateCost() + gratuityCost()).toFixed(2)}</div>
        </div>
      </div>
    )
  );
}

export default ReviewBookingHourlyTripPriceDetailsContainer;
