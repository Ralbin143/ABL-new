import AddIcon from '@mui/icons-material/Add';
import AppModal from '@/shared/ui/AppModal';
import { CircularProgress } from "@mui/material";
import { activeStepx } from '@/store/StepperSlice';
import { ToastContainer } from "react-toastify";
import { LoadingButton } from "@mui/lab";
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';
import dayjs from 'dayjs';
import "./bookdrive.css";
import useBookRide from '../hooks/useBookRide';

function BookRide() {
  const {
    appSettings,
    isTaxSuccess,
    dispatch,
    locations,
    canvasRef,
    signatureImage,
    previewOpen,
    previewImage,
    previewTitle,
    saveLoading,
    agree,
    setAgree,
    isModalOpen,
    showModal,
    handleOk,
    handleCancels,
    startDrawing,
    draw,
    endDrawing,
    getEventPosition,
    clearSignature,
    handleCancel,
    saveNewOrder,
    uploadDocument,
  } = useBookRide();

  const uploadButton = (
    <div>
      <AddIcon />
      <div
        style={{
          marginTop: 8,
        }}
      >
        Upload
      </div>
    </div>
  );

  return (
    isTaxSuccess && (
      <div
        className="container p-4"
        style={{
          background: "#181818",
          borderRadius: "10px",
          position: "relative",
        }}
      >
        <button
          style={{
            background: "rgb(63, 63, 63)",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
          }}
          className="mb-2"
          onClick={() => dispatch(activeStepx(1))}
        >
          Back
        </button>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <div className="agreementTextFont">
          <h3>TERMS OF SERVICE</h3>
          <h4>Rental Agreement</h4>
          <p>
            This Rental Agreement (the “Agreement”) is entered into on{" "}
            {dayjs(new Date()).format("MMMM DD, YYYY")}, by and between All
            Black Limo, a Washington limited liability company (“Vendor”), and
            the undersigned (“Customer”).
          </p>
          <strong style={{ fontSize: "18px" }}>1. Services : </strong>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong>Nature of Services:</strong> During the Term (as defined
              below), the Vendor agrees to provide the Customer with the rental
              of a passenger vehicle and chauffeur at the agreed-upon hourly
              rate confirmed at the time of booking.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>2. Cancellation: </strong>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong>⁠Cancellation Policy:</strong> The Customer may cancel up
              to 72 hours prior to the scheduled service without penalty.
            </li>
          </ul>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong> Late Cancellations:</strong>Cancellations made within 72
              hours of the scheduled service will result in forfeiture of the
              full booking amount.
            </li>
          </ul>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong>One-Way Trips: </strong>For one-way trips, cancellations
              must be made at least 24 hours prior to the scheduled service to
              avoid charges.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>3. Warranty: </strong>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong>Vehicle Condition:</strong> The Vendor warrants that the
              vehicle has received regular maintenance and is in safe, clean,
              and good operating condition.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong> Limitations: </strong>This warranty does not extend to
              unforeseen mechanical failures that may occur during service.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>4. Payment: </strong>
          <ul>
            <li style={{ listStyle: "none" }}>
              <strong>Charges: </strong> The Customer agrees to pay the Vendor
              the Final Total, which includes the base fuel surcharge, applicable
              taxes, gratuity, and any fuel surcharge.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong> Hourly Rates: </strong> Additional hours will be billed
              at the standard hourly rate of $85–$200, depending on the vehicle
              type.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>
            5. Protection of Vendor’s Property &amp; Safety.
          </strong>
          <ul>
            <li style={{ textAlign: "justify" }}>
              <strong>Damage and Cleaning Costs:</strong> The Customer is
              responsible for all damages or cleaning costs caused by themselves
              or their guests. This includes burns, spills, vomiting, broken
              items, scratches, stains, and damage to windows, seats, or
              mirrors.
            </li>
            <li>
              Charges will be billed to the card on file. If the card is
              declined, payment must be made within 7 days.
            </li>
            <li>
              Failure to pay may result in additional costs, including lost
              business revenue.
            </li>
            <li>
              {" "}
              <strong>Assumption of Risk: </strong> The Vendor is not
              responsible for lost, stolen, or damaged personal items, nor for
              delays caused by weather, traffic, accidents, or other unforeseen
              events (including acts of God, war, or government actions).
            </li>
            <li>
              <strong>Safety Guarantee:</strong> In the event of chauffeur
              negligence resulting in injury, Vendor’s commercial insurance
              covers up to $1,500,000. Coverage requires medical attention
              within 72 hours of the incident and a written claim submitted to
              the Vendor.
            </li>
            <li>Excessive Cleaning & Biohazards</li>
            <li> Excessive cleaning fee: minimum $500.00</li>
            <li> Biohazard cleanup (e.g., bodily fluids): minimum $1,250.00</li>
          </ul>
          <strong style={{ fontSize: "18px" }}>
            6. Rules &amp; Special Conditions:
          </strong>
          <ul>
            <li>
              <ul className="list-style-dash">
                <li>Prohibited Conduct:</li>
                <li> Alcohol consumption by minors</li>
                <li> Failure to wear seatbelts</li>
                <li> Use of illegal drugs, marijuana, or edibles</li>
                <li> Smoking or vaping of any substance</li>
                <li> Violent, unruly, or unsafe behavior</li>
                <li>
                  {" "}
                  Conduct that risks damage to the vehicle or interferes with
                  safe operation
                </li>
                <li>
                  {" "}
                  Right to Terminate: The Vendor reserves the right to end
                  service immediately, without refund, if these rules are
                  violated.
                </li>
              </ul>
            </li>
            <li style={{ textAlign: "justify" }}>
              <strong>Right to Terminate Service: </strong>
              The Vendor reserves the right to terminate service immediately,
              without refund, if any of the above rules are violated.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>
            Termination of Agreement.
          </strong>
          <ul>
            <li style={{ textAlign: "justify" }}>
              <b>Service Term:</b>
              The Vendor agrees to provide service on the Service Date stated in
              the booking confirmation, for transportation from{" "}
              {locations?.source} at the agreed-upon{" "}
              {locations?.rideType === "round-trip"
                ? "round trip"
                : locations?.rideType.split("-")[0]}{" "}
              rate.
            </li>
            <li style={{ textAlign: "justify" }}>
              <strong>Breach:</strong> If the Customer breaches this Agreement,
              the Vendor may terminate service immediately and seek
              reimbursement for legal fees, collection expenses, and any related
              lawsuit costs.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>
            ⁠Additional Terms of Service
          </strong>
          <ul>
            <li>
              Airport Pickups: Upon your flight’s arrival, our chauffeur will
              promptly contact you. If you do not receive a text message, please
              call us at 206-678-6542 or 253-342-8091 (emergency use only).
            </li>
            <li>
              Meet and Greet: Our chauffeur will meet you inside the baggage
              claim area, holding a sign with your name.
            </li>
            <li>
              Garage Pickup: Customers choosing garage pickup should meet the
              chauffeur on the third-floor parking garage near the purple
              elevator (follow signs for Taxi/Ground Transportation).
            </li>
            <li>Standby Policy:</li>
            <li>For airport pickups, a 1-hour standby period is included.</li>
            <li>
              For non-airport reservations, a 15-minute standby period is
              included.
            </li>
            <li>
              Exceeding standby time results in additional charges: $75 for
              Sedans and $95 for SUVs.
            </li>
            <li>
              Cancellations made within 24 hours of pickup will be charged the
              full fare.
            </li>
            <li>
              No-shows (failure to arrive within one hour of scheduled pickup)
              will be charged the full fare.
            </li>
            <li>
              For Limo and Sprinter reservations and all hourly bookings,
              cancellations made within 72 hours will be charged the full fare.
            </li>
            <li>
              Reservation changes made within 3 hours of pickup will incur a fee
              equal to the standby charge.
            </li>
            <li>
              By submitting payment, the Customer acknowledges and accepts these
              terms.
            </li>
            <li>
              Refunds: All refunds are subject to a 10% processing fee. Credits
              are valid for 90 days from the original booking date and are not
              eligible for cash refunds.
            </li>
          </ul>
          <strong style={{ fontSize: "18px" }}>General Provisions</strong>
          <ul>
            <li>
              Severability: If any part of this Agreement is held invalid, the
              remainder will continue in full force.
            </li>
            <li>
              Jurisdiction: This Agreement is governed by the laws of Washington
              State. Any legal disputes shall be filed in Pierce County District
              Court or Pierce County Superior Court.
            </li>
          </ul>
          <ul>
            <li style={{ listStyle: "none" }}>
              <b>IN WITNESS WHEREOF, </b>
              the parties have executed this Agreement as of the date written
              above.
            </li>
          </ul>
          <div>
            All Black Limo LLC
            <br />
            Date: {dayjs(new Date()).format("MMM D, YYYY")}
          </div>
        </div>
        <hr />
        <h4 style={{ marginTop: "30px", display: "none" }}>Customer</h4>
        <br />
        <div style={{ display: "none" }}>
          <div>Signature:</div>
          {!signatureImage && (
            <div
              style={{
                color: "blue !important",
                margin: "10px 0",
              }}
            >
              <div style={{ width: "200px" }}>
                <MyButtonSecondary title={"sign here"} onClick={showModal} />
              </div>
            </div>
          )}

          {signatureImage && (
            <>
              <div
                style={{
                  background: "#dcdcdc",
                  borderRadius: "5px",
                  width: "fit-content",
                }}
              >
                <img
                  src={signatureImage}
                  alt="Hand Signature"
                  style={{ width: "100px" }}
                />
              </div>
              <div>
                <div
                  size="small"
                  style={{ color: "red", marginBlock: "10px" }}
                  onClick={clearSignature}
                >
                  Clear Signature
                </div>
              </div>
            </>
          )}
        </div>
        <div className="mt-4" style={{ display: "none" }}>
          Driver's Licence /Valid Copy of your State ID:
        </div>
        <div style={{ display: "none" }}>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={async (e) => {
              const files = Array.from(e.target.files || []);
              await uploadDocument(files);
            }}
          />
          {uploadButton}
        </div>
        <div className="mt-5">
          <input
            type="checkbox"
            id="checkbox"
            onChange={() => {
              setAgree(!agree);
            }}
          />{" "}
          <label htmlFor="checkbox">
            {" "}
            I hereby agree to the terms and conditions outlined in the generated
            agreement.
          </label>
        </div>
        <div className=" mt-3 d-flex align-items-center gap-3">
          <LoadingButton
            loading={saveLoading}
            loadingIndicator={
              <CircularProgress
                color="inherit"
                style={{ color: "#fff" }}
                size={16}
              />
            }
            variant="contained"
            style={{
              width: "300px",
              height: "45px",
              background: agree ? "#262626" : `#${appSettings?.primaryColor}`,
              color: agree ? "#dcdcdc" : "black",
              textAlign: "center",
              fontSize: "16px",
              fontWeight: "bold",
            }}
            disabled={agree}
            onClick={() => saveNewOrder()}
          >
            {saveLoading ? (
              <CircularProgress
                style={{ color: "black", height: "25px", width: "25px" }}
              />
            ) : (
              "Pay Now"
            )}
          </LoadingButton>
        </div>
        <AppModal
          title="Signature"
          zIndex={999999}
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancels}
        >
          <div>
            <canvas
              style={{ border: "1px solid black", width: "100%" }}
              ref={canvasRef}
              width={400}
              height={300}
              onTouchStart={(e) => startDrawing(getEventPosition(e))}
              onTouchMove={(e) => draw(getEventPosition(e))}
              onTouchEnd={endDrawing}
              onMouseDown={(e) => startDrawing(getEventPosition(e))}
              onMouseMove={(e) => draw(getEventPosition(e))}
              onMouseUp={endDrawing}
            />
          </div>
        </AppModal>
        <AppModal
          zIndex={999999}
          open={previewOpen}
          title={previewTitle}
          footer={null}
          onCancel={handleCancel}
        >
          <img
            alt="example"
            style={{
              width: "100%",
            }}
            src={previewImage}
          />
        </AppModal>
      </div>
    )
  );
}

export default BookRide;
