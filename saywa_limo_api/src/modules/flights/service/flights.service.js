const { fetchAviationFlights } = require("../../../infrastructure/aviationstack");
const logger = require("../../../common/logger");

const formatTime = (iso) => {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso).slice(11, 16) || iso;
    return d.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

const extractFlightIata = (raw = "") => {
  const text = String(raw || "").trim();
  if (!text) return "";
  const match =
    text.toUpperCase().match(/\b([A-Z]{2})\s*(\d{1,4}[A-Z]?)\b/) ||
    text.toUpperCase().match(/\b([A-Z]{3})\s*(\d{1,4})\b/);
  if (match) return `${match[1]}${match[2]}`;
  const cleaned = text.replace(/\s+/g, "").toUpperCase();
  if (/^[A-Z]{2}\d{1,4}[A-Z]?$/.test(cleaned)) return cleaned;
  return cleaned.slice(0, 8);
};

const formatFlightLabel = (flight) => {
  const iata = flight?.flight?.iata || flight?.flight?.icao || "";
  const airline = flight?.airline?.name || flight?.airline?.iata || "";
  const depCode = flight?.departure?.iata || "";
  const arrCode = flight?.arrival?.iata || "";
  const depTime = formatTime(
    flight?.departure?.estimated || flight?.departure?.scheduled
  );
  const arrTime = formatTime(
    flight?.arrival?.estimated || flight?.arrival?.scheduled
  );
  const status = flight?.flight_status || "";
  const code = iata || `${airline} ${flight?.flight?.number || ""}`.trim();
  const route = `${depCode || "—"} → ${arrCode || "—"}`;
  const times = [depTime && `Dep ${depTime}`, arrTime && `Arr ${arrTime}`]
    .filter(Boolean)
    .join(" · ");
  return [code, airline, route, times, status && `Status: ${status}`]
    .filter(Boolean)
    .join(" · ");
};

const mapFlightDetails = (flight) => {
  const flightIata =
    flight?.flight?.iata ||
    (flight?.airline?.iata && flight?.flight?.number
      ? `${flight.airline.iata}${flight.flight.number}`
      : "") ||
    "";
  return {
    label: formatFlightLabel(flight),
    value: flightIata,
    flight_date: flight?.flight_date || "",
    flight_iata: flightIata,
    flight_icao: flight?.flight?.icao || "",
    flight_number: flight?.flight?.number || "",
    airline: flight?.airline?.name || "",
    airline_iata: flight?.airline?.iata || "",
    status: flight?.flight_status || "unknown",
    departure: {
      airport: flight?.departure?.airport || "",
      iata: flight?.departure?.iata || "",
      timezone: flight?.departure?.timezone || "",
      scheduled: flight?.departure?.scheduled || "",
      estimated: flight?.departure?.estimated || "",
      actual: flight?.departure?.actual || "",
      delay: flight?.departure?.delay ?? null,
      terminal: flight?.departure?.terminal || "",
      gate: flight?.departure?.gate || "",
      scheduled_display: formatTime(
        flight?.departure?.estimated ||
          flight?.departure?.actual ||
          flight?.departure?.scheduled
      ),
    },
    arrival: {
      airport: flight?.arrival?.airport || "",
      iata: flight?.arrival?.iata || "",
      timezone: flight?.arrival?.timezone || "",
      scheduled: flight?.arrival?.scheduled || "",
      estimated: flight?.arrival?.estimated || "",
      actual: flight?.arrival?.actual || "",
      delay: flight?.arrival?.delay ?? null,
      terminal: flight?.arrival?.terminal || "",
      gate: flight?.arrival?.gate || "",
      baggage: flight?.arrival?.baggage || "",
      scheduled_display: formatTime(
        flight?.arrival?.estimated ||
          flight?.arrival?.actual ||
          flight?.arrival?.scheduled
      ),
    },
    live: flight?.live
      ? {
          updated: flight.live.updated || "",
          latitude: flight.live.latitude ?? null,
          longitude: flight.live.longitude ?? null,
          altitude: flight.live.altitude ?? null,
          direction: flight.live.direction ?? null,
          speed_horizontal: flight.live.speed_horizontal ?? null,
          is_ground: flight.live.is_ground ?? null,
        }
      : null,
  };
};

async function searchFlights({ query, flightDate } = {}) {
  const rawQuery = String(query || "").trim();
  if (!rawQuery || rawQuery.length < 2) {
    return { status: 200, body: { data: [] } };
  }

  const flightIata = extractFlightIata(rawQuery);
  const flightNumber = /^\d{1,4}$/.test(rawQuery.replace(/\s+/g, ""))
    ? rawQuery.replace(/\D/g, "")
    : flightIata.replace(/^[A-Z]{2,3}/, "");

  try {
    const flights = await fetchAviationFlights({
      flightIata: /[A-Z]{2}/.test(flightIata) ? flightIata : null,
      flightNumber: flightNumber || null,
      flightDate: null,
      limit: 10,
    });
    return {
      status: 200,
      body: { data: flights.map(mapFlightDetails) },
    };
  } catch (error) {
    logger.error("AviationStack search error", { error: String(error.message || error) });
    const status = error.code === "NO_KEY" ? 500 : 400;
    return {
      status,
      body: {
        message: error.message || "Failed to search flights",
        data: [],
      },
    };
  }
}

async function trackFlight({ flightInformation, query, flight_iata } = {}) {
  const raw = flightInformation || query || flight_iata || "";
  const flightIata = extractFlightIata(raw);

  if (!flightIata || flightIata.length < 3) {
    return {
      status: 400,
      body: {
        message: "No flight code found. Add flight info like AA100 first.",
        data: null,
      },
    };
  }

  try {
    const flights = await fetchAviationFlights({
      flightIata,
      flightNumber: flightIata.replace(/^[A-Z]{2,3}/, ""),
      flightDate: null,
      limit: 5,
    });

    if (!flights.length) {
      return {
        status: 200,
        body: {
          message: `No live data found for ${flightIata}`,
          flight_iata: flightIata,
          data: null,
          alternatives: [],
        },
      };
    }

    const priority = ["active", "landed", "scheduled", "diverted", "cancelled"];
    const sorted = [...flights].sort((a, b) => {
      const ai = priority.indexOf(a.flight_status);
      const bi = priority.indexOf(b.flight_status);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });

    return {
      status: 200,
      body: {
        flight_iata: flightIata,
        data: mapFlightDetails(sorted[0]),
        alternatives: sorted.slice(1).map(mapFlightDetails),
      },
    };
  } catch (error) {
    logger.error("AviationStack track error", { error: String(error.message || error) });
    const status = error.code === "NO_KEY" ? 500 : 400;
    return {
      status,
      body: {
        message: error.message || "Failed to track flight",
        data: null,
      },
    };
  }
}

module.exports = {
  searchFlights,
  trackFlight,
  formatFlightLabel,
  extractFlightIata,
  mapFlightDetails,
};
