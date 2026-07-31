import { useDispatch } from "react-redux";
import TripViewMainContainer from "../components/trip_view_page/TripViewMainContainer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { singleOrder } from '@/store/orders/SingleOrderSlice';
import { useSelector } from "react-redux";
import TripDetailsContainer from "../components/trip_view_page/TripDetailsContainer";
import TripDetailsVehicleDetailsContainer from "../components/trip_view_page/TripDetailsVehicleDetailsContainer";
import TripDetailsPaymentContainer from "../components/trip_view_page/TripDetailsPaymentContainer";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import TripDetailsSkeleton from "../components/trip_view_page/TripDetailsSkeleton";

function TripViewPage() {
  const dispatch = useDispatch();
  const params = useParams();
  const { isLoading } = useSelector((state) => state?.singleOrder);
  const [downloadLoading, setDownloadLoading] = useState(false);

  useEffect(() => {
    const data = {
      id: params.id,
    };
    dispatch(singleOrder(data));
  }, []);

  const downloadInvoice = async (data) => {
    setDownloadLoading(true);
    try {
      const response = await axios({
        url: `${process.env.REACT_APP_BASE_URL}/api/trip/download-invoice`,
        method: "POST",
        data: { id: params.id },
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
    <div className="container mt-5">
      <div className="d-flex justify-content-between">
        <div
          style={{
            background: "rgb(63, 63, 63)",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => {
            window.history.back();
          }}
        >
          Back
        </div>

        <div
          style={{
            background: "rgb(63, 63, 63)",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => !downloadLoading && downloadInvoice()}
        >
          {downloadLoading ? (
            <div className="d-flex gap-2 align-items-center">
              <CircularProgress size={12} style={{ color: "grey" }} />
              <div style={{ color: "grey" }}>Downloading....</div>
            </div>
          ) : (
            "Download Invoice"
          )}
        </div>
      </div>
      {isLoading ? (
        <TripDetailsSkeleton />
      ) : (
        <div>
          <TripViewMainContainer />
          <TripDetailsVehicleDetailsContainer />
          <TripDetailsContainer />
          <TripDetailsPaymentContainer />
        </div>
      )}
    </div>
  );
}

export default TripViewPage;
