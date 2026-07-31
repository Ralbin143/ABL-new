import {
  GoogleMap,
  Polyline,
  DirectionsRenderer,
} from "@react-google-maps/api";
import {
  IMAGE_BASE_URL,
  FLIGHTS_SEARCH,
  APP_API_KEY,
} from '@/shared/config/apiConst';
import "./review_bookings.css";
import {
  setAdditionalPassengerContactNo,
  setAdditionalPassengerName,
  setFightInformationReducer,
  setNoOfPassengerReducer,
  setShortDescriptionReducer,
  setTripOccasionDetailsReducer,
} from '@/store/Places';
import FlightInfoInput from '@/features/booking/components/FlightInfoInput';
import { ToastContainer } from "react-toastify";
import AppSegmented from '@/shared/ui/AppSegmented';
import AppTooltip from '@/shared/ui/AppTooltip';
import { BsInfoCircleFill } from "react-icons/bs";
import OrderSummarySkeleton from '@/features/rides/components/orderSummaryPreview/OrderSummarySkeleton';
import { FaDeleteLeft } from "react-icons/fa6";
import ReturnTripData from '../components/ReturnTripData';
import MainPriceDetailsContainer from '../components/MainPriceDetailsContainer';
import { activeStepx } from '@/store/StepperSlice';
import ReviewBookingMulticityAdditionalData from '../components/review_bookings/ReviewBookingMulticityAdditionalData';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import useReviewBooking from '../hooks/useReviewBooking';

const center = { lat: 48.8584, lng: 2.2945 };

