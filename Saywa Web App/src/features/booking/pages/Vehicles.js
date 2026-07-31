import React from "react";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import {
  DirectionsRenderer,
  GoogleMap,
  Polyline,
} from "@react-google-maps/api";
import { IMAGE_BASE_URL } from '@/shared/config/apiConst';
import { CircularProgress, Skeleton } from "@mui/material";
import "./Vehicles.css";
import { GiPathDistance } from "react-icons/gi";
import {
  FaMoneyCheckDollar,
  FaRegHourglass,
  FaPeopleGroup,
} from "react-icons/fa6";
import Login from '@/features/auth/components/Login';
import { LuBaggageClaim } from "react-icons/lu";
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';
import { CheckNightCalculation } from '../components/CheckNightCalculation';
import MultiCityMapPreviewReservationScreen from '../components/MultiCityMapPreviewReservationScreen';
import MultiCityVehicleListDistanceContainer from '../components/MultiCityVehicleListDistanceContainer';
import VehicleSkeleton from '../components/vehicles/VehicleSkeleton';
import AppModal from '@/shared/ui/AppModal';
import useVehicleSelection from '../hooks/useVehicleSelection';

const center = { lat: 36.966428, lng: -95.844032 };

const GREYSCALE_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#303030" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#181818" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road",
    elementType: "geometry.fill",
    stylers: [{ color: "#2c2c2c" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#373737" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8a8a8a" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#2f3948" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#000000" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#3d3d3d" }],
  },
];

