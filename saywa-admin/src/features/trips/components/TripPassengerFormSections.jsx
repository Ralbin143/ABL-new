import { Button } from "@mui/material";
import { Input, Segmented, Space } from "antd";
import PhoneInput from "react-phone-input-2";
import FlightInfoInput from "../../../Components/FlightInfoInput";
import { FaDeleteLeft } from "react-icons/fa6";

/**
 * Presentational form sections extracted from TripPassengerComponent.
 * State and handlers remain owned by the orchestrator.
 */

export function PassengerDetailsSection({
  areYouPassenger,
  setAreYouPassenger,
  passengerName,
  setPassengerName,
  passengerContactNo,
  setPassengerContactNo,
}) {
  return (
    <div className="mt-3">
      <div className="d-flex gap-2 align-items-center">
        <div>Are you also a passenger</div>
        <Segmented
          options={[
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" },
          ]}
          onChange={(value) => {
            setPassengerName("");
            setPassengerContactNo("");
            if (value === "Yes") {
              setAreYouPassenger(true);
            } else {
              setAreYouPassenger(false);
            }
          }}
        />
      </div>
      {!areYouPassenger && (
        <div style={{ maxWidth: "300px" }}>
          <div>
            <small>Passenger Name</small>
            <Input
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
            />
          </div>
          <div>
            <small>Contact No</small>
            <PhoneInput
              country={"us"}
              value={passengerContactNo}
              onChange={(e) => setPassengerContactNo(e)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function FlightAndSeatsSection({
  flightInfo,
  setFlightInfo,
  occcation,
  setOcccation,
  setSetTripOccasionDetails,
  customers,
  setDriverId,
  setShortDescription,
  handleSelectChange,
  handleAddSeat,
  seats,
  handleDecrement,
  handleIncrement,
  handleRemoveSeat,
  meetGreet,
  setMeetGreet,
  onMeetGreetChange,
  gratuityAmount,
  setGratuityAmount,
  setGratuity,
}) {
  return (
    <>
      <div className=" passenger-component mt-2">
        <div className="w-100">
          <small>Flight Information</small>
          <FlightInfoInput
            value={flightInfo}
            placeholder="Flight no. e.g. AA100"
            onChange={(val) => setFlightInfo(val)}
          />
        </div>
        <div className="w-100">
          <small>Trip Occasion(s)</small>
          <select
            className="form-select"
            value={occcation}
            onChange={(e) => setOcccation(e.target.value)}
          >
            <option>Airport Transfer</option>
            <option>Wedding</option>
            <option>Quinceanera/Birthday</option>
            <option>Homecoming/Prom</option>
            <option>Other</option>
          </select>
        </div>
        {occcation === "Other" ? (
          <div className="w-100">
            <small>Ocassions Details</small>
            <input
              type="text"
              placeholder="Occassion Details"
              className="form-control"
              onChange={(e) => setSetTripOccasionDetails(e.target.value)}
            />
          </div>
        ) : null}
        <div className="w-100">
          <small>Driver</small>
          <select
            className="form-select"
            onChange={(e) => setDriverId(e.target.value)}
          >
            <option>Select Later</option>
            {customers.map((res, i) => (
              <option value={res._id} key={i}>
                {res.firstName} {res.lastName}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="d-flex gap-2 mt-3">
        <div className="w-100">
          <small>Additional Info</small>
          <textarea
            className="form-control"
            onChange={(e) => setShortDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="w-100">
          <div className="pkp-containerz">
            <small>+ Add Seat</small>
            <div className="d-flex align-items-center">
              <select
                className="w-100 form-select"
                onChange={handleSelectChange}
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
                  height: "37px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  borderRadius: "5px",
                  background: "#343434",
                  color: "#d6d6d6",
                }}
                onClick={handleAddSeat}
              >
                +
              </div>
            </div>

            <ul style={{ margin: "0", padding: "0" }}>
              {seats.map((seat, index) => (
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
      </div>
      <div className=" passenger-component mt-3">
        <div className="w-100">
          <small>Meet & Greet</small>
          <select
            className="form-select"
            value={meetGreet}
            onChange={(e) => {
              if (onMeetGreetChange) {
                onMeetGreetChange(e.target.value);
              } else {
                setMeetGreet(e.target.value);
              }
            }}
          >
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div className="w-100">
          <small>Fuel Surcharge (%)</small>
          <input
            type="number"
            value={gratuityAmount}
            onChange={(e) => setGratuityAmount(e.target.value)}
            onBlur={(e) => setGratuity(e)}
            className="form-control"
          />
        </div>
      </div>
    </>
  );
}

export function PricingSummarySection({
  discount,
  setDiscount,
  discountType,
  setDiscountType,
  sumOfBaseRates,
  taxData,
  getTax,
  calculateDiscount,
  grandTotal,
  isSaveLoading,
  saveAction,
}) {
  return (
    <>
      <hr />
      <div className="d-flex">
        <div style={{ width: "250px" }}>
          <small>Discount ({discountType})</small>
          <Space.Compact>
            <Input
              type="number"
              value={discount}
              onChange={(e) => {
                if (
                  e.target.value === "" ||
                  e.target.value === undefined ||
                  e.target.value === null
                ) {
                  setDiscount(0);
                } else {
                  setDiscount(parseFloat(e.target.value));
                }
              }}
              onBlur={(e) => {
                if (
                  e.target.value === "" ||
                  e.target.value === undefined ||
                  e.target.value === null
                ) {
                  setDiscount(0);
                } else {
                  setDiscount(parseFloat(e.target.value));
                }
              }}
            />
            <Segmented
              value={discountType}
              options={[
                { value: "percentage", label: "%" },
                { value: "flat", label: "$" },
              ]}
              onChange={(val) => {
                setDiscountType(val);
              }}
            />
          </Space.Compact>
        </div>
      </div>
      <table>
        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>Sub Total</td>
          <td style={{ width: "250px", textAlign: "end" }}>
            ${sumOfBaseRates().toFixed(2)}
          </td>
        </tr>

        <tr className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>
            Tax ({taxData[0]?.value}%)
          </td>
          <td style={{ width: "250px", textAlign: "end" }}>
            ${getTax().toFixed(2)}
          </td>
        </tr>
        {discount > 0 && (
          <tr className="d-flex gap-2">
            <td style={{ width: "100%", textAlign: "end" }}>Discount</td>
            <td style={{ width: "250px", textAlign: "end" }}>
              ${calculateDiscount().toFixed(2)}
            </td>
          </tr>
        )}
        <div className="d-flex gap-2">
          <td style={{ width: "100%", textAlign: "end" }}>
            <strong>Grand Total</strong>
          </td>
          <td style={{ width: "250px", textAlign: "end" }}>
            <strong>${grandTotal().toFixed(0)}.00</strong>
          </td>
        </div>
      </table>
      <hr />
      <div className="text-end mt-2">
        <Button
          size="small"
          variant="contained"
          onClick={() => (isSaveLoading ? null : saveAction())}
        >
          {isSaveLoading ? "Please wait..." : "Proceed"}
        </Button>
      </div>
    </>
  );
}

export default {
  PassengerDetailsSection,
  FlightAndSeatsSection,
  PricingSummarySection,
};
