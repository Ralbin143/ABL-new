import React from "react";
import { useSelector } from "react-redux";

function MainTripSummaryContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const calculateAdditionalStopCost = () => {
    let sum = 0;
    tripData[0]?.stops?.forEach((element) => {
      const value = element?.amount;
      sum += value;
    });

    return sum;
  };
  const calculateAdditionalSeatCost = () => {
    let sum = 0;
    tripData[0]?.seatCount?.forEach((element) => {
      const value = element?.count * element?.seatCost;
      sum += value;
    });

    return sum;
  };

  return (
    <div>
      <hr />
      <strong>Main Trip</strong>

      <table className="table table-border">
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Base Rate</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            ${Math.ceil(parseFloat(tripData[0]?.baseRate)).toFixed(2)}
          </td>
        </tr>
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Prime Time Rate</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            $
            {tripData[0]?.nightCharge === "Yes"
              ? Math.ceil(tripData[0]?.primeTimeCost).toFixed(2)
              : 0.0}
          </td>
        </tr>
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Meet and Greet</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            $
            {tripData[0]?.meetAndGreet === "Yes"
              ? Math.ceil(tripData[0]?.meetAndGreetCost).toFixed(2)
              : "0.00"}
          </td>
        </tr>
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Additional Stops</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            ${Math.ceil(calculateAdditionalStopCost()).toFixed(2)}
          </td>
        </tr>
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Additional Seats</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            ${Math.ceil(calculateAdditionalSeatCost()).toFixed(2)}
          </td>
        </tr>
      </table>
    </div>
  );
}

export default MainTripSummaryContainer;
