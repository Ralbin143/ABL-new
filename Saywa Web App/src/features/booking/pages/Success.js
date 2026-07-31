import { Button } from "@mui/material";
import React, { useEffect } from "react";
import successImage from '@/images/success-icon.png';
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import { useDispatch } from "react-redux";
import { resetWayPoints } from '@/store/WaypointSlice';
import { useNavigate } from "react-router-dom";
function Success() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const dd = sessionStorage.getItem("locationData");
    // if (!dd) {
    //   navigate("/");
    //   return;
    // }

    if (typeof window.gtag !== "undefined") {
      window.gtag("event", "conversion", {
        send_to: "AW-691357836/uFOGCOOXxYkYEIyR1ckC",
        // send_to: "G-GTGE7CJE17/uFOGCOOXxYkYEIyR1ckC",
      });
      console.log("Conversion event sent to Google Ads");
    } else {
      console.warn("gtag not found — make sure Google Analytics is loaded.");
    }
    sessionStorage.clear();
    dispatch(resetWayPoints);
  }, []);

  return (
    <div className="container p-5 mt-5" style={{ minHeight: "43vh" }}>
      <div
        className="text-center"
        style={
          {
            // position: "absolute",
            // top: "30%",
            // left: "50%",
            // transform: "translate(-50%,-50%)",
          }
        }
      >
        <img src={successImage} alt="" style={{ width: "100px" }} />
        <div className="mt-4">
          Thank you for providing your booking details. We will be in contact
          with you shortly.
        </div>
        <div>
          For real-time updates, please refer to the "Account" section to track
          your ride information.
        </div>
        <div className=" d-flex flex-column gap-2 mt-4 w-100 justify-content-center align-items-center">
          <a href="/rides" style={{ width: "300px" }}>
            <MyButtonMain
              title={"View Trips"}
              onClick={() => sessionStorage.setItem("ordertabindex", 1)}
            />
          </a>

          <div onClick={() => (window.location.href = "/")} className="mt-2">
            Back to home
          </div>
        </div>
      </div>
    </div>
  );
}

export default Success;
