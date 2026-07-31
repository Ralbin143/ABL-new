import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useJsApiLoader } from "@react-google-maps/api";
import Counts from "@/features/booking/components/home/Counts";
import CTA from "@/features/booking/components/home/CTA";
import NewBookingForm from "./NewBookingForm";
import { wayPoints } from "@/store/WaypointSlice";
import { getEnv } from "@/shared/lib/env";

const libraries = ["places"];

function Home() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: getEnv("GOOGLE_MAPS_API_KEY"),
    libraries,
  });

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(wayPoints([]));
  }, [dispatch]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  const bannerImageBgContainer = {
    backgroundImage: `url("https://saywalimo.techsanglobal.com/01.jpg")`,
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="banner-image-containerx" style={bannerImageBgContainer}>
        <div
          style={{ paddingTop: "130px", zIndex: 9999999 }}
          className="container"
        >
          <NewBookingForm />
        </div>
      </div>
      <div className="continer"></div>
      <div style={{ background: "black", color: "#DCDCDC" }}>
        <div className="container xcvsdfsdfsdfsdfs">
          <div style={{ height: "40px" }} />
          <Counts />
          <div style={{ height: "40px" }} />
        </div>
        <CTA />
      </div>
    </div>
  );
}

export default Home;
