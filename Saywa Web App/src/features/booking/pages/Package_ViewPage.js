import React, { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { getSinglePackageSliceItem } from '@/store/Packages/PackageSlice';
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import DateTimePicker from '@/features/booking/components/home/DateTimePicker';
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { activeStepx } from '@/store/StepperSlice';
import { location } from '@/store/Places';
import { selectedVehicle } from '@/store/SelectedVehicleSlice';
import { GiPathDistance } from "react-icons/gi";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import { ToastContainer } from "react-toastify";
import { FaChevronLeft } from "react-icons/fa6";
import { CheckNightCalculation } from '../components/CheckNightCalculation';
import AppModal from '@/shared/ui/AppModal';
import AppSkeleton from '@/shared/ui/AppSkeleton';
import PackageSkeletonList from '../components/PackageSkeletonList';
import Cookies from "js-cookie";
import Login from '@/features/auth/components/Login';
import { IMAGE_BASE_URL } from '@/shared/config/apiConst';
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';

const libraries = ["places"];
function Package_ViewPage() {
  const { appSettings } = useSelector((state) => state?.appSettings);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const dispatch = useDispatch();
  const { id } = useParams();

  const vehicleContainerRef = useRef(null);
  const locatioContainerRef = useRef(null);
  const pickupDateContainerRef = useRef(null);

  const { singleItem, isLoading } = useSelector((state) => state?.package);
  const { authRefreshs } = useSelector((state) => state?.authRefresh);

  const hourlyOriginRef = useRef();
  const [selectedVehicles, setSelectedVehicle] = useState("");
  const [fromLocation, setFromLocation] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [pickupTimeError, setPickupTimeError] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupDateError, setPickupDateError] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [PackageName, setPackageName] = useState("");
  const [locationError, setLocationError] = useState("");
  const [vehicleError, setVehicleError] = useState("");
  const [openModal, setOpenModal] = React.useState(false);
  const [pickUpDateErrorr, setpickUpDateErrorr] = useState("");

  const Navigate = useNavigate();
  useEffect(() => {
    dispatch(getSinglePackageSliceItem({ id: id }));
  }, []);

  useEffect(() => {
    if (authRefreshs) {
      handleCloseModal();
    }
  }, [authRefreshs]);

  useEffect(() => {
    if (
      currentDate !== null ||
      currentDate !== undefined ||
      currentDate !== ""
    ) {
      setpickUpDateErrorr("");
      return;
    }
  }, [currentDate]);

  const handleOpenModal = () => {
    dispatch(setAuthModalContainerType("login"));
    dispatch(setAuthFormTitle("Sign In"));
    setOpenModal(true);
  };
  const handleCloseModal = () => setOpenModal(false);
  const reserveAction = () => {
    if (
      Cookies.get("udtl") === "" ||
      Cookies.get("udtl") === undefined ||
      Cookies.get("udtl") === null
    ) {
      handleOpenModal();
      return;
    }

    if (selectedVehicles === "") {
      setVehicleError("Please select a vehicle");
      vehicleContainerRef.current.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (hourlyOriginRef.current.value === "") {
      setLocationError("Please select location");
      locatioContainerRef.current.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (hourlyOriginRef.current.value.length <= 4) {
      setLocationError("Invalid location");
      return;
    }

    if (
      currentDate === null ||
      currentDate === undefined ||
      currentDate === ""
    ) {
      setpickUpDateErrorr("Please select pickup date");
      pickupDateContainerRef.current.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (pickupTime === null || pickupTime === undefined || pickupTime === "") {
      setPickupTimeError("Please select pickup time");
      pickupDateContainerRef.current.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const service = new window.google.maps.places.AutocompleteService();
    const inputPlace = hourlyOriginRef.current.value;
    service.getPlacePredictions(
      { input: inputPlace },
      (predictions, status) => {
        if (
          status !== window.google.maps.places.PlacesServiceStatus.OK ||
          predictions.length === 0
        ) {
          setLocationError("Invalid location");
          return;
        } else {
          const placeId = predictions[0].place_id;
          const detailsService = new window.google.maps.places.PlacesService(
            document.createElement("div"),
          );
          detailsService.getDetails({ placeId }, (placeDetails, status) => {
            if (
              status !== window.google.maps.places.PlacesServiceStatus.OK ||
              !placeDetails
            ) {
              setLocationError("Unable to validate location");
              return;
            }
            const countryComponent = placeDetails.address_components.find(
              (component) => component.types.includes("country"),
            );
            if (
              !countryComponent ||
              !["US", "CA", "CR"].includes(countryComponent.short_name)
            ) {
              setLocationError("Invalid Location");
              return;
            }

            const data = {
              baseRate: selectedPrice,
              rideType: "package-trip",
              source: hourlyOriginRef.current.value,
              destination: "-",
              routeNo: 0,
              pickupDate: currentDate,
              scheduleDate: currentDate,
              pickupTime: pickupTime,
              hour: "-",
              travelTime: "-",
              travelLength: "-",
              vehicleId: selectedVehicles,
              shortDescription: "",
              tripStatus: "Booked",
              noOfPassengers: "",
              noOfBags: "",
              meetAndGreet: "",
              totalAmount: selectedPrice,
              tripOccasion: "",
              tripOccasionDetails: "",
              totalKms: "",
              stops: "",
              totalHours: "",
              bagType: "",
              flightInformation: "",
              needCarSeat: "",
              seatCount: "",
              gratuiryTypeCash: "",
              gratuityAmount: "",
              isPrimeTime: CheckNightCalculation(pickupTime).isNightTime
                ? "Yes"
                : "No",
              nightCharge: "",
              discount: "",
              voucherAmount: "",
              voucherCode: "",
              walletBalance: "",
              PackageName: PackageName,
              seats: [],
              gratuity: "8",
              multicityData: [],
              additionalPassengerDetails: [
                {
                  passengerName: "",
                  passengerContactNo: "",
                },
              ],
            };

            dispatch(selectedVehicle(selectedVehicles));

            dispatch(location(data));
            sessionStorage.setItem("locationData", JSON.stringify(data));
            dispatch(activeStepx(1));

            // if (wayPointsList.length === 0) {
            //   sessionStorage.setItem("waypoints", "[]");
            // }
            Navigate("/reservation");
          });
        }
      },
    );
    // OLD
  };

  return !isLoaded ? (
    <div style={{ color: "white" }}>Loading</div>
  ) : (
    <div className="container mt-5 mb-4">
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div>
        <div
          className="d-flex align-items-center gap-2 mb-4 pt-4"
          style={{ cursor: "pointer" }}
          onClick={() => window.history.back()}
        >
          <FaChevronLeft />
          <div>Back to packages</div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-md-6">
          <div>
            {isLoading ? (
              <AppSkeleton
                active={true}
                style={{ color: "#282828" }}
                title={{
                  style: {
                    backgroundColor: "#282828",
                    width: "100%",
                    height: "200px",
                    margin: 0,
                  },
                }}
                paragraph={{ rows: "0" }}
              />
            ) : (
              <img
                src={singleItem[0]?.PackageImage[0]?.url}
                alt="IMAGE"
                style={{ width: "100%", height: "100%", borderRadius: "10px" }}
              />
            )}
          </div>
          <div
            style={{ fontWeight: "bold", fontSize: "25px", marginTop: "10px" }}
          >
            {isLoading ? (
              <div>
                <AppSkeleton
                  active={true}
                  style={{ color: "#282828" }}
                  title={{
                    style: {
                      backgroundColor: "#282828",
                      width: "100%",
                      height: "30px",
                    }, // Title line color
                  }}
                  paragraph={{ rows: "" }}
                />
              </div>
            ) : (
              singleItem[0]?.PackageName
            )}
          </div>
          {isLoading ? (
            <div>
              <AppSkeleton
                active={true}
                style={{ color: "#282828" }}
                title={{
                  style: {
                    width: "100%",
                    backgroundColor: "#282828",
                  },
                }}
                paragraph={{ rows: "0" }}
              />{" "}
              <AppSkeleton
                active={true}
                style={{ color: "#282828" }}
                title={{
                  style: {
                    width: "100%",
                    backgroundColor: "#282828",
                  },
                }}
                paragraph={{ rows: "0" }}
              />{" "}
              <AppSkeleton
                active={true}
                style={{ color: "#282828" }}
                title={{
                  style: {
                    backgroundColor: "#282828",
                  },
                }}
              />
            </div>
          ) : (
            <div className="text-secondary">{singleItem[0]?.Description}</div>
          )}
          <div className="mt-4">What's included</div>
          <div className="d-flex gap-2">
            <div
              className="package-itemsss w-100 d-flex flex-column-reverse flex-sm-row align-items-sm-start justify-content-between gap-2"
              style={{ background: "#0c0c0c" }}
            >
              <div className="d-flex flex-column align-items-start">
                <small style={{ color: "#dcdcdc" }}>Tour Length</small>
                <div
                  style={{
                    fontSize: "30px",
                    color: "#d7aa30",
                    textAlign: "start",
                  }}
                >
                  {singleItem[0]?.TourLength} Hours
                </div>
              </div>
              <div>
                <GiPathDistance size={45} style={{ color: "grey" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6">
          {isLoading ? (
            <PackageSkeletonList />
          ) : (
            <div ref={vehicleContainerRef}>
              <strong>
                Select Vehicle(s) <span className="text-danger">*</span>
              </strong>
              <div
                style={{
                  border: vehicleError ? "1px solid red" : "none",
                  padding: "10px",
                  borderRadius: "10px",
                }}
              >
                {singleItem[0]?.vehicles
                  ?.slice()
                  ?.sort((a, b) => a.price - b.price)
                  .map((res, i) => (
                    <div
                      className="package-itemsss d-flex justify-content-between"
                      style={{
                        background:
                          selectedVehicles === res?._id &&
                          `#${appSettings?.secondaryColor}`,
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setPackageName(singleItem[0]?.PackageName);
                        setVehicleError("");

                        dispatch(selectedVehicle(res?._id));
                        setSelectedVehicle(res?._id);
                        setSelectedPrice(parseInt(res?.price));
                      }}
                    >
                      <div className="d-flex gap-2">
                        <input
                          type="radio"
                          checked={selectedVehicles === res?._id ? true : false}
                        />

                        <img
                          src={`${IMAGE_BASE_URL}/${res?.images}`}
                          alt=""
                          style={{
                            width: "50px",
                            objectFit: "contain",
                            height: "100%",
                          }}
                        />
                        <div className="d-flex flex-column">
                          <div>{res.name}</div>
                          <small style={{ color: "#e0e0e0" }}>
                            Max Passengers: {res?.maxPersons}
                          </small>
                        </div>
                      </div>
                      <div>${res.price}</div>
                    </div>
                  ))}
              </div>
              <div className="my-3 text-danger">{vehicleError} </div>
              <strong>Pickup Details</strong>
              <div className="package-itemsss" ref={locatioContainerRef}>
                <small>
                  Pickup Location <span className="text-danger">*</span>
                </small>
                <Autocomplete
                  options={{
                    componentRestrictions: { country: ["us", "ca", "cr"] },
                  }}
                >
                  <input
                    type="text"
                    className="emptyInput"
                    ref={hourlyOriginRef}
                    value={fromLocation}
                    style={{ background: "#1e1e1e", padding: "10px 0 0 0" }}
                    onBlur={(e) => {
                      setLocationError("");
                      setFromLocation(hourlyOriginRef.current.value);
                    }}
                    onChange={(e) => {
                      setLocationError("");
                      setFromLocation(e.target.value);
                    }}
                  />
                </Autocomplete>{" "}
                <div className="text-danger">{locationError}</div>
              </div>
              <div ref={pickupDateContainerRef}>
                <DateTimePicker
                  setCurrentDate={setCurrentDate}
                  setPickupDateError={setPickupDateError}
                  pickupDateError={pickUpDateErrorr}
                  setPickupTime={(value) => {
                    setPickupTimeError("");
                    setPickupTime(value);
                  }}
                  pickupTimeError={pickupTimeError}
                  itemDate={currentDate}
                  itemTime={pickupTime}
                />
              </div>
              <div className="mt-3">
                <MyButtonMain
                  title={"Reserve Now"}
                  onClick={() => reserveAction()}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <AppModal
        centered
        open={openModal}
        footer={false}
        onCancel={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Login isOpen={openModal} />
      </AppModal>
    </div>
  );
}

export default Package_ViewPage;
