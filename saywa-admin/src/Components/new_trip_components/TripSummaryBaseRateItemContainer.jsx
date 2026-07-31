import { useSelector } from "react-redux";
import { useJsApiLoader } from "@react-google-maps/api";

const libraries = ["places"];

function TripSummaryBaseRateItemContainer(data) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const { taxData } = useSelector((state) => state?.tax);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { singleVehicle } = useSelector((state) => state?.vehicle);
  const locations = useSelector((state) => state?.places?.locations) || {};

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

  const total = () => {
    const baseRate = parseFloat(data?.baseRate);
    const stopCost = additionalStopCost();
    const seatCost = parseFloat(data?.carSeats);
    const primeTime = parseFloat(data?.primeTime);
    const meetAndGreet =
      data?.meetAndGreet === "Yes" ? parseFloat(data?.meetAndGreetCost) : 0;

    const sum = baseRate + stopCost + seatCost + primeTime + meetAndGreet;
    return sum;
  };

  const gratuity = () => {
    const gratuityPercentage = parseFloat(data?.gratuity) / 100;
    const amount = total();
    return Math.ceil(amount * gratuityPercentage);
  };

  const grandTotal = () => {
    return Math.ceil(total() + gratuity());
  };

  return (
    <div>
      <div className="d-flex">
        <div className="w-100 text-end">Base rate</div>
        <div style={{ width: "200px" }} className="text-end">
          ${parseFloat(data?.baseRate).toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Additional stop rate</div>
        <div style={{ width: "200px" }} className="text-end">
          $ {additionalStopCost().toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Additional seat rate</div>
        <div style={{ width: "200px" }} className="text-end">
          $ {parseFloat(data?.carSeats).toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Prime time</div>
        <div style={{ width: "200px" }} className="text-end">
          $ {parseFloat(data?.primeTime).toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Meet & Greet</div>
        <div style={{ width: "200px" }} className="text-end">
          $
          {data?.meetAndGreet === "Yes"
            ? parseFloat(data?.meetAndGreetCost).toFixed(2)
            : "0.00"}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Fuel Surcharge(%)</div>
        <div className="text-end" style={{ width: "200px" }}>
          $ {gratuity().toFixed(2)}
        </div>
      </div>
      <div style={{ fontWeight: "bold" }} className="d-flex">
        <div className="w-100 text-end">Total rate</div>
        <div style={{ width: "200px" }} className="text-end">
          $ {grandTotal().toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default TripSummaryBaseRateItemContainer;
