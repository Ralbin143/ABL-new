import { useEffect, useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { useDispatch, useSelector } from "react-redux";
import {
  GET_ALL_OFFERS_URL,
  TRIP_COUNT,
} from '@/shared/config/apiConst';
import Cookies from "js-cookie";
import {
  setAdditionalSeatReducer,
  setCarryBagReducer,
  setCheckedBagReducer,
  setMeetAndGreetReducer,
  setMeetGreetCostReducer,
  setNoOfPassengerReducer,
  setTripOccasionDetailsReducer,
  setTripOccasionReducer,
} from '@/store/Places';
import { apiClient, instance } from '@/shared/api/apiClient';
import { getSingleVehicles } from '@/store/vehicles/SingleVehicleSlice';
import { wayPoints } from '@/store/WaypointSlice';
import { getTaxSliceItem } from '@/store/tax/TaxSlice';

const libraries = ["places"];

export function useReviewBooking() {
  const dispatch = useDispatch();
  const { locations, tripOccasion } = useSelector((state) => state?.locations);
  const { vehicle } = useSelector((state) => state?.selectedVehicle);
  const { vehicles, isSuccess } = useSelector((state) => state?.singleVehicle);
  const { taxData } = useSelector((state) => state?.tax);
  const wayPointsList = useSelector((state) => state?.waypoints?.wayPoints);

  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [firstImage, setFirstImage] = useState(
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvza16HOKN0P2XFV96GGa4mrOUjPL7DRy6SJNaZ7Mtre4t2GhxskiNtajQLm8rTlVk2xc&usqp=CAU",
  );

  const [totalKms, setTotalKms] = useState(
    parseFloat(locations.travelLength).toFixed(1),
  );

  const [totalTime, setTotalTime] = useState(0);
  const [noOfBags, setNoOfBags] = useState("1");
  const [meetAndGreet, setMeetAndGreet] = useState("No");
  const [tripType, setTripType] = useState(0);
  const [meetGreetAmount, setMeetGreetAmount] = useState(0);
  const [loadFirstImage, setLoadFirstImage] = useState(false);
  const [toggleViewOcationField, setToggleViewOcationField] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(8);
  const [CarSeatTottle, setCarSeatTottle] = useState(false);
  const [polylinePaths, setPolylinePaths] = useState([]);
  const [rydeTypeState, setRydeTypeState] = useState("");
  const [checkedBagCount, setCheckedBagCount] = useState(1);
  const [carryOnBagsCount, setCarryOnBagsCount] = useState(0);
  const [isCalculationDone, setIsCalculationDone] = useState(false);
  const [customerData, setCustomerData] = useState([]);
  const [voucherData, setVoucherData] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [seats, setSeats] = useState([]);
  const [taxValue, setTaxValue] = useState(0);
  const [bookingFor, setBookingFor] = useState("Yes");
  const [imgData, setImgData] = useState([]);

  // Tax refresh
  useEffect(() => {
    dispatch(getTaxSliceItem()).then((value) => {
      if (value.type === "get-tax/fulfilled") {
        setTaxValue(value?.payload[0]?.value);
      }
    });
  }, []);

  useEffect(() => {
    loadRydeType();
  }, [locations?.rideType]);

  const loadRydeType = () => {
    setRydeTypeState(locations?.rideType);
  };

  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };

  const handleAddSeat = () => {
    const seatIndex = locations?.seats.findIndex(
      (seat) => seat.type === selectedSeat,
    );

    if (seatIndex >= 0) {
      handleIncrement(seatIndex);
    } else {
      dispatch(
        setAdditionalSeatReducer([
          ...locations?.seats,
          {
            type: selectedSeat,
            count: 1,
            seatCost: taxData[0]?.carSeatCost,
          },
        ]),
      );
    }
  };

  const handleRemoveSeat = (index) => {
    const newSeats = seats.filter((seat, i) => i !== index);
    setSeats(newSeats);
    dispatch(setAdditionalSeatReducer(newSeats));
  };

  const handleIncrement = (index) => {
    const totalSeats = locations?.seats.reduce(
      (total, seat) => total + seat.count,
      0,
    );

    if (totalSeats < 5) {
      const newSeats = locations?.seats?.map((seat, i) =>
        i === index
          ? {
              ...seat,
              count: seat.count + 1,
              seatCost: taxData[0]?.carSeatCost,
            }
          : seat,
      );

      setSeats(newSeats);
      dispatch(setAdditionalSeatReducer(newSeats));
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  const handleDecrement = (index) => {
    const newSeats = seats?.map((seat, i) =>
      i === index && seat.count > 1 ? { ...seat, count: seat.count - 1 } : seat,
    );
    setSeats(newSeats);
    dispatch(setAdditionalSeatReducer(newSeats));
  };

  const checkGreeting = () => {
    switch (meetAndGreet) {
      case "Yes":
        setMeetGreetAmount(25);
        break;
      case "No":
        setMeetGreetAmount(0);
        break;

      default:
        break;
    }
  };

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  useEffect(() => {
    if (isSuccess) {
      setImgData(vehicles);
      setFirstImage(vehicles[0]?.images[0]);
    }
  }, [isSuccess]);

  useEffect(() => {
    checkGreeting();
  }, [meetAndGreet]);

  useEffect(() => {
    dispatch(setTripOccasionReducer("Airport transfer"));
    dispatch(setNoOfPassengerReducer("1"));
    dispatch(getSingleVehicles({ vhid: vehicle }));
  }, []);

  // Waypoint sync
  useEffect(() => {
    if (locations?.rideType !== "hourly-trip") {
      if (wayPointsList?.length === 0) {
        const data = JSON.parse(sessionStorage.getItem("waypoints"));
        dispatch(wayPoints(data));
      }
    }
  }, []);

  useEffect(() => {
    loadOffers();
    setTimeout(() => {
      setLoadFirstImage(true);
      setTotalKms(parseFloat(locations?.travelLength));
    }, 100);
  }, []);

  // Offer fetching
  const loadOffers = async () => {
    const data = {
      cid: JSON.parse(Cookies.get("udtl"))?.uid,
      email: JSON.parse(Cookies.get("udtl"))?.email,
    };
    const result = await apiClient.post(GET_ALL_OFFERS_URL, data);

    setCustomerData(result.data[0]);
    setVoucherData(result.data[1]);
  };

  useEffect(() => {
    loadTripsCount();
  }, []);

  useEffect(() => {
    if (locations.rideType !== "hourly-trip") {
      const loadMapData = async () => {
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

            results?.routes[0]?.legs?.forEach((leg, i) => {
              totalKms += parseFloat(leg?.distance?.value);
              totalTime += parseFloat(leg?.duration?.value);
            });

            setTotalTime(totalTime);
            if (status === window.google.maps.DirectionsStatus.OK) {
              setDirectionsResponse(results);

              const paths = results.routes.map((route) =>
                route.overview_path.map((point) => ({
                  lat: point.lat(),
                  lng: point.lng(),
                })),
              );

              setPolylinePaths(paths);
            } else {
              console.error("Directions request failed:", status);
            }
          },
        );
      };

      if (isLoaded) {
        loadMapData();
      }
    }
    // eslint-disable-next-line
  }, [isLoaded]);

  const tripOccasionAction = (e) => {
    dispatch(setTripOccasionReducer(e.target.value));
    if (e.target.value === "Other") {
      setToggleViewOcationField(true);
    } else {
      setToggleViewOcationField(false);
    }
  };

  const loadTripsCount = () => {
    const data = {
      customerId: JSON.parse(Cookies.get("udtl")).uid,
    };
    instance
      .post(TRIP_COUNT, data)
      .then((response) => {
        if (response?.data?.count === 0) {
          setTripType(30);
        } else if (response?.data?.count % 3 === 0) {
          setTripType(20);
        } else {
          setTripType(0);
        }
        setIsCalculationDone(true);
      })
      .catch((err) => {});
  };

  const handleOptionChange = (event) => {
    dispatch(setMeetAndGreetReducer(event.target.value));
    dispatch(setMeetGreetCostReducer(parseFloat(taxData[0]?.meetGreetCost)));

    setMeetAndGreet(event.target.value);
  };

  const setCheckBagAction = (value, e) => {
    setCheckedBagCount(value);
    setCarryOnBagsCount(e - value);
  };

  const setCarryBagAction = (value, e) => {
    setCarryOnBagsCount(value);
    setCheckedBagCount(noOfBags - value);
  };

  const bagSeting = () => {
    const countChuckIn = noOfBags - checkedBagCount;
    setCarryOnBagsCount(countChuckIn);
  };
  useEffect(() => {
    bagSeting();
  }, [checkedBagCount]);

  useEffect(() => {
    dispatch(setCarryBagReducer(carryOnBagsCount));
  }, [carryOnBagsCount]);
  useEffect(() => {
    dispatch(setCheckedBagReducer(checkedBagCount));
  }, [checkedBagCount]);

  useEffect(() => {
    setCheckedBagCount(noOfBags);
  }, [noOfBags]);

  return {
    dispatch,
    locations,
    tripOccasion,
    vehicles,
    taxData,
    directionsResponse,
    firstImage,
    setFirstImage,
    totalKms,
    noOfBags,
    setNoOfBags,
    meetAndGreet,
    loadFirstImage,
    toggleViewOcationField,
    gratuityAmount,
    CarSeatTottle,
    setCarSeatTottle,
    polylinePaths,
    checkedBagCount,
    carryOnBagsCount,
    isCalculationDone,
    seats,
    bookingFor,
    setBookingFor,
    imgData,
    handleSelectChange,
    handleAddSeat,
    handleRemoveSeat,
    handleIncrement,
    handleDecrement,
    tripOccasionAction,
    handleOptionChange,
    setCheckBagAction,
    setCarryBagAction,
  };
}

export default useReviewBooking;
