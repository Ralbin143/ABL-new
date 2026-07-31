import { useSelector } from "react-redux";

function ReviewBookingMultiCityTripPriceDetailsContainer() {
  const { vehicles } = useSelector((state) => state?.singleVehicle);
  const { locations } = useSelector((state) => state?.locations);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const calculateAdditionalMile = (value) => {
    const baseDistance = parseFloat(vehicles[0]?.baseDistance);
    const distance = parseFloat(value);
    const additionalDistance = Math.ceil(distance - baseDistance);
    return additionalDistance > 0 ? additionalDistance : 0;
  };

  const primeTimeCharge = (value) => {
    const primeTimeValue = isTaxSuccess ? taxData[0]?.primeTimeCost : 0;
    return value === "Yes" ? primeTimeValue : 0;
  };

  const additionalSeatCost = (res) => {
    let sum = 0;
    res?.additionalSeats.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      const seatCostTotal = seatCost * seatCount;
      sum += seatCostTotal;
    });

    return sum;
  };

  const totalCost = (res) => {
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const unitPerDistance = parseFloat(vehicles[0]?.pricePerUnitDistance);
    const additionalDistance = calculateAdditionalMile(res?.distance);

    let sum = 0;
    res?.additionalSeats.forEach((element) => {
      const seatCost = parseFloat(element?.seatCost);
      const seatCount = parseFloat(element?.count);
      const seatCostTotal = seatCost * seatCount;
      sum += seatCostTotal;
    });
    const additionalSeatCost = sum;

    const primeTime = primeTimeCharge(res?.isPrimeTime);
    const additionalRate = additionalDistance * unitPerDistance;
    const meetGreetCost =
      res?.meetAndGreet === "Yes" ? parseFloat(taxData[0]?.meetGreetCost) : 0;

    const sumOfAmount =
      additionalRate +
      primeTime +
      baseRate +
      meetGreetCost +
      additionalSeatCost;

    const gratuity = (sumOfAmount * parseFloat(res?.gratuity)) / 100;
    return sumOfAmount + gratuity;
  };

  const calculateGratuity = (res) => {
    console.log(res);
    const baseRate = parseFloat(vehicles[0]?.basePrice);
    const unitPerDistance = parseFloat(vehicles[0]?.pricePerUnitDistance);
    const additionalDistance = calculateAdditionalMile(res?.distance);
    const primeTime = primeTimeCharge(res?.isPrimeTime);
    const additionalRate = additionalDistance * unitPerDistance;
    const meetGreetCost =
      res?.meetAndGreet === "Yes" ? parseFloat(taxData[0]?.meetGreetCost) : 0;

    const sumOfAmount = additionalRate + primeTime + baseRate + meetGreetCost;

    const gratuity = (sumOfAmount * parseFloat(res?.gratuity)) / 100;

    return gratuity;
  };

  return locations?.multicityData.map((res, i) => (
    <div key={i}>
      <hr />
      <div style={{ fontSize: "14px", fontWeight: "bold" }}>Trip {i + 2}</div>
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
          {calculateAdditionalMile(res?.distance)} Mile(s)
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
          {parseFloat(vehicles[0]?.pricePerUnitDistance).toFixed(2).toString()}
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
          $ {Math.ceil(additionalSeatCost(res)).toFixed(2)}
        </div>
      </div>
      <div className="d-flex justify-content-between">
        <div style={{ fontSize: "14px", fontWeight: "300" }}>Prime Time</div>
        <div
          className="text-end"
          style={{ fontSize: "14px", fontWeight: "300" }}
        >
          $ {Math.ceil(primeTimeCharge(res?.isPrimeTime)).toFixed(2)}
        </div>
      </div>
      <div className="d-flex justify-content-between">
        <div style={{ fontSize: "14px", fontWeight: "300" }}>Meet & Greet</div>
        <div
          className="text-end"
          style={{ fontSize: "14px", fontWeight: "300" }}
        >
          ${" "}
          {res?.meetAndGreet === "Yes"
            ? parseFloat(taxData[0]?.meetGreetCost).toFixed(2)
            : "0.00"}
        </div>
      </div>
      <div className="d-flex justify-content-between">
        <div style={{ fontSize: "14px", fontWeight: "300" }}>Fuel Surcharge ({res?.gratuity})%</div>
        <div
          className="text-end"
          style={{ fontSize: "14px", fontWeight: "300" }}
        >
          $ {Math.ceil(calculateGratuity(res)).toFixed(2)}
        </div>
      </div>
      <div className="d-flex justify-content-between">
        <div>Total Cost</div>
        <div>$ {Math.ceil(totalCost(res)).toFixed(2)}</div>
      </div>
    </div>
  ));
}

export default ReviewBookingMultiCityTripPriceDetailsContainer;