function ReviewBooking() {
  const {
    dispatch,
    locations,
    tripOccasion,
    vehicles,
    directionsResponse,
    firstImage,
    setFirstImage,
    totalKms,
    noOfBags,
    setNoOfBags,
    meetAndGreet,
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
  } = useReviewBooking();

  const loadVehicle = () => {
    return imgData?.map((res, i) => {
      return (
        <div
          key={i}
          className="d-flex flex-column review-vehicle-container p-13"
          style={{
            borderRadius: "15px",
          }}
        >
          <div className="w-100">
            <img
              src={IMAGE_BASE_URL + firstImage}
              alt=""
              className="mobImgx"
              style={{
                height: "300px",
                width: "100%",
                objectFit: "contain",
                borderRadius: "6px",
                border: "1px solid #b5b5b575",
              }}
            />
          </div>

          <div className="text-end d-flex flex-column">
            <div
              className="mt-3"
              style={{
                display: "flex",
                gap: "10px",
                width: "100%",
                overflow: "auto",
              }}
            >
              {res?.images?.map((res, ii) => (
                <img
                  key={ii}
                  src={IMAGE_BASE_URL + res}
                  alt=""
                  style={{
                    height: "80px",
                    cursor: "pointer",
                    objectFit: "cover",
                    borderRadius: "6px",
                  }}
                  onClick={() => setFirstImage(res)}
                />
              ))}
            </div>

            <div style={{ fontSize: "30px", fontWeight: "200" }}></div>
          </div>
        </div>
      );
    });
  };

  return (
    <>
      <ToastContainer />

      <button
        style={{
          background: "rgb(63, 63, 63)",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
        onClick={() => dispatch(activeStepx(0))}
      >
        Back
      </button>

      <div>
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-8 pt-3 pb-3 ps-0 pe-0">
              <div
                className="review-booking-card m-0"
                style={{ borderRadius: "15px" }}
              >
                {loadVehicle()}
                <div
                  className="d-flex justify-content-between p-13 mt-3"
                  style={{
                    color: "white",
                    background: `#3f3f3f`,
                    padding: "10px",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "20px", fontWeight: "600" }}>
                      {vehicles[0]?.vehicleName}
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "200" }}>
                      {vehicles[0]?.feature}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    borderRadius: "15px",
                  }}
                  className="mt-3 pb-3"
                >
                  <div className="p-2 text-start">
                    <div
                      style={{
                        fontSize: "18px",
                      }}
                    >
                      {" "}
                      {locations?.rideType
                        .split("-")
                        .map(
                          (word) =>
                            word.charAt(0).toUpperCase() + word.slice(1),
                        )
                        .join(" ")}
                    </div>
                  </div>
                  <hr />

                  <div className="container">
                    <div className="row">
                      <div
                        className="col-12 col-md-6 p-13"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <span style={{ fontSize: "14px", color: "#9a9a9a" }}>
                          Travel date & time
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {locations.pickupDate} - {locations.pickupTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row">
                      <div className="col-12 col-md-6">
                        <div style={{ fontSize: "14px", color: "#9a9a9a" }}>
                          Pickup
                        </div>
                        <div>{locations.source}</div>
                        {locations.rideType === "oneway-trip" ? (
                          <div style={{ fontSize: "12px", fontWeight: "200" }}>
                            {parseFloat(totalKms).toFixed(1)} mile(s)
                          </div>
                        ) : locations?.rideType === "hourly-trip" ? (
                          <div style={{ fontSize: "12px", fontWeight: "200" }}>
                            {locations.hour} Hours
                          </div>
                        ) : null}
                      </div>
                      {locations.rideType === "hourly-trip" ? null : (
                        <div className="col-12 col-md-6">
                          <div style={{ fontSize: "14px", color: "#9a9a9a" }}>
                            Dropoff
                          </div>
                          <div>{locations.destination}</div>
                        </div>
                      )}
                    </div>
                  </div>
                  {locations?.rideType === "round-trip" && (
                    <div className="col-12 col-md-6 p-13">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <span style={{ fontSize: "14px", color: "#9a9a9a" }}>
                          Return date & time
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {locations?.returnDate} - {locations?.returnTime}
                        </span>
                      </div>

                      <div className="row mt-3">
                        <div className="col-12 col-md-6">
                          <div style={{ fontSize: "14px", color: "#9a9a9a" }}>
                            Pickup
                          </div>
                          <div>{locations.destination}</div>
                        </div>

                        <div className="col-12 col-md-6">
                          <div style={{ fontSize: "14px", color: "#9a9a9a" }}>
                            Dropoff
                          </div>
                          <div>{locations.source}</div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div>
                    {" "}
                    <div className="container">
                      {locations?.rideType === "multi-city-trip" &&
                        locations?.multicityData?.map((item, index) => (
                          <div>
                            <hr />
                            <div className="row">
                              <div
                                className="col-12 col-md-6 p-13"
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <span
                                  style={{ fontSize: "14px", color: "#9a9a9a" }}
                                >
                                  Travel date & time
                                </span>
                                <span style={{ fontWeight: "600" }}>
                                  {item.pickupDate} - {item.pickupTime}
                                </span>
                              </div>
                            </div>
                            <div className="container">
                              <div className="row">
                                <div className="col-12 col-md-6">
                                  <div
                                    style={{
                                      fontSize: "14px",
                                      color: "#9a9a9a",
                                    }}
                                  >
                                    Pickup
                                  </div>
                                  <div>{item.from}</div>
                                </div>

                                <div className="col-12 col-md-6">
                                  <div
                                    style={{
                                      fontSize: "14px",
                                      color: "#9a9a9a",
                                    }}
                                  >
                                    Dropoff
                                  </div>
                                  <div>{item.to}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div
                  className="review-booking-card p-13 mt-3"
                  style={{
                    borderRadius: "15px",
                  }}
                >
                  <div
                    style={{ fontWeight: "600", color: "#dcdcdc" }}
                    className="mb-2"
                  >
                    Passenger Details
                  </div>
                  <div className="d-flex gap-3 align-items-center">
                    <div>Are you also a passenger</div>
                    <div>
                      <AppSegmented
                        options={["Yes", "No"]}
                        className="custom-segmented"
                        onChange={(value) => {
                          dispatch(setAdditionalPassengerName(""));
                          dispatch(setAdditionalPassengerContactNo(""));
                          setBookingFor(value);
                        }}
                      />
                    </div>
                  </div>

                  {bookingFor === "Yes" ? null : (
                    <div className="psngr-dtls-container gap-2 mt-2">
                      <div className="pkp-containerz w-100">
                        <small>
                          Passenger Name
                          <span className="text-danger">*</span>
                        </small>
                        <div>
                          <input
                            type="text"
                            className="emptyInput"
                            style={{ padding: "10px" }}
                            placeholder="eg: John Smith"
                            value={
                              locations?.additionalPassengerDetails[0]
                                .passengerName
                            }
                            onChange={(e) =>
                              dispatch(
                                setAdditionalPassengerName(e.target.value),
                              )
                            }
                          />
                        </div>
                      </div>
                      <div className="pkp-containerz w-100">
                        <small>
                          Contact No
                          <span className="text-danger">*</span>
                        </small>
                        <div>
                          <PhoneInput
                            country={"us"}
                            className="emptyInput"
                            placeholder="eg: John Smith"
                            value={
                              locations?.additionalPassengerDetails[0]
                                .passengerContactNo
                            }
                            onChange={(e) =>
                              dispatch(setAdditionalPassengerContactNo(e))
                            }
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <hr />
                  <div className="psngr-dtls-container gap-2">
                    <div className="pkp-containerz w-100">
                      <small>
                        Trip Occasion(s) <span className="text-danger">*</span>
                      </small>
                      <select
                        className="emptyInput"
                        value={tripOccasion}
                        onChange={(e) => tripOccasionAction(e)}
                      >
                        <option>Airport Transfer</option>
                        <option>Wedding</option>
                        <option>Quinceañera/Birthday</option>
                        <option>Concert/Stadium Event</option>
                        <option>Homecoming/Prom</option>
                        <option>Other</option>
                      </select>
                      <div>
                        {toggleViewOcationField ? (
                          <input
                            type="text"
                            className="emptyInput"
                            placeholder="Please specify"
                            onChange={(e) =>
                              dispatch(
                                setTripOccasionDetailsReducer(e.target.value),
                              )
                            }
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                    <div className="pkp-containerz w-100">
                      <div className="d-flex align-items-center gap-2">
                        <small>
                          No of passengers{" "}
                          <span className="text-danger">*</span>
                        </small>
                        <small style={{ fontSize: "10px" }}>
                          ( Max - {parseInt(vehicles[0]?.maxPersons) || 0})
                        </small>
                      </div>
                      <select
                        className="emptyInput"
                        value={locations?.noOfPassengers || "1"}
                        onChange={(e) => {
                          dispatch(setNoOfPassengerReducer(e.target.value));
                        }}
                      >
                        {Array.from(
                          { length: parseInt(vehicles[0]?.maxPersons) },
                          (_, index) => (
                            <option value={index + 1}>{index + 1}</option>
                          ),
                        )}
                      </select>
                    </div>
                    <div className="pkp-containerz d-flex flex-column w-100">
                      <div className="d-flex justify-content-between">
                        <small>Meet & Greet</small>
                        <AppTooltip
                          placement="top"
                          color="black"
                          zIndex={999999}
                          title={
                            <div
                              style={{ fontSize: "13px", fontWeight: "400" }}
                            >
                              "Meet-and-greet limo service will meet (and greet)
                              you at the airport. When you get off your flight,
                              there will be someone there to greet you and take
                              care of your luggage. They will then escort you to
                              the awaiting limousine outside and the chauffeur
                              will take you to your requested destination"
                            </div>
                          }
                        >
                          <span>
                            <BsInfoCircleFill />
                          </span>
                        </AppTooltip>
                      </div>

                      <div className="d-flex  gap-4">
                        <div className="">
                          <input
                            type="radio"
                            id="meet-yes"
                            name="meet"
                            defaultChecked={false}
                            value={"Yes"}
                            checked={meetAndGreet === "Yes"}
                            onChange={handleOptionChange}
                          />
                          <label htmlFor="meet-yes">&nbsp; Yes </label>
                        </div>
                        <div>
                          <input
                            type="radio"
                            id="meet-no"
                            name="meet"
                            defaultChecked={true}
                            value={"No"}
                            checked={meetAndGreet === "No"}
                            onChange={handleOptionChange}
                          />
                          <label htmlFor="meet-no"> &nbsp;No</label>
                        </div>
                      </div>
                    </div>
                    <div className="pkp-containerz d-flex flex-column w-100">
                      <div className="d-flex align-items-center gap-2">
                        <small>Fuel Surcharge</small>
                      </div>
                      <div>
                        {gratuityAmount}% 
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ fontWeight: "600", color: "#dcdcdc" }}
                    className="mt-3 mb-2"
                  >
                    Additional Information
                  </div>
                  <div className="psngr-dtls-container gap-2">
                    <div className="pkp-containerz w-100">
                      <small>No of Bags</small>

                      <div className="d-flex flex-column">
                        <small style={{ fontSize: "10px" }} className="mb-1">
                          Maximum - {parseInt(vehicles[0]?.maxBags)}
                        </small>
                        <div className="d-flex">
                          <div
                            style={{
                              cursor: "pointer",
                              borderRadius: "5px 0 0 5px",
                              width: "35px",
                              height: "30px",
                              background: "#343434",
                              color: "#d6d6d6",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                            onClick={() => {
                              noOfBags > 0 && setNoOfBags(noOfBags - 1);
                            }}
                          >
                            -
                          </div>
                          <div
                            className="w-100 text-center"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "#282828",
                              color: "#b5b5b5",
                            }}
                          >
                            {noOfBags}
                          </div>
                          <div
                            style={{
                              cursor: "pointer",

                              borderRadius: "0 5px 5px 0",
                              width: "35px",
                              height: "30px",
                              background: "#343434",
                              color: "#d6d6d6",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                            onClick={() => {
                              noOfBags < parseInt(vehicles[0]?.maxBags) &&
                                setNoOfBags(parseInt(noOfBags) + 1);
                            }}
                          >
                            +
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pkp-containerz w-100">
                      <small>Describe bag types</small>

                      <div className="d-flex   gap-2">
                        <div className="d-flex flex-column justify-content-between w-100">
                          <small style={{ fontSize: "10px" }} className="mb-1">
                            Checked Bags
                          </small>

                          <select
                            className="emptyInput"
                            value={checkedBagCount}
                            onChange={(e) =>
                              setCheckBagAction(
                                e.target.value,
                                vehicles[0]?.maxBags,
                              )
                            }
                          >
                            {Array.from(
                              { length: parseInt(noOfBags) + 1 },
                              (_, index) => (
                                <option key={index}>{index}</option>
                              ),
                            )}
                          </select>
                        </div>
                        <div className="d-flex flex-column justify-content-between w-100">
                          <small style={{ fontSize: "10px" }} className="mb-1">
                            Carry-on
                          </small>
                          <select
                            className="emptyInput"
                            value={carryOnBagsCount}
                            onChange={(e) =>
                              setCarryBagAction(
                                e.target.value,
                                vehicles[0]?.maxBags,
                              )
                            }
                          >
                            {Array.from(
                              { length: parseInt(noOfBags) + 1 },
                              (_, index) => (
                                <option key={index}>{index}</option>
                              ),
                            )}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div
                      className="pkp-containerz w-100"
                      style={{ display: "none" }}
                    >
                      <small>Do you need car seat?</small>
                      <div className="d-flex gap-2  gap-4">
                        <div>
                          <input
                            type="radio"
                            id="car-seat-yes"
                            name="carseat"
                            className="me-1"
                            checked={CarSeatTottle}
                            onClick={() => setCarSeatTottle(true)}
                          />
                          <label
                            htmlFor="car-seat-yes"
                            onClick={() => setCarSeatTottle(true)}
                          >
                            Yes
                          </label>
                        </div>
                        <div>
                          <input
                            type="radio"
                            id="car-seat-no"
                            name="carseat"
                            className="me-1"
                            checked={CarSeatTottle ? false : true}
                            onClick={() => setCarSeatTottle(false)}
                          />
                          <label
                            htmlFor="car-seat-no"
                            onClick={() => setCarSeatTottle(false)}
                          >
                            No
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="pkp-containerz">
                      <small>+ Car Seat</small>
                      <div className="d-flex align-items-center">
                        <select
                          className="w-100"
                          onChange={handleSelectChange}
                          style={{
                            padding: "3px 10px",
                            border: "0",
                            background: "#282828",
                            color: "#b5b5b5",
                            borderRadius: "5px 0 0 5px",
                          }}
                        >
                          <option>Infant (ages 0-1)</option>
                          <option>Toddler Seat (ages 1-3)</option>
                          <option>Booster Seat (ages 3-6)</option>
                        </select>
                        <div
                          style={{
                            border: "1px solid #343434",
                            textAlign: "center",
                            width: "40px",
                            padding: "10px",
                            height: "30px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            borderRadius: "0 5px 5px 0",
                            background: "#343434",
                            color: "#d6d6d6",
                          }}
                          onClick={handleAddSeat}
                        >
                          +
                        </div>
                      </div>
                      {seats.length > 0 && <hr />}
                      <ul style={{ margin: "0", padding: "0" }}>
                        {locations?.seats?.map((seat, index) => (
                          <li
                            key={index}
                            className="d-flex align-items-center justify-content-between"
                          >
                            <div>
                              <small>{seat.type}</small>
                            </div>
                            <div className="d-flex align-items-center gap-0">
                              <div
                                style={{
                                  border: "1px solid white",
                                  textAlign: "center",
                                  width: "40px",
                                  padding: "10px",
                                  height: "30px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                  marginLeft: "10px",
                                }}
                                onClick={() => handleDecrement(index)}
                              >
                                -
                              </div>
                              <input
                                type="text"
                                value={seat.count}
                                readOnly
                                style={{
                                  width: "40px",
                                  textAlign: "center",
                                }}
                              />
                              <div
                                style={{
                                  border: "1px solid white",
                                  textAlign: "center",
                                  width: "40px",
                                  padding: "10px",
                                  height: "30px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                }}
                                onClick={() => handleIncrement(index)}
                              >
                                +
                              </div>
                              <FaDeleteLeft
                                size={20}
                                style={{
                                  marginLeft: "10px",
                                  cursor: "pointer",
                                }}
                                onClick={() => handleRemoveSeat(index)}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="pkp-containerz w-100 mt-2">
                    <small>Flight Information (Optional)</small>
                    <FlightInfoInput
                      className="emptyInput"
                      placeholder="Flight no. e.g. AA100"
                      value={locations?.flightInformation || ""}
                      apiUrl={FLIGHTS_SEARCH}
                      apiKey={APP_API_KEY}
                      onChange={(val) => {
                        dispatch(setFightInformationReducer(val));
                      }}
                    />
                  </div>
                  <div className="pkp-containerz mt-2">
                    <small>Description</small>
                    <textarea
                      className="emptyInput"
                      placeholder="Please tell us your needs, eg: Need wheel chair."
                      onChange={(e) => {
                        dispatch(setShortDescriptionReducer(e.target.value));
                      }}
                      rows={5}
                    ></textarea>
                  </div>
                </div>
                {locations?.rideType === "round-trip" && (
                  <div className="mt-2 d-flex ">
                    <div className="w-100">
                      <ReturnTripData />
                    </div>
                  </div>
                )}

                {locations?.multicityData.map((res, index) => (
                  <div key={index} className="mt-2">
                    <ReviewBookingMulticityAdditionalData
                      data={res}
                      index={index}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-md-4 p-13">
              <div style={{ display: "none" }}>
                {locations.rideType !== "hourly-trip" ? (
                  <div className="container p-0">
                    <div
                      style={{
                        width: "100%",
                      }}
                    >
                      <GoogleMap
                        center={center}
                        zoom={8}
                        mapContainerStyle={{ width: "100%", height: "350px" }}
                        options={{
                          zoomControl: true,
                          streetViewControl: true,
                          mapTypeControl: false,
                          fullscreenControl: false,
                          options: {
                            language: "en",
                            region: "us",
                          },
                        }}
                      >
                        <Polyline
                          path={polylinePaths[polylinePaths.length - 1]}
                          options={{
                            strokeWeight: 5,
                            strokeOpacity: 1,
                            strokeColor: "black",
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
                    </div>
                  </div>
                ) : null}
              </div>
              {isCalculationDone ? (
                <MainPriceDetailsContainer />
              ) : (
                <OrderSummarySkeleton />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReviewBooking;
