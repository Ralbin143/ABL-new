import { useSelector } from "react-redux";
import { CheckNightCalculation } from "../CheckNightCalculation";

function ReviewBookingMainTripPriceDetailsContainer() {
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

    let sum = 0;
    locations?.seats?.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      const seatCostTotal = seatCost * seatCount;
      sum += seatCostTotal;
    });

    const additionalSeatCost = sum;

    const meetAndGreet =
      locations?.meetAndGreet === "Yes"
        ? parseFloat(taxData[0]?.meetGreetCost)
        : 0;
    const additionalRate =
      baseRate +
      additionalDistance * additionalDistancePrice +
      additionalSeatCost +
      meetAndGreet +
      primeTimeCost() +
      calculateAdditionalStopCost();
    const gratuityPercentage = parseFloat(locations?.gratuity) || 0;
    const gratuityAmount = additionalRate * (gratuityPercentage / 100);

    return Math.ceil(additionalRate + gratuityAmount);
  };

  const calculateAdditionalStopCost = () => {
    const stopCost = vehicles[0]?.stopPrice;
    const noOfStops = wayPoints.length;

    return Math.ceil(stopCost * noOfStops);
  };

  const primeTimeCost = () => {
    const isPrimeTime = CheckNightCalculation(
      locations?.pickupTime
    ).isNightTime;
    const primeTimeCost = taxData[0]?.primeTimeCost;

    return isPrimeTime ? primeTimeCost : 0;
  };

  const calculateGratuity = () => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const additionalDistance = calculateAdditionalMile();
    const additionalDistancePrice = parseFloat(
      vehicles[0]?.pricePerUnitDistance
    );

    let sum = 0;
    locations?.seats?.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      const seatCostTotal = seatCost * seatCount;
      sum += seatCostTotal;
    });

    const additionalSeatCost = sum;

    const meetAndGreet =
      locations?.meetAndGreet === "Yes"
        ? parseFloat(taxData[0]?.meetGreetCost)
        : 0;
    const additionalRate =
      baseRate +
      additionalDistance * additionalDistancePrice +
      additionalSeatCost +
      meetAndGreet +
      primeTimeCost() +
      calculateAdditionalStopCost();
    const gratuityPercentage = parseFloat(locations?.gratuity) || 0;
    const gratuityAmount = additionalRate * (gratuityPercentage / 100);

    return Math.ceil(gratuityAmount);
  };

  const additionalSeatCost = () => {
    let sum = 0;
    locations?.seats?.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      const seatCostTotal = seatCost * seatCount;
      sum += seatCostTotal;
    });

    return sum;
  };

  return (
    isTaxSuccess && (
      <div>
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
        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Additional Seat Cost
          </div>
          <div
            className="text-end"
            style={{ fontSize: "14px", fontWeight: "300" }}
          >
            $ {additionalSeatCost().toFixed(2)}
          </div>
        </div>
        {(locations?.rideType === "oneway-trip" ||
          locations?.rideType === "round-trip") && (
          <div className="d-flex justify-content-between align-items-end">
            <div>
              <div style={{ fontSize: "14px", fontWeight: "300" }}>
                Additional Stop Cost
              </div>
              <div>
                <ol style={{ margin: 0 }}>
                  {wayPoints.map((res, i) => (
                    <li style={{ fontSize: "12px" }}>{res?.content}</li>
                  ))}
                </ol>
              </div>
            </div>
            <div style={{ fontSize: "14px", fontWeight: "300" }}>
              ${calculateAdditionalStopCost().toFixed(2)}
            </div>
          </div>
        )}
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
            {locations?.meetAndGreet === "Yes"
              ? parseFloat(taxData[0]?.meetGreetCost).toFixed(2)
              : "0.00"}
          </div>
        </div>

        <div className="d-flex justify-content-between">
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            Fuel Surcharge ({locations?.gratuity})%
          </div>
          <div style={{ fontSize: "14px", fontWeight: "300" }}>
            ${calculateGratuity().toFixed(2)}
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div>Total Cost</div>
          <div>${sumOfBaseRate().toFixed(2)}</div>
        </div>
      </div>
    )
  );
}

export default ReviewBookingMainTripPriceDetailsContainer;
