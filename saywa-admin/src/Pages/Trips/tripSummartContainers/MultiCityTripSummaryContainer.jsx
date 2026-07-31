import React from "react";
import { useSelector } from "react-redux";

function MultiCityTripSummaryContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);
  return (
    tripData[0]?.rideType === "multi-city-trip" && (
      <div>
        {tripData[0]?.multicityData.map((res, i) => (
          <div>
            <strong>Multi City Trip {i + 2}</strong> <hr />
            <table className="table table-border">
              <tr className="d-flex gap-2">
                <td style={{ width: "100%", textAlign: "end" }}>Base Rate</td>
                <td style={{ width: "250px", textAlign: "end" }}>
                  $ {Math.ceil(parseFloat(res?.baseRate)).toFixed(2)}
                </td>
              </tr>
              <tr className="d-flex gap-2">
                <td style={{ width: "100%", textAlign: "end" }}>
                  Prime Time Rate
                </td>
                <td style={{ width: "250px", textAlign: "end" }}>
                  ${" "}
                  {res?.isPrimeTime === "Yes"
                    ? Math.ceil(parseFloat(tripData[0]?.primeTimeCost)).toFixed(
                        2
                      )
                    : "0.00"}
                </td>
              </tr>
              <tr className="d-flex gap-2">
                <td style={{ width: "100%", textAlign: "end" }}>
                  Meet & Greet
                </td>
                <td style={{ width: "250px", textAlign: "end" }}>$ ---.--</td>
              </tr>
              <tr className="d-flex gap-2">
                <td style={{ width: "100%", textAlign: "end" }}>
                  Additional Stops
                </td>
                <td style={{ width: "250px", textAlign: "end" }}>$ ---.--</td>
              </tr>
              <tr className="d-flex gap-2">
                <td style={{ width: "100%", textAlign: "end" }}>
                  Additional Seats
                </td>
                <td style={{ width: "250px", textAlign: "end" }}>$ ---.--</td>
              </tr>
            </table>
          </div>
        ))}
      </div>
    )
  );
}

export default MultiCityTripSummaryContainer;
