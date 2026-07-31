import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "@/shared/ui/footer/Footer";
import Header from "@/shared/ui/header/Header";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAppSettingsSliceItem } from "@/store/appSettings/AppSettingsSlice";
import { getTaxSliceItem } from "@/store/tax/TaxSlice";
import {
  Home,
  Reservation,
  Success,
  NewPayment,
  Payment,
  ReferAndEarn,
  Packages as PackagesPage,
  Package_ViewPage,
} from "@/features/booking";
import { ProfilePage } from "@/features/profile";
import { MainRidesList, TripViewPage } from "@/features/rides";

function App() {
  const dispatch = useDispatch();
  const location = useLocation();

  const [hideSticky, setHideSticky] = useState(false);
  const footerRef = useRef(null);

  const { activeStep } = useSelector((state) => state?.activeStep);

  useEffect(() => {
    dispatch(getAppSettingsSliceItem());
    dispatch(getTaxSliceItem());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (footerRef.current) {
        const footerRect = footerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        setHideSticky(footerRect.top <= windowHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  const scrollToFooterTop = () => {
    if (footerRef.current) {
      const footerTop = footerRef.current.offsetTop;
      window.scrollTo({
        top: footerTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          zIndex: 3,
          width: "100%",
          backgroundImage:
            "linear-gradient(180deg, #000000 0%, #000000bd 30%, transparent)",
        }}
      >
        <Header />
      </div>
      <div style={{ height: location.pathname == "/" ? 0 : "120px" }} />
      <div style={{ minHeight: "60vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/success" element={<Success />} />
          <Route path="/make-payment/:id" element={<NewPayment />} />
          <Route path="/payment/:id/:tripid" element={<Payment />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/package/:id" element={<Package_ViewPage />} />
          <Route path="/refer_and_earn" element={<ReferAndEarn />} />

          <Route
            path="/Profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rides"
            element={
              <ProtectedRoute>
                <MainRidesList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rides/:id"
            element={
              <ProtectedRoute>
                <TripViewPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
      <div ref={footerRef}>
        <Footer />
      </div>
      {location.pathname === "/reservation" &&
        activeStep === 2 &&
        !hideSticky && (
          <div
            style={{
              position: "sticky",
              bottom: 0,
              left: 0,
              zIndex: 9999999,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              onClick={scrollToFooterTop}
              style={{
                cursor: "pointer",
                padding: "10px 20px",
                borderRadius: "10px",
                background: "black",
                color: "white",
              }}
            >
              Skip To Bottom
            </div>
          </div>
        )}
    </div>
  );
}

export default App;
