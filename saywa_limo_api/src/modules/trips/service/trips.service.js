// Trip controllers — lazy getters avoid loading OldTrips model alongside Trips.
module.exports = {
  get Trips() {
    return require("../../../../controllers/trips/Trips");
  },
  get OldTrips() {
    return require("../../../../controllers/trips/OldTrips");
  },
  get AdminTripsController() {
    return require("../../../../controllers/trips/AdminTripsController");
  },
  get AdminSingleTripsController() {
    return require("../../../../controllers/trips/AdminSingleTripsController");
  },
  get UnAssignedTripSubController() {
    return require("../../../../controllers/trips/UnAssignedTripSubController");
  },
  get AdminDashboardItemsController() {
    return require("../../../../controllers/trips/AdminDashboardItemsController");
  },
  get NewAdminTripController() {
    return require("../../../../controllers/trips/NewAdminTripController");
  },
};
