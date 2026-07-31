import TripItemListCard from "./TripItemListCard";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";

function TripsInfoListSectionContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  return (
    <div className="main-containers">
      {" "}
      <div style={{ fontWeight: "600", fontSize: "18px" }}>Trip Details</div>
      <hr />
      {isLoading ? (
        <div className="d-flex flex-column gap-2">
          {[{}, {}].map((res, i) => (
            <Skeleton height={100} width={"100%"} />
          ))}
        </div>
      ) : (
        tripData[0]?.tripdata?.map((res, i) => (
          <div key={i}>
            <TripItemListCard data={res} />
          </div>
        ))
      )}
    </div>
  );
}

export default TripsInfoListSectionContainer;
