import dayjs from 'dayjs';
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { cancelOrder, getOrder } from '@/store/orders/OrderSlice';
import Cookies from "js-cookie";
import "./orders.css";
import { Button, Skeleton } from "@mui/material";
import { FaReceipt } from "react-icons/fa";
import { useSelector } from "react-redux";
import AppModal from '@/shared/ui/AppModal';
import axios from "axios";
import { LoadingButton } from "@mui/lab";
import { BiTrip } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';

function OrderComponent() {
  const { isLoading, orders } = useSelector((state) => state?.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pageCount, setPageCount] = useState(5);
  const [noOfBookingCount, setNoOfBookingCount] = useState();

  const [show, setShow] = useState(false);
  const [tripData, setTripData] = useState("");
  const [Gratuity, setGratuity] = useState("");
  const [extraDistance, setExtraDistance] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = (item) => {
    if (item) {
      setTripData(item);
      if (parseInt(item.totalKms) > parseInt(item.vehicle[0].baseDistance)) {
        setExtraDistance(
          (parseInt(item.totalKms) - parseInt(item.vehicle[0].baseDistance)) *
            parseInt(item.vehicle[0].pricePerUnitDistance)
        );

        setGratuity(
          parseInt(item.vehicle[0].basePrice) +
            (item.nightCharge ? parseInt(item.nightCharge) : 0) +
            (parseInt(item.totalKms) - parseInt(item.vehicle[0].baseDistance)) *
              parseInt(item.vehicle[0].pricePerUnitDistance)
        );
      } else {
        setExtraDistance(0);
        setGratuity(
          parseInt(item.vehicle[0].basePrice) +
            (item.nightCharge ? parseInt(item.nightCharge) : 0)
        );
      }
    }

    setShow(true);
  };

  const cid = JSON.parse(Cookies.get("udtl")).uid;

  const cancelOrders = (res) => {
    const data = {
      _id: cid,
      email: res.customerData[0].email,
      paymentReference: res.paymentReference,
      id: res._id,
      paymentRefNo: res.paymentId,
      cancelationAmount:
        parseFloat(res.totalAmount) - parseFloat(res.totalAmount) * 0.1,
    };
    dispatch(cancelOrder(data));
  };
  useEffect(() => {
    setNoOfBookingCount(orders?.count - orders?.data?.length);
  }, [orders?.count, orders?.data?.length]);

  const loadMoreAction = () => {
    // setNoOfBookingCount((noOfBookingCount-orders?.data?.length)>0?noOfBookingCount-orders?.data?.length:0)

    setPageCount(pageCount + 5);
    const data = {
      _id: cid,
      pageCount: pageCount + 10,
    };
    dispatch(getOrder(data));
  };
  useEffect(() => {
    const data = {
      _id: cid,
      pageCount: 5,
    };
    dispatch(getOrder(data));
    // eslint-disable-next-line
  }, []);

  const [downloadLoading, setDownloadLoading] = useState(false);
  const downloadInvoice = async (data) => {
    setDownloadLoading(true);
    try {
      const response = await axios({
        url: `${process.env.REACT_APP_BASE_URL}/api/trip/download-invoice`,
        method: "POST",
        data: { data },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "invoice.pdf");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setDownloadLoading(false);
    } catch (error) {
      console.error("Error downloading file:", error);
      setDownloadLoading(false);
    }
  };

  return (
    <div>
      {isLoading ? (
        <div className="d-flex flex-column gap-0">
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
          <Skeleton
            width="100%"
            height="100px"
            style={{ margin: 0, padding: 0 }}
          />
        </div>
      ) : orders?.data?.length === 0 ? (
        <div className="d-flex flex-column justify-content-center align-items-center">
          <BiTrip size={50} />
          <div className="mt-2">No Trips Found!</div>
        </div>
      ) : (
        <div className="fadeIn">
          {orders?.data?.map((res, i) => (
            <div
              className="order-order-card order-order-boxx"
              style={{ cursor: "pointer" }}
              key={i}
              onClick={() => {
                navigate(res?._id);
              }}
              // onClick={() => {
              //   handleShow(res);
              // }}
            >
              <div className="d-flex  flex-sm-row flex-column-reverse gap-2 justify-content-between  pt-2 pb-3">
                <div>
                  <div className="d-flex gap-2 align-items-end">
                    <div style={{ fontSize: "12px", fontWeight: "400" }}>
                      Trip #
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "400" }}>
                      {res.tripNo}
                    </div>
                  </div>
                  <div className="gap-2 order-place-container">
                    <div style={{ fontSize: "18px", fontWeight: "700" }}>
                      {res?.tripdata[0]?.source}
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: "700" }}>
                      - {res?.tripdata[0]?.destination}
                    </div>
                  </div>
                </div>

                <div>
                  <div
                    style={{ fontSize: "12px", textTransform: "uppercase" }}
                  ></div>
                  <div style={{ fontSize: "12px" }}>
                    Created on :{" "}
                    {dayjs(res?.createdAt).format("MM-DD-YYYY, hh:mm A")}
                  </div>
                </div>
              </div>
              <div className="order-ticket-border mt-2 mb-2">
                {res.tripStatus}
              </div>
              <div className=" pt-2 pb-3 order-place-container justify-content-between">
                <div>
                  <div style={{ fontSize: "12px", textTransform: "uppercase" }}>
                    Ride Type
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: "700" }}>
                    {res.rideType
                      .split("-")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </div>
                </div>
                {res.rideType === "package-trip" ? (
                  <div>
                    <div
                      style={{ fontSize: "12px", textTransform: "uppercase" }}
                    >
                      PACKAGE
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: "700" }}>
                      {res?.packageName}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div
                      style={{ fontSize: "12px", textTransform: "uppercase" }}
                    >
                      VEHICLE
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: "700" }}>
                      {res.vehicle[0]?.vehicleName}
                    </div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: "12px", textTransform: "uppercase" }}>
                    DRIVER
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: "700" }}>
                    {res?.drivers[0]?.firstName} {res?.drivers[0]?.lastName}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", textTransform: "uppercase" }}>
                    Total Amount
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: "700" }}>
                    {`$ ${res.grandTotal}`}
                  </div>
                </div>
                <div style={{ height: "10px" }}>
                  <MyButtonSecondary title={"View Trip"} />
                </div>
              </div>
            </div>
          ))}
          {noOfBookingCount > 0 ? (
            orders?.data?.length >= 5 ? (
              <div className="text-center" onClick={() => loadMoreAction()}>
                <Button
                  variant="contained"
                  style={{ color: "white", background: "black" }}
                >
                  Load More
                </Button>
              </div>
            ) : null
          ) : null}
        </div>
      )}
      <AppModal
        open={show}
        onCancel={handleClose}
        title="Trip receipt"
        footer={
          <>
            <LoadingButton
              loading={downloadLoading}
              loadingIndicator={<div>Downloading...</div>}
              variant="contained"
              style={{ background: downloadLoading ? "grey" : "black" }}
              startIcon={<FaReceipt />}
              onClick={() => downloadInvoice(tripData)}
            >
              Download Invoice
            </LoadingButton>
            <Button
              variant="outlined"
              style={{
                color: "black",
                background: "white",
                border: "1px solid black",
              }}
              onClick={handleClose}
            >
              Close
            </Button>
          </>
        }
      >
        <div style={{ border: "1px solid #e5bb73", color: "black", padding: 8 }}>
          {tripData ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div>
                <label style={{ fontWeight: "600" }}>
                  {tripData.customerName}
                </label>
                <br></br>
                <label>
                  {tripData.rideType
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </label>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  margin: "1.5rem 0",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <label>Base Fee</label>
                  <label>
                    $ {parseFloat(tripData.vehicle[0].basePrice).toFixed(2)}
                  </label>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <label>Prime Time Fee</label>
                  <label>
                    ${" "}
                    {tripData.nightCharge
                      ? parseFloat(tripData.nightCharge).toFixed(2)
                      : "0.00"}
                  </label>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <label>Fuel Surcharge</label>
                  <label>
                    ${" "}
                    {Math.round(
                      (Gratuity * tripData.gratuityAmount) / 100
                    ).toFixed(2)}
                  </label>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <label>Mileage Fee</label>
                  <label>$ {parseFloat(extraDistance).toFixed(2)}</label>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <label>Discount</label>
                  <label>
                    ${" "}
                    {tripData.discount
                      ? Math.round(tripData.discount).toFixed(2)
                      : 0}
                  </label>
                </div>
                <hr></hr>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    margin: "1.5rem 0",
                  }}
                >
                  <label>Total Amount</label>
                  <label style={{ fontWeight: "600" }}>
                    $ {parseFloat(tripData.grandTotal).toFixed(2)}
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label>No Data</label>
            </div>
          )}
        </div>
      </AppModal>
    </div>
  );
}

export default OrderComponent;
