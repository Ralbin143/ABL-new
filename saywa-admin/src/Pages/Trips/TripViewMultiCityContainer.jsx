import { Badge } from "antd";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function TripViewMultiCityContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);
  const [multiCityList, setMultiCityList] = useState([]);

  useEffect(() => {
    const isFreshTripData = tripData[0].multicityData.every(
      (item) => item.status === "Pending"
    );

    console.log(isFreshTripData);

    if (tripData && tripData.length > 0) {
      const initialData = {
        from: tripData[0]?.source,
        to: tripData[0]?.destination,
        pickupDate: tripData[0]?.scheduledDate,
        pickupTime: tripData[0]?.scheduledTime,
        status: tripData[0]?.tripStatus,
      };

      //   multicityData could be an array, so merge it if present
      let multicityData = [];
      if (Array.isArray(tripData[0]?.multicityData)) {
        multicityData = tripData[0].multicityData;
      }

      isFreshTripData
        ? setMultiCityList([initialData, ...multicityData])
        : setMultiCityList(tripData[0]?.multicityData);
    }
  }, [tripData]);

  return (
    <div>
      {isLoading && <div>Loading...</div>}

      {multiCityList.map((item, idx) => (
        <Badge.Ribbon
          text={
            item.from === tripData[0]?.source &&
            item.to === tripData[0]?.destination
              ? "Active Trip"
              : ""
          }
          color="blue"
          key={idx}
        >
          <div
            style={{
              marginBottom: "10px",
              background:
                item.from === tripData[0]?.source &&
                item.to === tripData[0]?.destination
                  ? "#e0ffe0"
                  : item.status === "Pending"
                  ? "#fffbe0"
                  : "#e5e5e5",
              border:
                item.from === tripData[0]?.source &&
                item.to === tripData[0]?.destination
                  ? "2px solid #33c26d"
                  : item.status === "Pending"
                  ? "2px solid #f0c36d"
                  : "2px solid #ccc",
              color:
                item.from === tripData[0]?.source &&
                item.to === tripData[0]?.destination
                  ? "#33c26d"
                  : "black",
              padding: "10px",
              borderRadius: "10px",
            }}
            key={idx}
          >
            <div key={idx}>
              <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                {item.from} → {item.to}
              </div>
              <div>
                {item.pickupDate} {item.pickupTime}
              </div>
            </div>
          </div>
        </Badge.Ribbon>
      ))}
    </div>
  );
}

export default TripViewMultiCityContainer;
