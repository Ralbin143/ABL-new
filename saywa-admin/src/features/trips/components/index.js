/**
 * Trips feature components.
 *
 * TripPassenger pieces live here; the orchestrator still lives at:
 *   src/Components/new_trip_components/TripPassengerComponent.jsx
 */

export { default as UpdateTripFlightInfoContainer } from "../../../Pages/Trips/UpdateTripFlightInfoContainer";
/** Thin alias for FlightTracker extraction. */
export { default as FlightTracker } from "../../../Pages/Trips/UpdateTripFlightInfoContainer";

export {
  PassengerDetailsSection,
  FlightAndSeatsSection,
  PricingSummarySection,
} from "./TripPassengerFormSections";