function Vehicles() {
  const mapOptions = {
    language: "en",
    region: "us",
  };

  const {
    appSettings,
    isLoaded,
    firstTripDistance,
    firstTripDuration,
    directionsResponse,
    totalKms,
    totalTime,
    openModal,
    polylinePaths,
    multiCityList,
    loadinMap,
    locations,
    wayPointsList,
    isLoading,
    data,
    handleCloseModal,
    bookTripAction,
    calculateMultiCityAmount,
    calculateHourlyRate,
    calculateOnewayTripRate,
    calculateRoundTripRate,
  } = useVehicleSelection();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mb-2">
      {locations?.rideType === "round-trip" ? (
        <div className="d-flex flex-column gap-2">
          <div
            className="trip-container "
            style={{
              color: "white",
              background: `#3f3f3f`,
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <div
              className="mt-2"
              style={{ fontSize: "20px", fontWeight: "bold" }}
            >
              {locations?.source}
              {locations.rideType !== "hourly-trip" ? (
                <>
                  <TrendingFlatIcon /> {locations?.destination}
                </>
              ) : (
                ""
              )}
            </div>
            <div className="d-flex gap-2  align-items-center w-100">
              <div>{locations?.pickupDate}</div>
              {locations.rideType !== "hourly-trip" ? (
                <>
                  <small>
                    {Math.floor(totalTime / 3600) +
                      " hr " +
                      ((totalTime % 3600) / 60).toFixed(0) +
                      " mins"}
                  </small>
                  <small>{Math.ceil(totalKms).toFixed(2)} Mile(s) </small>
                </>
              ) : (
                <small>{locations.hour} Hour(s) </small>
              )}
            </div>
            {
              <div className="d-flex gap-1 align-item-center">
                <small>{locations?.pickupTime} </small>
                {CheckNightCalculation(locations?.pickupTime)?.isNightTime && (
                  <small> | Prime Time</small>
                )}
              </div>
            }
          </div>
          <div
            className="trip-container "
            style={{
              color: "white",
              background: `#3f3f3f`,
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <div
              className="mt-2"
              style={{ fontSize: "20px", fontWeight: "bold" }}
            >
              {locations?.destination}
              {locations.rideType !== "hourly-trip" ? (
                <>
                  <TrendingFlatIcon /> {locations?.source}
                </>
              ) : (
                ""
              )}
            </div>
            <div className="d-flex gap-2  align-items-center w-100">
              <div>{locations?.returnDate}</div>

              <>
                <small>
                  {Math.floor(totalTime / 3600) +
                    " hr " +
                    ((totalTime % 3600) / 60).toFixed(0) +
                    " mins"}
                </small>
                <small>{totalKms.toFixed(2)} Mile(s) </small>
              </>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <small>{locations?.returnTime}</small>
              {CheckNightCalculation(locations?.returnTime)?.isNightTime && (
                <div>
                  {" "}
                  | <small>Prime Time</small>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="trip-container "
          style={{
            color: "white",
            background: `#3f3f3f`,
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          <div
            className="mt-2"
            style={{ fontSize: "20px", fontWeight: "bold" }}
          >
            {locations?.source}
            {locations.rideType !== "hourly-trip" ? (
              <>
                <TrendingFlatIcon /> {locations?.destination}
              </>
            ) : (
              ""
            )}
          </div>
          <div className="d-flex gap-2  align-items-center w-100">
            <small>{locations?.pickupDate} |</small>
            {locations.rideType !== "hourly-trip" ? (
              locations.rideType === "multi-city-trip" ? (
                <>
                  <small>
                    {Math.floor(firstTripDuration / 3600) +
                      " hr " +
                      ((firstTripDuration % 3600) / 60).toFixed(0) +
                      " mins"}
                  </small>
                  |{" "}
                  <small>
                    {Math.ceil(firstTripDistance).toFixed(2)} Mile(s){" "}
                  </small>
                </>
              ) : (
                <>
                  <small>
                    {Math.floor(totalTime / 3600) +
                      " hr " +
                      ((totalTime % 3600) / 60).toFixed(0) +
                      " mins"}
                  </small>
                  <small>{Math.ceil(totalKms).toFixed(2)} Mile(s) </small>
                </>
              )
            ) : (
              <small>{locations.hour} Hour(s) </small>
            )}
          </div>

          <div className="d-flex gap-2 align-items-center w-100">
            <small> {locations?.pickupTime}</small>
            {CheckNightCalculation(locations?.pickupTime)?.isNightTime && (
              <div>
                {" "}
                | <small>Prime Time</small>
              </div>
            )}
          </div>
        </div>
      )}
      {locations?.rideType === "multi-city-trip" &&
      locations?.multicityData?.length > 0
        ? multiCityList?.map((res, i) => (
            <MultiCityVehicleListDistanceContainer res={res} />
          ))
        : ""}
      <div className="p-2" />
      {locations.rideType !== "hourly-trip" ? (
        <div>
          <div className="vehStopContainer">
            <div
              style={{
                width: "100%",
              }}
            >
              {locations.rideType === "multi-city-trip" ? (
                <MultiCityMapPreviewReservationScreen />
              ) : loadinMap ? (
                <div
                  style={{
                    width: "100%",
                    background: "rgb(63, 63, 63)",
                    padding: "10px",
                    height: "300px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div className="d-flex flex-column align-items-center">
                    <CircularProgress style={{ color: "white" }} />
                    <div>Initializing map view…</div>
                  </div>
                </div>
              ) : (
                <GoogleMap
                  center={center}
                  zoom={8}
                  mapContainerStyle={{ width: "100%", height: "350px" }}
                  options={{
                    zoomControl: true,
                    streetViewControl: true,
                    mapTypeControl: false,
                    fullscreenControl: false,
                    options: mapOptions,
                    disableDefaultUI: true,
                    styles: GREYSCALE_STYLE,
                    gestureHandling: "greedy",
                  }}
                >
                  <Polyline
                    path={polylinePaths[0]}
                    options={{
                      strokeWeight: 5,
                      strokeOpacity: 1,
                      strokeColor: "#d1d1d1",
                    }}
                    draggable={false}
                  />

                  <DirectionsRenderer
                    directions={directionsResponse}
                    options={{
                      polylineOptions: {
                        strokeColor: "transparent",
                        strokeWeight: 0,
                        draggable: false,
                      },

                      routeIndex: 0,
                      draggable: false,
                    }}
                    draggable={false}
                  />
                </GoogleMap>
              )}
            </div>
          </div>
          {wayPointsList?.length !== 0 && <h5 className="mt-4">Waypoints</h5>}
          {wayPointsList?.length !== 0 ? (
            <div class="order-order-boxx">
              <ol type="A">
                <li
                  style={{
                    maxWidth: "300px",
                    padding: "15px",
                    width: "100%",
                  }}
                >
                  {locations?.source}
                </li>
                {wayPointsList?.map((res, i) => (
                  <li
                    style={{
                      maxWidth: "300px",
                      padding: "15px",
                      width: "100%",
                    }}
                    key={i}
                  >
                    {res.content}
                  </li>
                ))}
                <li
                  style={{
                    maxWidth: "300px",
                    padding: "15px",
                    width: "100%",
                  }}
                >
                  {locations?.destination}
                </li>
              </ol>
            </div>
          ) : (
            ""
          )}
        </div>
      ) : null}
      <h5 className="mt-4">Choose Ride</h5>
      <div
        className="mt-2"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "15px",
        }}
      >
        {isLoading ? (
          <VehicleSkeleton />
        ) : (
          data?.map((res, i) => (
            <div
              key={i}
              className="veh-dtls-container order-order-boxx"
              style={{
                padding: "15px",
                border: res?.banner ? "2px solid orange" : "none",
              }}
            >
              <div className="w-100 d-flex justify-content-end">
                <div>
                  {res?.banner && (
                    <div
                      className="text-start"
                      style={{
                        background: "orange",
                        padding: "5px 10px",
                        borderRadius: "10px",
                        color: "black",
                        fontWeight: "500",
                        width: "100%",
                      }}
                    >
                      {res?.banner}
                    </div>
                  )}
                </div>
              </div>
              <div className="monbhiddss w-100">
                <div className="vhllistviewimagecontainer">
                  <img
                    src={IMAGE_BASE_URL + res.images[0]}
                    alt=""
                    className="select-vehicle-image"
                  />
                </div>
                <div className="monbhiddss p-1  d-flex justify-content-center align-items-center gap-2 mt-2">
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      textAlign: "start",
                      width: "100%",
                    }}
                  >
                    {res.vehicleName}
                  </div>
                  <div
                    className="text-secondary"
                    style={{
                      fontSize: "15px",
                      fontWeight: "300",
                      textAlign: "start",
                      width: "100%",
                    }}
                  >
                    {res.feature}
                  </div>
                  {locations?.rideType === "hourly-trip" ? (
                    <div
                      className="text-secondary"
                      style={{ textAlign: "start", width: "100%" }}
                    >
                      <FaRegHourglass /> &nbsp; Hourly Rate: $
                      {res.pricePerUnitHour}
                    </div>
                  ) : (
                    <div className="d-flex flex-column align-items-start w-100 gap-2">
                      {" "}
                      <div
                        className="text-secondary"
                        style={{ textAlign: "start", width: "100%" }}
                      >
                        <FaMoneyCheckDollar /> &nbsp;&nbsp;Base rate: $
                        {res.basePrice}
                      </div>
                      <div
                        className="text-secondary"
                        style={{ textAlign: "start", width: "100%" }}
                      >
                        <GiPathDistance /> &nbsp; Base Distance:{" "}
                        {res.baseDistance} Miles
                      </div>
                    </div>
                  )}
                  {locations?.rideType === "hourly-trip" ? (
                    ""
                  ) : (
                    <div className="d-flex flex-column align-items-start w-100 gap-2">
                      <div
                        className="text-secondary"
                        style={{ textAlign: "start", width: "100%" }}
                      >
                        <FaMoneyCheckDollar /> &nbsp; Rate after base distance:
                        ${res.pricePerUnitDistance}
                      </div>{" "}
                    </div>
                  )}
                  <div className="d-flex gap-2 w-100">
                    <div className="d-flex align-items-center gap-1">
                      <FaPeopleGroup size={20} />
                      <div>{res.maxPersons}</div>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <LuBaggageClaim />
                      <div> {res?.maxBags}</div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-around align-items-center gap-3"></div>
                </div>
              </div>
              <hr width="100%" />
              {locations.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Skeleton width={150} />
                  <Skeleton width={100} />
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "25px",
                      fontWeight: "600",
                      width: "100%",
                      color: `#${appSettings?.secondaryColor}`,
                    }}
                  >
                    $
                    {locations?.rideType === "oneway-trip"
                      ? calculateOnewayTripRate(res).toFixed(0)
                      : locations?.rideType === "round-trip"
                        ? calculateRoundTripRate(res).toFixed(0)
                        : locations?.rideType === "multi-city-trip"
                          ? calculateMultiCityAmount(res).toFixed(0)
                          : locations.rideType === "hourly-trip"
                            ? calculateHourlyRate(res).toFixed(0)
                            : 0}
                  </div>

                  <MyButtonSecondary
                    title={"Select vehicle"}
                    onClick={() => bookTripAction(res._id, res)}
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>
      <AppModal
        centered
        footer={false}
        open={openModal}
        onCancel={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Login isOpen={openModal} />
      </AppModal>
    </div>
  );
}

export default Vehicles;
