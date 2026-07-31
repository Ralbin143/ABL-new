import AppTooltip from '@/shared/ui/AppTooltip';
import { BsInfoCircleFill } from "react-icons/bs";
import { FaClock } from "react-icons/fa";
import { useDispatch } from "react-redux";
import {
  setMultiCityCarSeatReducer,
  setMultiCityFlightInfoReducer,
  setMultiCityGratuityReducer,
  setMulticityMeetAndGreetReducer,
  setMultiCityShortDescriptionReducer,
} from '@/store/Places';
import { useSelector } from "react-redux";
import { useState } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import FlightInfoInput from '@/features/booking/components/FlightInfoInput';
import { FLIGHTS_SEARCH, APP_API_KEY } from '@/shared/config/apiConst';

function ReviewBookingMulticityAdditionalData({ data, index }) {
  const dispatch = useDispatch();

  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [seats, setSeats] = useState([]);

  const { taxData } = useSelector((state) => state.tax);

  const changeFlightInfo = (e) => {
    dispatch(setMultiCityFlightInfoReducer({ index: index, value: e }));
  };

  const changeShortDescription = (e) => {
    dispatch(setMultiCityShortDescriptionReducer({ index: index, value: e }));
  };

  const handleMeetAndGreetChange = (event) => {
    dispatch(
      setMulticityMeetAndGreetReducer({
        index: index,
        value: event.target.value,
      }),
    );
  };

  const calculateGratuity = (e) => {
    const gratuity = e.target.value;

    dispatch(setMultiCityGratuityReducer({ index: index, value: gratuity }));
  };

  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };

  const handleAddSeat = () => {
    const existing = data?.additionalSeats || [];

    const seatIndex = data?.additionalSeats?.findIndex(
      (seat) => seat.type === selectedSeat,
    );

    if (seatIndex >= 0) {
      handleIncrement(seatIndex);
    } else {
      dispatch(
        setMultiCityCarSeatReducer({
          index: index,
          additionalSeats: [
            ...existing,
            {
              type: selectedSeat,
              count: 1,
              seatCost: taxData[0]?.carSeatCost,
            },
          ],
        }),
      );
    }
  };

  const handleRemoveSeat = (iindex) => {
    const newSeats = data?.additionalSeats.filter((seat, i) => i !== iindex);
    setSeats(newSeats);

    dispatch(
      setMultiCityCarSeatReducer({ index: index, additionalSeats: newSeats }),
    );
  };

  const handleIncrement = (iindex) => {
    const totalSeats = data?.additionalSeats.reduce(
      (total, seat) => total + seat.count,
      0,
    );

    if (totalSeats < 5) {
      const newSeats = data?.additionalSeats?.map((seat, i) =>
        i === iindex
          ? {
              ...seat,
              count: seat.count + 1,
              seatCost: taxData[0]?.carSeatCost,
            }
          : seat,
      );

      setSeats(newSeats);

      dispatch(
        setMultiCityCarSeatReducer({ index: index, additionalSeats: newSeats }),
      );
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  const handleDecrement = (iindex) => {
    const newSeats = seats?.map((seat, i) =>
      i === iindex && seat.count > 1
        ? { ...seat, count: seat.count - 1 }
        : seat,
    );
    setSeats(newSeats);
    dispatch(
      setMultiCityCarSeatReducer({ index: index, additionalSeats: newSeats }),
    );
  };

  return (
    <div
      className="review-booking-card p-13 mt-3"
      style={{
        borderRadius: "15px",
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div style={{ fontWeight: "600", color: "#dcdcdc" }} className="mb-2">
          Trip {index + 2} Additional Data
        </div>
        <div style={{ color: "#858585" }} className="d-flex align-items-center">
          <FaClock /> &nbsp; {data?.pickupDate},&nbsp; {data?.pickupTime}
        </div>
      </div>
      <div className="d-flex flex-column flex-md-row justify-content-between">
        <div>
          <small style={{ color: "#858585" }}>Pickup Location</small>
          <div>{data?.from}</div>
        </div>
        <div className="text-start text-md-end">
          <small style={{ color: "#858585" }}>Dropoff Location</small>
          <div>{data?.to}</div>
        </div>
      </div>
      <hr />
      <div class="psngr-dtls-container gap-2">
        <div className="pkp-containerz d-flex flex-column w-100">
          <div className="d-flex justify-content-between">
            <small>Meet & Greet</small>
            <AppTooltip
              placement="top"
              color="black"
              zIndex={999999}
              title={
                <div style={{ fontSize: "13px", fontWeight: "400" }}>
                  "Meet-and-greet limo service will meet (and greet) you at the
                  airport. When you get off your flight, there will be someone
                  there to greet you and take care of your luggage. They will
                  then escort you to the awaiting limousine outside and the
                  chauffeur will take you to your requested destination"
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
                id={`rmeet-yes-${index}`}
                name={`rmeet-${index}`}
                value={"Yes"}
                checked={data?.meetAndGreet === "Yes"}
                onChange={handleMeetAndGreetChange}
              />
              <label htmlFor={`rmeet-yes-${index}`}>&nbsp; Yes </label>
            </div>
            <div>
              <input
                type="radio"
                id={`rmeet-no-${index}`}
                name={`rmeet-${index}`}
                value={"No"}
                checked={data?.meetAndGreet === "No"}
                onChange={handleMeetAndGreetChange}
              />
              <label htmlFor={`rmeet-no-${index}`}> &nbsp;No</label>
            </div>
          </div>
        </div>
        <div className="pkp-containerz d-flex flex-column w-100">
          <div className="d-flex align-items-center gap-2">
            <small>Fuel Surcharge </small>
            {/* <small style={{ fontSize: "8px" }}>(min 20%)</small> */}
          </div>
          <div>
            0 %
            {/* <select
              className="emptyInput"
              // value={returnData?.gratuityAmount}
              onChange={(e) => {
                calculateGratuity(e);
              }}
            >
              <option value={20}>20 %</option>
              <option value={25}>25 %</option>
              <option value={30}>30 %</option>
              <option value={35}>35 %</option>
              <option value={40}>40 %</option>
            </select> */}
          </div>
        </div>
      </div>
      <div className="pkp-containerz w-100 mt-2">
        <small>Flight Information (Optional)</small>
        <FlightInfoInput
          className="emptyInput"
          placeholder="Flight no. e.g. AA100"
          value={data?.flightInformation || ""}
          apiUrl={FLIGHTS_SEARCH}
          apiKey={APP_API_KEY}
          onChange={(val) => {
            changeFlightInfo(val);
          }}
        />
      </div>{" "}
      <div className="pkp-containerz mt-2">
        <small>Description</small>
        <textarea
          className="emptyInput"
          placeholder="Please tell us your needs, eg: Need wheel chair."
          value={data?.shortDescription}
          onChange={(e) => {
            changeShortDescription(e.target.value);
            // dispatch(setReturnShortDescription(e.target.value));
          }}
          rows={5}
        />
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
        {data?.additionalSeats?.length > 0 && <hr />}
        <ul style={{ margin: "0", padding: "0" }}>
          {data?.additionalSeats?.map((seat, index) => (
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
  );
}

export default ReviewBookingMulticityAdditionalData;
