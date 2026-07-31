import { useSelector } from "react-redux";

function TripDetailsPaymentContainer() {
  const { orders } = useSelector((state) => state?.singleOrder);

  const calculateGratuity = () => {
    const mainGratuity = parseFloat(orders[0]?.gratuityFinalAmount);
    const returnGratuity =
      orders[0]?.rideType === "round-trip"
        ? parseFloat(orders[0]?.returnData[0]?.returngratuityFinalAmount)
        : 0;

    return mainGratuity + returnGratuity;
  };

  return (
    <div className="order-order-card order-order-boxx">
      {/* <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Base rate :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          ${orders[0]?.baseRate}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Prime time :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          =======
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Meet & Greet :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          =======
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Additional Seats :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          =======
        </div>
      </div> */}
      {/* <hr /> */}
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Subtotal :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          ${parseFloat(orders[0]?.subTotal).toFixed(2)}
        </div>
      </div>
      {/* <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Gratuity :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          ${calculateGratuity().toFixed(2)}
        </div>
      </div> */}
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Tax :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          ${parseFloat(orders[0]?.tax).toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div className="w-100 text-end" style={{ color: "grey" }}>
          Discount :{" "}
        </div>
        <div style={{ width: "250px" }} className="text-end">
          ${parseFloat(orders[0]?.discount).toFixed(2)}
        </div>
      </div>
      <div className="d-flex">
        <div
          className="w-100 text-end"
          style={{ fontSize: "18px", fontWeight: "bold" }}
        >
          Grand total :{" "}
        </div>
        <div
          style={{ width: "250px", fontSize: "18px", fontWeight: "bold" }}
          className="text-end"
        >
          ${parseFloat(orders[0]?.grandTotal).toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default TripDetailsPaymentContainer;
