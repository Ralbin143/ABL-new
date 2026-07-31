# Trips components — planned splits

`TripPassengerComponent` and other large trip UI pieces remain in
`src/Components/new_trip_components/` for now.

## Future extraction targets

| Current path | Suggested feature path |
|---|---|
| `Components/new_trip_components/TripPassengerComponent.jsx` | `features/trips/components/TripPassenger/` |
| `Components/new_trip_components/TripCustomerComponent.jsx` | `features/trips/components/TripCustomer/` |
| `Pages/Trips/UpdateTripFlightInfoContainer.jsx` | `features/trips/components/FlightTracker/` (thin re-export already available) |

## Available now

```js
import { FlightTracker } from "../../features/trips/components";
// alias of UpdateTripFlightInfoContainer
```

Do not move business logic until consumers are updated and tests/build stay green.
