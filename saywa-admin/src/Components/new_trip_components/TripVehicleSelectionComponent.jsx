import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { Button, CircularProgress } from "@mui/material";
import { setSingleVehicle } from "../../store/Vehicles/VehicleSlice";
import { IMAGE_BASE_URL } from "../../Const/ApiConst";
import { useJsApiLoader } from "@react-google-maps/api";
import { FaBagShopping } from "react-icons/fa6";
import { BiSolidShoppingBags } from "react-icons/bi";
import { ImPriceTags } from "react-icons/im";
import { CheckNightCalculation } from "./CheckNightCalculation";
import { wayPoints } from "../../store/WaypointSlice";

function TripVehicleSelectionComponent() {
  const dispatch = useDispatch();

  const { tabIndexState } = useSelector((state) => state?.trips);

  const { isLoading, allVehicleList } = useSelector((state) => state?.vehicle);
  const { locations } = useSelector((state) => state?.places);
  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);
  const [multiCityList, setMultiCityList] = useState([]);

  const baseRateAmountCalculation = (res) => {
    let stopsCharges = 0;

    const NoOfStops = wayPointsList?.length || 0;
    const stopCharge = parseFloat(res?.stopPrice || 0);
    stopsCharges += NoOfStops * stopCharge;

    const base = parseFloat(res?.basePrice) || 0;
    const baseDistance = parseFloat(res?.baseDistance || 0);
    const perUnit = parseFloat(res?.pricePerUnitDistance || 0);
    const extraDistance = parseFloat(locations?.travelLength) - baseDistance;

    return extraDistance <= 0
      ? base
      : base + perUnit * extraDistance + stopsCharges;
  };

  const primeTimeCharge = () => {
    const primeTimeCharge = CheckNightCalculation(locations?.pickupTime)
      .isNightTime
      ? 20
      : 0;

    return primeTimeCharge;
  };

  const returnPrimeTimeCharge = () => {
    const returnPrimeTime =
      locations?.rideType === "round-trip"
        ? CheckNightCalculation(locations?.returnTime).isNightTime
          ? 20
          : 0
        : 0;
    return returnPrimeTime;
  };

  const calculateMultiCityAmount = (data) => {
    const baseDistance = parseFloat(data?.baseDistance);
    const baseRate = parseFloat(data?.basePrice);
    const priceForAdditionalDistance = parseFloat(data?.pricePerUnitDistance);
    let sumOfAmount = 0;
    const mainPrimeTime = CheckNightCalculation(locations?.pickupTime)
      ?.isNightTime
      ? 20
      : 0;

    if (parseFloat(locations?.travelLength) > baseDistance) {
      let distance = parseFloat(locations?.travelLength) - baseDistance;

      const distanceAmount = distance * priceForAdditionalDistance;
      sumOfAmount += distanceAmount + baseRate + mainPrimeTime;
    } else {
      sumOfAmount += baseRate + mainPrimeTime;
    }

    multiCityList.forEach((element) => {
      const currentDistance = parseFloat(element?.distance);
      let additionalDistance = currentDistance - baseDistance;
      let primeTime = element?.isPrimeTime === "Yes" ? 20 : 0;

      let amountForThisCity;
      const sumOfAdditionalDistance =
        additionalDistance * priceForAdditionalDistance;
      if (currentDistance > baseDistance) {
        amountForThisCity = sumOfAdditionalDistance + baseRate + primeTime;
      } else {
        amountForThisCity = baseRate + primeTime;
      }
      sumOfAmount += amountForThisCity;
    });

    return sumOfAmount;
  };

  const generateMulticityData = async () => {
    let list = [];
    for (const item of locations?.multicityData || []) {
      const result = await getDistanceAndTime(
        item.from,
        item.to,
        item.pickupDate,
        item.pickupTime
      );

      list.push({
        from: item.from,
        to: item.to,
        distance: result.distance,
        time: result.hour,
        pickupDate: item.pickupDate,
        pickupTime: item.pickupTime,
        baseRate: calculateMultiCityItemBaseRate(item),
        isPrimeTime: CheckNightCalculation(item?.pickupTime)?.isNightTime
          ? "Yes"
          : "No",
      });
    }

    setMultiCityList(list);
  };

  const getDistanceAndTime = async (from, to) => {
    const data = await getDistance(from, to);

    let totalKmsxx = 0;
    let totalTimexx = 0;

    data[0]?.legs.forEach((leg, i) => {
      totalKmsxx += parseFloat(leg.distance.value);
      totalTimexx += parseFloat(leg.duration.value);
    });

    return {
      distance: ((totalKmsxx / 1000) * 0.621371).toFixed(2),
      hour: totalTimexx,
    };
  };

  const getDistance = async (from, to) => {
    const directionsService = new window.google.maps.DirectionsService();
    const waypoints = wayPointsList.map((item) => ({
      location: item.content,
      stopover: true,
    }));

    const request = {
      origin: from,
      destination: to,
      optimizeWaypoints: true,
      waypoints: waypoints,
      provideRouteAlternatives: true,
      avoidFerries: true,
      unitSystem: window.google.maps.UnitSystem.IMPERIAL,
      travelMode: window.google.maps.TravelMode.DRIVING,
      // draggable: false,
    };

    return new Promise((resolve, reject) => {
      directionsService.route(request, (result, status) => {
        if (status === "OK") {
          resolve(result.routes);
        } else {
          reject(new Error("Directions request failed due to " + status));
        }
      });
    });
  };

  const selectThisVehicle = (e) => {
    if (locations?.rideType === "package-trip") {
      const data = {
        ...locations,
        _id: e?._id,
        amount: e?.price,
      };

      dispatch(setSingleVehicle(data));
    } else {
      const updatedWayPointsList = wayPointsList.map((item) => ({
        ...item,
        amount: parseFloat(e?.stopPrice),
      }));

      dispatch(wayPoints(updatedWayPointsList));
      dispatch(setSingleVehicle(e));
    }
    dispatch(changeTabIndexState(tabIndexState + 1));
  };

  const calculateVehiclePrice = (res) => {
    const base = parseFloat(res?.basePrice || 0);
    const baseDistance = parseFloat(res?.baseDistance || 0);
    const perUnit = parseFloat(res?.pricePerUnitDistance || 0);
    const extraDistance = parseFloat(locations?.travelLength) - baseDistance;

    return extraDistance <= 0 ? base : base + perUnit * extraDistance;
  };

  const calculateMultiCityItemBaseRate = (from, to) => {
    return 100;
  };

  return (
    <div>
      {/* <div className="mb-3" style={{ fontSize: "bold" }}>
        <div> Total Distance: {locations.travelLength} miles</div>
      </div> */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "10px",
          // display: "flex",
          // flexDirection: "row",
          // flexWrap: "wrap",
          // gap: "10px",
        }}
      >
        {isLoading ? (
          <CircularProgress />
        ) : (
          allVehicleList.map((res, i) => (
            <div
              key={i}
              className="p-2"
              style={{
                background: "#e6e6e6",
                borderRadius: "10px",
                padding: "10px",
              }}
            >
              <div>
                <img
                  src={IMAGE_BASE_URL + res?.images[0]}
                  style={{
                    objectFit: "contain",
                    borderRadius: "10px",
                  }}
                  width={"100%"}
                  height={200}
                />
              </div>
              <div className="mt-1 d-flex flex-column">
                <strong style={{ fontSize: "1.1rem" }}>
                  {res?.vehicleName}
                </strong>
                <small>{res?.description}</small>
              </div>
              <div>{res?.vehicleNo}</div>
              <div>
                <ul style={{ padding: "0", listStyle: "none" }}>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>Base Rate - ${res?.basePrice}</div>
                  </li>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>Base Distance - {res?.baseDistance} Mile(s)</div>
                  </li>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>
                      Rate after base distance - ${res?.pricePerUnitDistance}
                    </div>
                  </li>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>
                      <FaBagShopping />
                    </div>
                    <div>Max Bags - {res.maxBags}</div>
                  </li>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>
                      <BiSolidShoppingBags />
                    </div>
                    <div>Max Passengers - {res.maxPersons}</div>
                  </li>
                  {/* <li
                    className="d-flex gap-2"
                    style={{ color: "grey", fontWeight: "bold" }}
                  >
                    <div>
                      <ImPriceTags />
                    </div>
                    <div>
                      Vehicle Price - $
                      {locations?.rideType === "multi-city-trip"
                        ? calculateMultiCityAmount(res).toFixed(0)
                        : locations?.rideType === "round-trip"
                        ? (
                            parseFloat(
                              baseRateAmountCalculation(res).toFixed(0)
                            ) *
                              2 +
                            primeTimeCharge() +
                            returnPrimeTimeCharge()
                          ).toFixed(0)
                        : (
                            parseFloat(
                              baseRateAmountCalculation(res).toFixed(0)
                            ) + primeTimeCharge()
                          ).toFixed(0)}
                    </div>
                  </li> */}
                </ul>
              </div>
              <div className="text-center">
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  onClick={() => selectThisVehicle(res)}
                >
                  Select
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TripVehicleSelectionComponent;
