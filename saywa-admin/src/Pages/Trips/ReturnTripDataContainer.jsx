import { Popover } from "antd";
import { useSelector } from "react-redux";

function ReturnTripDataContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  return (
    <div
      className="d-flex flex-column align-items-end"
      style={{
        paddingTop: "30px",
        padding: "10px",
        borderRadius: "5px",
        background: "#dcdcdcff",
      }}
    >
      <div className="d-flex gap-1 justify-content-between align-items-center mb-2 w-100">
        <div className="w-100">
          <div style={{ fontSize: "13px", color: "grey" }}>Pickup Location</div>
          <div style={{ fontWeight: "500" }}>
            {tripData[0]?.returnData[0]?.source}
          </div>
        </div>
        <hr style={{ width: "100%" }} />
        <Popover
          content={
            tripData[0]?.returnData[0]?.returnStops?.length > 0 ? (
              <ul>
                {tripData[0]?.returnData[0]?.returnStops?.map((res, index) => (
                  <li key={index}>{res?.content}</li>
                ))}
              </ul>
            ) : (
              <div>No Stops</div>
            )
          }
          title="Stops"
        >
          {tripData[0]?.returnData[0]?.returnStops?.length > 0 && (
            <div className="text-center" style={{ cursor: "pointer" }}>
              {tripData[0]?.returnData[0]?.returnStops?.length} Stops
            </div>
          )}
        </Popover>
        <hr style={{ width: "100%" }} />
        <div className="w-100">
          <div style={{ fontSize: "13px", color: "grey" }}>
            <div>Dropoff Location</div>
          </div>
          <div style={{ fontWeight: "500" }}>
            {tripData[0]?.returnData[0]?.destination}
          </div>
        </div>
      </div>
      <div>
        <div style={{ fontSize: "13px", color: "grey" }}>
          Return Date & Time : {tripData[0]?.returnData[0]?.returnDate}
          {", "}
          {tripData[0]?.returnData[0]?.returnTime}
        </div>
      </div>
    </div>
  );
}

export default ReturnTripDataContainer;
