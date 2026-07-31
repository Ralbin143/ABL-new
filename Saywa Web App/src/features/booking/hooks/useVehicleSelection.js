import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getVehicles } from '@/store/vehicles/VehicleSlice';
import {
  useJsApiLoader,
} from "@react-google-maps/api";
import { location } from '@/store/Places';
import { selectedVehicle } from '@/store/SelectedVehicleSlice';
import Cookies from "js-cookie";
import { activeStepx } from '@/store/StepperSlice';
import { wayPoints } from '@/store/WaypointSlice';
import {
  setReturnCharge,
  setReturnDistance,
} from '@/store/returnTripData/ReturnTripSlice';
import { CheckNightCalculation } from '../components/CheckNightCalculation';
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';

const libraries = ["places"];

export function useVehicleSelection() {
  const { appSettings } = useSelector((state) => state?.appSettings);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const [firstTripDistance, setFirstTripDistance] = useState(0);
  const [firstTripDuration, setFirstTripDuration] = useState(0);
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [totalKms, setTotalKms] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  const [openModal, setOpenModal] = React.useState(false);
  const [polylinePaths, setPolylinePaths] = useState([]);
  const [multiCityList, setMultiCityList] = useState([]);
  const [loadinMap, setLoadinMap] = useState(false);

  const { locations } = useSelector((state) => state?.locations);
  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);
  const { isLoading, data } = useSelector((state) => state?.vehicles?.vehicles);
  const { authRefreshs } = useSelector((state) => state?.authRefresh);

  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const data = JSON.parse(sessionStorage.getItem("locationData"));
    if (data) {
      dispatch(location(data));
    }
    var returnDistances = sessionStorage.getItem("returnDistance");
    if (returnDistances) {
      dispatch(setReturnDistance(returnDistances));
    }

    if (wayPointsList?.length === 0) {
      const data = JSON.parse(sessionStorage.getItem("waypoints"));
      dispatch(wayPoints(data));
    }
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (authRefreshs) {
      handleCloseModal();
    }
  }, [authRefreshs]);

  useEffect(() => {
    dispatch(getVehicles());
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const fetchData = () => {
      if (locations.rideType !== "hourly-trip" && isLoaded) {
        loadMapData();
      }
    };

    fetchData();
    // eslint-disable-next-line
  }, [isLoaded, firstTripDistance]);

  const loadMapData = async () => {
    setLoadinMap(true);

    const waypointData = wayPointsList?.map((element) => ({
      location: element.content,
      stopover: true,
    }));

    const directionsService = new window.google.maps.DirectionsService();

    directionsService.route(
      {
        origin: locations?.source,
        destination: locations?.destination,
        waypoints: waypointData,
        optimizeWaypoints: true,
        provideRouteAlternatives: true,
        avoidFerries: true,
        unitSystem: window.google.maps.UnitSystem.IMPERIAL,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (results, status) => {
        let totalKms = 0;
        let totalTime = 0;

        results?.routes[0].legs.forEach((leg, i) => {
          totalKms += parseFloat(leg.distance.value);
          totalTime += parseFloat(leg.duration.value);
        });

        if (locations.rideType !== "multi-city-trip") {
          let roundTotalDistance = (totalKms / 1000) * 0.621371;

          setTotalKms(Math.ceil(parseFloat(roundTotalDistance.toFixed(2))));
        } else {
          let finalDistance = parseFloat(
            ((totalKms / 1000) * 0.621371).toFixed(2),
          );

          setFirstTripDistance(finalDistance);
          setFirstTripDuration(totalTime);
          setTotalKms(Math.ceil(parseFloat(locations?.travelLength)));
        }

        setTotalTime(totalTime);

        if (locations?.rideType === "multi-city-trip") {
          generateMulticityData();
        }

        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirectionsResponse(results);

          const paths = results.routes.map((route) =>
            route.overview_path.map((point) => ({
              lat: point.lat(),
              lng: point.lng(),
            })),
          );

          setPolylinePaths(paths);
          setLoadinMap(false);
        } else {
          setLoadinMap(false);
          console.error("Directions request failed:", status);
        }
      },
    );
  };

  const generateMulticityData = async () => {
    let list = [];
    for (const item of locations?.multicityData || []) {
      const result = await getDistanceAndTime(item.from, item.to);
      list.push({
        from: item.from,
        to: item.to,
        distance: result.distance,
        time: result.hour,
        formattedTime: convertTime(result.hour),
        additionalSeats: item?.additionalSeats || [],
        pickupDate: item.pickupDate,
        pickupTime: item.pickupTime,
        isPrimeTime: CheckNightCalculation(item?.pickupTime)?.isNightTime
          ? "Yes"
          : "No",
        gratuity: "8",
      });
    }

    setMultiCityList(list);
  };

  const convertTime = () => {
    const formatted = `${
      Math.floor(totalTime / 3600) +
      " hr " +
      ((totalTime % 3600) / 60).toFixed(0) +
      " mins"
    }`;

    return formatted;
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

  const calculateMultiCityAmount = (data) => {
    const baseDistance = parseFloat(data?.baseDistance);
    const baseRate = parseFloat(data?.basePrice);
    const priceForAdditionalDistance = parseFloat(data?.pricePerUnitDistance);
    let sumOfAmount = 0;
    const mainPrimeTime = CheckNightCalculation(locations?.pickupTime)
      ?.isNightTime
      ? 20
      : 0;

    if (totalKms > baseDistance) {
      let distance = Math.ceil(totalKms - baseDistance);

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

  const calculateHourlyRate = (res) => {
    const totalHours = parseFloat(locations?.hour);
    const ratePerHour = parseFloat(res?.pricePerUnitHour);

    if (locations.rideType === "hourly-trip") {
      return totalHours * ratePerHour;
    }
    return 0;
  };

  const calculateOnewayTripRate = (data) => {
    const baseDistance = parseFloat(data?.baseDistance);
    const baseRate = parseFloat(data?.basePrice);
    const stopAmount = wayPointsList
      ? wayPointsList.length * data?.stopPrice
      : 0;
    const priceForAdditionalDistance = parseFloat(data?.pricePerUnitDistance);
    let sumOfAmount = 0;
    const mainPrimeTime = CheckNightCalculation(locations?.pickupTime)
      ?.isNightTime
      ? 20
      : 0;

    if (totalKms > baseDistance) {
      let distance = totalKms - baseDistance;

      const distanceAmount = distance * priceForAdditionalDistance;
      sumOfAmount += distanceAmount + baseRate + mainPrimeTime;
    } else {
      sumOfAmount += baseRate + mainPrimeTime;
    }
    return sumOfAmount + stopAmount;
  };

  const calculateReturnTripRate = (data) => {
    const baseDistance = parseFloat(data?.baseDistance);
    const baseRate = parseFloat(data?.basePrice);

    const priceForAdditionalDistance = parseFloat(data?.pricePerUnitDistance);
    let sumOfAmount = 0;
    const mainPrimeTime = CheckNightCalculation(locations?.returnTime)
      ?.isNightTime
      ? 20
      : 0;

    if (totalKms > baseDistance) {
      let distance = totalKms - baseDistance;

      const distanceAmount = distance * priceForAdditionalDistance;
      sumOfAmount += distanceAmount + baseRate + mainPrimeTime;
    } else {
      sumOfAmount += baseRate + mainPrimeTime;
    }

    return sumOfAmount;
  };

  const calculateRoundTripRate = (res) => {
    const oneWayTripRate =
      calculateOnewayTripRate(res) + calculateReturnTripRate(res);

    return oneWayTripRate;
  };

  const getDistance = async (from, to) => {
    const directionsService = new window.google.maps.DirectionsService();

    const request = {
      origin: from,
      destination: to,
      optimizeWaypoints: true,
      provideRouteAlternatives: true,
      avoidFerries: true,
      unitSystem: window.google.maps.UnitSystem.IMPERIAL,
      travelMode: window.google.maps.TravelMode.DRIVING,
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

  const handleOpenModal = () => {
    dispatch(setAuthModalContainerType("login"));
    dispatch(setAuthFormTitle("Sign In"));
    setOpenModal(true);
  };
  const handleCloseModal = () => setOpenModal(false);

  const bookTripAction = (e, vehicleData) => {
    if (
      Cookies.get("udtl") === "" ||
      Cookies.get("udtl") === undefined ||
      Cookies.get("udtl") === null
    ) {
      handleOpenModal();
      return;
    }

    const updatedWaypointsCost = wayPointsList.map((item) => ({
      ...item,
      amount: parseFloat(vehicleData?.stopPrice),
    }));

    dispatch(wayPoints(updatedWaypointsCost));

    const vehiclePrice = parseFloat(vehicleData?.basePrice);
    const baseDistance = parseFloat(vehicleData?.baseDistance);
    const additionalMileCost = parseFloat(vehicleData?.pricePerUnitDistance);

    const updatedList = multiCityList.map((item) => ({
      ...item,
      baseRate:
        parseFloat(item?.distance) > baseDistance
          ? (parseFloat(item.distance) - baseDistance) * additionalMileCost +
            vehiclePrice
          : vehiclePrice,
    }));

    const data = {
      ...locations,
      travelLength: parseFloat(totalKms),
      seats: [],
      gratuity: "8",
      isPrimeTime: CheckNightCalculation(locations?.pickupTime)?.isNightTime
        ? "Yes"
        : "No",
      noOfBags: "0",
      multicityData: updatedList,
    };

    if (locations?.rideType === "round-trip") {
      let returnSumAmount = 0;
      let vehicleBaseKMS = parseFloat(vehicleData?.baseDistance);
      let vehicleRateAfterBaseKms = parseFloat(
        vehicleData?.pricePerUnitDistance,
      );

      if (totalKms > vehicleBaseKMS) {
        let additionalDistance = Math.ceil(totalKms - vehicleBaseKMS);

        let sum = additionalDistance * vehicleRateAfterBaseKms;
        returnSumAmount = sum + parseFloat(vehicleData?.basePrice);
      } else {
        returnSumAmount = parseFloat(vehicleData?.basePrice);
      }

      console.log("returnSumAmount", returnSumAmount);

      dispatch(setReturnCharge(returnSumAmount));
    }

    dispatch(location(data));
    dispatch(selectedVehicle(e));
    dispatch(activeStepx(1));
  };

  return {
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
    dispatch,
    handleOpenModal,
    handleCloseModal,
    bookTripAction,
    calculateMultiCityAmount,
    calculateHourlyRate,
    calculateOnewayTripRate,
    calculateRoundTripRate,
  };
}

export default useVehicleSelection;
