import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import "react-phone-input-2/lib/style.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import "react-loading-skeleton/dist/skeleton.css";
import { useSelector } from "react-redux";
import { Spin } from "antd";
import ErrorBoundary from "../Components/ErrorBoundary";
import ProtectedRoute from "../Components/ProtectedRoute";
import { Sidebar, TopBar } from "../layouts";
import "../App.css";

const Dashboard = lazy(() =>
  import("../features/dashboard/pages").then((m) => ({ default: m.Dashboard }))
);
const Vehicles = lazy(() =>
  import("../features/vehicles/pages").then((m) => ({ default: m.Vehicles }))
);
const AddVehicle = lazy(() =>
  import("../features/vehicles/pages").then((m) => ({ default: m.AddVehicle }))
);
const UpdateVehicle = lazy(() =>
  import("../features/vehicles/pages").then((m) => ({
    default: m.UpdateVehicle,
  }))
);
const Categories = lazy(() => import("../Pages/Categories/Categories"));
const ViewTrip = lazy(() =>
  import("../features/trips/pages").then((m) => ({ default: m.ViewTrip }))
);
const Users = lazy(() =>
  import("../features/users/pages").then((m) => ({ default: m.Users }))
);
const AddTrip = lazy(() => import("../Pages/AddTrip/AddTrip"));
const AddUser = lazy(() =>
  import("../features/users/pages").then((m) => ({ default: m.AddUser }))
);
const UpdateUser = lazy(() =>
  import("../features/users/pages").then((m) => ({ default: m.UpdateUser }))
);
const TripAction = lazy(() => import("../Pages/AddTrip/TripAction"));
const NewPayment = lazy(() => import("../Pages/AddTrip/NewPayment"));
const TripSuccess = lazy(() => import("../Pages/AddTrip/TripSuccess"));
const UpdateTrip = lazy(() =>
  import("../features/trips/pages").then((m) => ({ default: m.UpdateTrip }))
);
const AllTrips = lazy(() =>
  import("../features/trips/pages").then((m) => ({ default: m.AllTrips }))
);
const Clients = lazy(() =>
  import("../features/clients/pages").then((m) => ({ default: m.Clients }))
);
const ViewClients = lazy(() =>
  import("../features/clients/pages").then((m) => ({ default: m.ViewClients }))
);
const PackagesPage = lazy(() => import("../Pages/Packages/Packages"));
const AddPackagePage = lazy(() => import("../Pages/Packages/AddPackagePage"));
const SettingsPage = lazy(() => import("../Pages/Settings/SettingsPage"));
const TaxPage = lazy(() => import("../Pages/Tax/TaxPage"));
const HomeSettings = lazy(() =>
  import("../Pages/home_settings/HomeSettings")
);
const TripsComponent = lazy(() =>
  import("../features/trips/pages").then((m) => ({ default: m.TripsComponent }))
);
const TripListViewPage = lazy(() =>
  import("../features/trips/pages").then((m) => ({
    default: m.TripListViewPage,
  }))
);
const TripListViewByStatusComponent = lazy(() =>
  import("../features/trips/pages").then((m) => ({
    default: m.TripListViewByStatusComponent,
  }))
);
const NewPackageTrip = lazy(() =>
  import("../features/trips/pages").then((m) => ({ default: m.NewPackageTrip }))
);
const ColorsPage = lazy(() => import("../Pages/Colors/ColorsPage"));
const HotelsPage = lazy(() => import("../Pages/hotels/Pages/HotelsPage"));
const HotelViewPage = lazy(() =>
  import("../Pages/hotels/Pages/HotelViewPage")
);
const StaffVIewPage = lazy(() =>
  import("../Pages/hotels/Pages/StaffVIewPage")
);
const NewAffliatedBooking = lazy(() =>
  import("../features/trips/pages").then((m) => ({
    default: m.NewAffliatedBooking,
  }))
);
const EventPage = lazy(() => import("../Pages/Events/EventPage"));
const NewMultiCityTrip = lazy(() =>
  import("../features/trips/pages").then((m) => ({
    default: m.NewMultiCityTrip,
  }))
);
const UrlsPage = lazy(() => import("../Pages/URLs/UrlsPage"));
const TripCostReportPage = lazy(() =>
  import("../Pages/Reports/TripCostReportPage")
);
const PartnersPage = lazy(() =>
  import("../features/partners/pages").then((m) => ({
    default: m.PartnersPage,
  }))
);
const PartnerViewPage = lazy(() =>
  import("../features/partners/pages").then((m) => ({
    default: m.PartnerViewPage,
  }))
);

