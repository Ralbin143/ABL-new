import { useJsApiLoader } from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const libraries = ["places"];

function TripSummaryReturnBaseRateContainer(data) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const { locations } = useSelector((state) => state?.places);
  const { wayPoints } = useSelector((state) => state?.waypoints);
  const { singleVehicle } = useSelector((state) => state?.vehicle);
  const [totalKms, setTotalKms] = useState(0);

  const calculateMeetAndGreet = () => {
    return data?.meetAndGreet === "Yes" ? data?.meetAndGreetCost : 0;
  };

  const additionalStopCost = () => {
    const wayPointsAmount = wayPoints?.length * 40;
    return Math.ceil(wayPointsAmount);
  };

  const additionalSeatCost = () => {
    const carSeatList = data?.carSeats;
    return carSeatList.reduce(
      (sum, item) => sum + item.count * item.seatCost,
      0
    );
  };
  const total = () => {
    const baseRate = parseFloat(data?.baseRate);
    const stopCost = additionalStopCost();
    const seatCost = additionalSeatCost();
    const primeTime = parseFloat(data?.primeTime);
    const meetAndGreet = calculateMeetAndGreet();

    const sum = baseRate + stopCost + seatCost + primeTime + meetAndGreet;
    return sum;
  };
  const gratuity = () => {
    const amount = data?.gratuity;
    return Math.ceil(amount);
  };
  const grandTotal = () => {
    return Math.ceil(total() + gratuity());
  };
  return (
    <div>
      <hr />
      <div style={{ fontWeight: "600" }}>Trip 2 Details</div>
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
          $ {additionalSeatCost().toFixed(2)}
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
          $ {calculateMeetAndGreet().toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end">Service Charge</div>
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

export default TripSummaryReturnBaseRateContainer;
