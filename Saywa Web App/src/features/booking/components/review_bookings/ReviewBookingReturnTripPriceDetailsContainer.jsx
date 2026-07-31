import { useSelector } from "react-redux";
import { CheckNightCalculation } from "../CheckNightCalculation";

function ReviewBookingReturnTripPriceDetailsContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { returnData } = useSelector((state) => state?.returnData);
  const { locations } = useSelector((state) => state?.locations);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const calculateAdditionalMile = () => {
    const mainDistance =
      returnData?.returnViaSameRoute === "Yes"
        ? Math.ceil(parseFloat(locations?.travelLength))
        : Math.ceil(parseFloat(returnData?.returnDistance));
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const netDistance = mainDistance - baseDistance;
    return Math.ceil(netDistance > 0 ? netDistance : 0);
  };
  const sumOfBaseRate = () => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const additionalDistance = calculateAdditionalMile();
    const additionalDistancePrice = parseFloat(
      vehicles[0]?.pricePerUnitDistance,
    );
    const stopCost = calculateAdditionalStopCost();

    const additionalRate = additionalDistance * additionalDistancePrice;
    return Math.ceil(
      baseRate +
        additionalRate +
        stopCost +
        primeTimeCost() +
        additionalSeatCosts() +
        meetAndGreetCost(),
    );
  };

  const calculateAdditionalStopCost = () => {
    const stopCost = vehicles[0]?.stopPrice;
    const noOfStops = wayPoints.length;

    return Math.ceil(
      returnData?.returnViaSameRoute === "Yes" ? stopCost * noOfStops : 0,
    );
  };

  const primeTimeCost = () => {
    if (locations?.rideType === "round-trip") {
      const isPrimeTime = CheckNightCalculation(
        locations?.returnTime,
      ).isNightTime;
      const primeTimeCost = taxData[0]?.primeTimeCost;
      return isPrimeTime ? primeTimeCost : 0;
    }

    return 0;
  };

  const additionalSeatCosts = () => {
    let sumOfAdditionalSeats = 0;
    returnData?.seats.forEach((seat) => {
      const seatCost = parseFloat(seat?.seatCost);
      const seatCount = parseFloat(seat?.count);
      sumOfAdditionalSeats += seatCost * seatCount;
    });
    return Math.ceil(sumOfAdditionalSeats);
  };

  const meetAndGreetCost = () => {
    return returnData?.meetAndGreet === "Yes"
      ? parseFloat(taxData[0]?.meetGreetCost)
      : 0;
  };

  const gratuityCost = () => {
    const baseCost = sumOfBaseRate();
    const gratuityPercentage = parseFloat(returnData?.gratuityAmount) / 100;
    const gratuityAmount = baseCost * gratuityPercentage;
    return Math.ceil(gratuityAmount);
  };

  return (
    isTaxSuccess && (
      <div>
        <hr />
        <div style={{ fontSize: "14px", fontWeight: "bold" }}>Return Trip</div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Base Rate (upto {vehicles[0]?.baseDistance} miles)
          </div>
          <div
            className="text-end"
            style={{ fontSize: "14px", fontWeight: "300" }}
          >
            ${parseFloat(vehicles[0]?.basePrice).toFixed(2).toString()}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Additional mile(s)
          </div>
          <div
            className="text-end"
            style={{ fontSize: "14px", fontWeight: "300" }}
          >
            {calculateAdditionalMile()} Mile(s)
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Additional mile rate
          </div>
          <div
            className="text-end"
            style={{ fontSize: "14px", fontWeight: "300" }}
          >
            ${" "}
            {parseFloat(vehicles[0]?.pricePerUnitDistance)
              .toFixed(2)
              .toString()}
            /mile
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-end">
          <div>
            <div style={{ fontSize: "14px", fontWeight: "300" }}>
              Additional Stop Cost
            </div>
            {returnData?.returnViaSameRoute === "Yes" && (
              <div>
                <ol style={{ margin: 0 }}>
                  {[...wayPoints].reverse().map((res, i) => (
                    <li style={{ fontSize: "12px" }} key={i}>
                      {res?.content}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${calculateAdditionalStopCost().toFixed(2)}
          </div>
        </div>
        {CheckNightCalculation(locations?.returnTime).isNightTime && (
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
            ${meetAndGreetCost().toFixed(2)}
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
          <div style={{ fontSize: "14px", fontWeight: "300" }}>Fuel Surcharge</div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${gratuityCost().toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div>Total Cost</div>
          <div>${(sumOfBaseRate() + gratuityCost()).toFixed(2)}</div>
        </div>
      </div>
    )
  );
}

export default ReviewBookingReturnTripPriceDetailsContainer;
