import React from "react";
import { useSelector } from "react-redux";

function ReturnTripSummaryContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const calculateAdditionalStopCost = () => {
    let sum = 0;
    tripData[0]?.returnData[0]?.returnStops?.forEach((element) => {
      const value = element?.amount;
      sum += value;
    });

    return sum;
  };
  const calculateAdditionalSeatCost = () => {
    let sum = 0;
    tripData[0]?.returnData[0]?.returnseats?.forEach((element) => {
      const value = element?.count * element?.seatCost;
      sum += value;
    });

    return sum;
  };

  return (
    tripData[0]?.rideType === "round-trip" && (
      <div>
        <hr />
        <strong>Return Trip</strong>
        <table className="table table-border">
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>Base Rate</td>
            <td style={{ width: "250px", textAlign: "end" }}>
              $
              {tripData[0]?.rideType === "round-trip"
                ? Math.ceil(
                    parseFloat(tripData[0]?.returnData[0]?.returnCharge)
                  ).toFixed(2)
                : 0}
            </td>
          </tr>
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>Prime Time Rate</td>
            <td style={{ width: "250px", textAlign: "end" }}>
              $
              {tripData[0]?.returnData[0]?.returnNightCharge === "Yes"
                ? Math.ceil(tripData[0]?.primeTimeCost).toFixed(2)
                : 0.0}
            </td>
          </tr>
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>Meet and Greet</td>
            <td style={{ width: "250px", textAlign: "end" }}>
              $
              {tripData[0]?.returnData[0]?.returnmeetAndGreet === "Yes"
                ? Math.ceil(tripData[0]?.meetAndGreetCost).toFixed(2)
                : "0.00"}
            </td>
          </tr>
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>
              Additional Stops
            </td>
            <td style={{ width: "250px", textAlign: "end" }}>
              ${Math.ceil(calculateAdditionalStopCost()).toFixed(2)}
            </td>
          </tr>
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>
              Additional Seats
            </td>
            <td style={{ width: "250px", textAlign: "end" }}>
              ${Math.ceil(calculateAdditionalSeatCost()).toFixed(2)}
            </td>
          </tr>
        </table>
      </div>
    )
  );
}

export default ReturnTripSummaryContainer;
