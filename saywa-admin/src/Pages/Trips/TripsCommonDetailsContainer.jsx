import { Button } from "antd";
import axios from "axios";
import moment from "moment";
import { useState } from "react";
import { useSelector } from "react-redux";
import { SEND_INVOICE_URL, SEND_PAYMENT } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";
import { toastMessage } from "../../store/toast";
import { ToastContainer, toast } from "react-toastify";

function TripsCommonDetailsContainer() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const [paymentLinkLoading, setPaymentLinkLoading] = useState(false);
  const [isInvoiceDownloading, setIsInvoiceDownloading] = useState(false);
  const [isInvoiceSending, setIsInvoiceSending] = useState(false);

  const sendPaymentLink = async () => {
    setPaymentLinkLoading(true);
    try {
      const tripDataz = {
        id: tripData[0]?._id,
      };
      const response = await instance.post(SEND_PAYMENT, tripDataz);
      toast.success("Payment link sent successfully!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setPaymentLinkLoading(false);
    } catch (error) {
      setPaymentLinkLoading(false);
    }
  };

  const downloadInvoice = async () => {
    setIsInvoiceDownloading(true);

    try {
      const response = await axios({
        url: `${import.meta.env.VITE_APP_BASE_URL}/api/trip/download-invoice`,
        method: "POST",
        data: { id: tripData[0]?._id },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "invoice.pdf");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setIsInvoiceDownloading(false);
    } catch (error) {
      console.error("Error downloading file:", error);
      setIsInvoiceDownloading(false);
    }
  };

  const sendInvoice = async () => {
    setIsInvoiceSending(true);
    try {
      const tripDataz = {
        id: tripData[0]?._id,
      };
      const response = await instance.post(SEND_INVOICE_URL, tripDataz);
      console.log(response.data);

      toast.success("Invoice sent successfully!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } catch (error) {
      console.log(error);
    }
    setIsInvoiceSending(false);
  };

  return (
    <div className="main-containers">
      {" "}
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
      <div
        style={{ fontWeight: "600", fontSize: "18px" }}
        className=" d-flex flex-column flex-md-row gap-3 justify-content-between"
      >
        <div>Additional Details</div>

        <div className=" d-flex  gap-3 ">
          <Button onClick={sendPaymentLink} loading={paymentLinkLoading}>
            Send Payment Link
          </Button>
          <Button
            loading={isInvoiceSending}
            onClick={() => {
              sendInvoice();
            }}
          >
            Send Invoice
          </Button>
          <Button
            loading={isInvoiceDownloading}
            onClick={() => downloadInvoice()}
          >
            Download Invoice
          </Button>
        </div>
      </div>
      <hr />
      <div>
        {tripData[0]?.additionalPassengerDetails && (
          <div>
            <div>Contact person</div>
            <div className="d-flex flex-wrap gap-3">
              <div>
                <small>Name</small>
                <div>
                  {tripData[0]?.additionalPassengerDetails[0]?.passengerName}
                </div>
              </div>
              <div>
                <small>Contact No</small>
                <div>
                  +
                  {
                    tripData[0]?.additionalPassengerDetails[0]
                      ?.passengerContactNo
                  }
                </div>
              </div>
            </div>
            <hr />
          </div>
        )}
      </div>
      <div className="d-flex gap-3 justify-content-between mb-3">
        <div>
          <small>Payment Status</small>
          <div
            className="d-flex gap-2"
            style={{
              color: tripData[0]?.tripNo === "Paid" ? "red" : "green",
              fontWeight: "bold",
            }}
          >
            <div>{isLoading ? "-----" : tripData[0]?.paymentStatus}</div>
          </div>
        </div>
        <div>
          <small>Trip #</small>
          <div>{isLoading ? "-----" : tripData[0]?.tripNo}</div>
        </div>
        <div>
          <small>Trip Created on</small>
          <div>
            {isLoading
              ? "-----"
              : moment(tripData[0]?.createdAt).format("MM-DD-YYYY, hh:mm a")}
          </div>
        </div>
        {/* <div className="text-end">
          <small>Status</small>
          <div>{isLoading ? "-----" : tripData[0]?.tripStatus}</div>
        </div> */}
      </div>
      <div className="d-flex gap-3 justify-content-between">
        <div className="d-flex flex-column">
          <small>Trip Occassion</small>
          <div style={{ fontWeight: "500" }}>
            {isLoading
              ? "-----"
              : tripData[0]?.tripOccasion === "Other"
              ? tripData[0]?.tripOccasionDetails
              : tripData[0]?.tripOccasion}
          </div>
        </div>
        <div className="d-flex flex-column">
          <small>No Of Passengers</small>
          <div style={{ fontWeight: "500" }}>
            {isLoading ? "-----" : tripData[0]?.noOfPassengers}
          </div>
        </div>
        <div className="d-flex flex-column">
          <small>Carry On</small>
          <div style={{ fontWeight: "500" }}>
            {isLoading ? "-----" : tripData[0]?.carryOnBagsCount}
          </div>
        </div>
        <div className="d-flex flex-column">
          <small>Checked</small>
          <div style={{ fontWeight: "500" }}>
            {isLoading ? "-----" : tripData[0]?.checkedBagCount}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripsCommonDetailsContainer;