function PageFallback() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: 240,
        width: "100%",
      }}
    >
      <Spin size="large" />
    </div>
  );
}

function App() {
  const { message } = useSelector((state) => state?.toast);

  if (message.toastStatus) {
    if (message.type === "success") {
      toast.success(message.message, {
        position: "top-right",
      });
    } else if (message.type === "info") {
      toast.info(message.message, {
        position: "top-right",
      });
    } else if (message.type === "error") {
      toast.error(message.message, {
        position: "top-right",
      });
    }
  }

  return (
    <ErrorBoundary>
      <ProtectedRoute>
        <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
          <Sidebar respon />

          <div className="w-100 d-flex flex-column">
            <TopBar />
            <main className="w-100">
              <ToastContainer />
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/trip/:id" element={<TripsComponent />} />
                  <Route
                    path="/trips/pending"
                    element={<TripListViewByStatusComponent />}
                  />
                  <Route
                    path="/trips/enroute"
                    element={<TripListViewByStatusComponent />}
                  />
                  <Route
                    path="/trips/arrival"
                    element={<TripListViewByStatusComponent />}
                  />
                  <Route
                    path="/trips/onboard"
                    element={<TripListViewByStatusComponent />}
                  />
                  <Route
                    path="/trips/complete"
                    element={<TripListViewByStatusComponent />}
                  />
                  <Route path="/chauffeurs" element={<Users />} />
                  <Route path="/users" element={<Clients />} />
                  <Route path="/view-user/:id" element={<ViewClients />} />
                  <Route path="/add_driver" element={<AddUser />} />
                  <Route path="/update_driver/:id" element={<UpdateUser />} />
                  <Route path="/Categories" element={<Categories />} />
                  <Route path="/vehicles" element={<Vehicles />} />
                  <Route path="/add_vehicle" element={<AddVehicle />} />
                  <Route
                    path="/Update_Vehicle/:id"
                    element={<UpdateVehicle />}
                  />
                  <Route path="/trips" element={<TripListViewPage />} />
                  <Route path="/new_trips" element={<AllTrips />} />
                  <Route path="/new_trip_package" element={<NewPackageTrip />} />
                  <Route
                    path="/multi_city_trip"
                    element={<NewMultiCityTrip />}
                  />
                  <Route path="/View_Trip/:id" element={<ViewTrip />} />
                  <Route path="/Add_Trip" element={<AddTrip />} />
                  <Route path="/Review_Trip" element={<TripAction />} />
                  <Route path="/Trip_Payment" element={<NewPayment />} />
                  <Route path="/Trip_Success" element={<TripSuccess />} />
                  <Route path="/Trip_Action/:id" element={<UpdateTrip />} />
                  <Route path="/view-trip/:id" element={<ViewTrip />} />
                  <Route path="/packages" element={<PackagesPage />} />
                  <Route
                    path="/packages/add_package"
                    element={<AddPackagePage />}
                  />
                  <Route path="/packages/:id" element={<AddPackagePage />} />
                  <Route path="/event-settings" element={<EventPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/tax" element={<TaxPage />} />
                  <Route path="/home-setting" element={<HomeSettings />} />
                  <Route path="/app-settings" element={<ColorsPage />} />
                  <Route path="/hotels" element={<HotelsPage />} />
                  <Route path="/hotels/:id" element={<HotelViewPage />} />
                  <Route
                    path="/view-hotel-staff/:id"
                    element={<StaffVIewPage />}
                  />
                  <Route
                    path="/new_affliated_booking"
                    element={<NewAffliatedBooking />}
                  />
                  <Route path="/urls" element={<UrlsPage />} />
                  <Route
                    path="/trip-cost-report"
                    element={<TripCostReportPage />}
                  />
                  <Route path="/partners" element={<PartnersPage />} />
                  <Route path="/partners/:id" element={<PartnerViewPage />} />
                  <Route path="/companies" element={<PartnersPage />} />
                  <Route path="/companies/:id" element={<PartnerViewPage />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </div>
      </ProtectedRoute>
    </ErrorBoundary>
  );
}

export default App;
