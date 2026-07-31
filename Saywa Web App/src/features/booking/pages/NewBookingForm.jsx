import { useEffect } from "react";
import { useSelector } from "react-redux";
import OnewayTripContainer from '../components/OnewayTripContainer';
import MultiCityContainer from '../components/MultiCityContainer';
import HourlyContainer from '../components/HourlyContainer';
import PackageContainer from '../components/PackageContainer';
import { TbClockHour4 } from "react-icons/tb";
import { MdTour } from "react-icons/md";
import { FaCity } from "react-icons/fa";
import { FaRoute } from "react-icons/fa";
import "../components/home/bookingform.css";
import { useDispatch } from "react-redux";
import { setBookingFormTab } from '@/store/appSettings/AppSettingsSlice';
import { wayPoints } from '@/store/WaypointSlice';

function NewBookingForm() {
  const dispatch = useDispatch();

  const { bookingFormTab, appSettings } = useSelector(
    (state) => state?.appSettings
  );

  const tabs = [
    "oneway-trip",
    "multi-city-trip",
    "hourly-trip",
    "package-trip",
  ];

  useEffect(() => {
    const data = JSON.parse(sessionStorage.getItem("locationData"));

    if (data) {
      dispatch(setBookingFormTab(data?.rideType));
    } else {
    }
  }, []);

  return (
    <div className="container">
      <div
        style={{
          background: "black",
          color: "white",
          borderRadius: "20px",
          padding: "20px",
          maxWidth: "600px",
        }}
      >
        <div className="d-flex flex-wrap justify-content-center gap-5 align-items-center p-3">
          {tabs.map((res, i) => (
            <div
              key={i}
              className="d-flex flex-column justify-content-center align-items-center"
              style={{
                cursor: "pointer",
                height: "40px",
                borderBottom:
                  bookingFormTab === res
                    ? `2px solid #${appSettings?.secondaryColor}`
                    : "",
                fontWeight: bookingFormTab === res ? "700" : "400",
                color:
                  bookingFormTab === res
                    ? `#${appSettings?.secondaryColor}`
                    : "white",
              }}
              onClick={() => {
                const locationData = {
                  rideType: res,
                };
                sessionStorage.setItem(
                  "locationData",
                  JSON.stringify(locationData)
                );
                dispatch(setBookingFormTab(res));
                dispatch(wayPoints([]));
                sessionStorage.removeItem("waypoints");
              }}
            >
              {res === "oneway-trip" ? (
                <FaRoute />
              ) : res === "multi-city-trip" ? (
                <FaCity />
              ) : res === "hourly-trip" ? (
                <TbClockHour4 />
              ) : (
                <MdTour />
              )}
              <div>
                {res === "oneway-trip" || res === "round-trip"
                  ? "Oneway"
                  : res === "multi-city-trip"
                  ? "Multicity"
                  : res === "hourly-trip"
                  ? "Hourly"
                  : "Package"}
              </div>
            </div>
          ))}
        </div>
        <hr style={{ margin: "0", color: "grey" }} />

        <div>
          {bookingFormTab === "oneway-trip" ||
          bookingFormTab === "round-trip" ? (
            <OnewayTripContainer />
          ) : bookingFormTab === "multi-city-trip" ? (
            <MultiCityContainer />
          ) : bookingFormTab === "hourly-trip" ? (
            <HourlyContainer />
          ) : bookingFormTab === "package-trip" ? (
            <PackageContainer />
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default NewBookingForm;
