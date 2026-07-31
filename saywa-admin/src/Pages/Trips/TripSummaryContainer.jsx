import { Spin } from "antd";
import { useSelector } from "react-redux";

function TripSummaryContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const calculateSubtotal = () => {
    let sum = tripData[0]?.subTotal;

    return Math.ceil(sum);
  };

  return isLoading ? (
    <div className="main-containers p-5">
      <Spin />
    </div>
  ) : (
    <div className="main-containers">
      <table className="table table-border">
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Sub Total</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            $
            {tripData[0]?.rideType === "return-trip"
              ? "0.00"
              : calculateSubtotal().toFixed(2)}
          </td>
        </tr>

        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Tax</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            $
            {tripData[0]?.rideType === "return-trip"
              ? "0.00"
              : parseFloat(tripData[0]?.tax).toFixed(2)}
          </td>
        </tr>

        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Discount</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            $
            {tripData[0]?.rideType === "return-trip"
              ? "0.00"
              : parseFloat(tripData[0]?.discount).toFixed(2)}
          </td>
        </tr>
        <hr />
        <div className="d-flex">
          <td style={{ width: "100%", textAlign: "end" }}>
            <strong>Grand Total</strong>
          </td>
          <td style={{ width: "250px", textAlign: "end", fontWeight: "bold" }}>
            $
            {tripData[0]?.rideType === "return-trip"
              ? "0.00"
              : parseFloat(tripData[0]?.grandTotal).toFixed(2)}
          </td>
        </div>
      </table>
    </div>
  );
}

export default TripSummaryContainer;
