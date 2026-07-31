const config = require("../config");
const logger = require("../common/logger");

async function fetchAviationFlights({
  flightIata,
  flightNumber,
  flightDate,
  limit = 10,
}) {
  const accessKey = config.aviationStackKey;
  if (!accessKey) {
    const err = new Error(
      "AviationStack API key is not configured on the server. Restart the API after adding AVIATIONSTACK_ACCESS_KEY to .env."
    );
    err.code = "NO_KEY";
    throw err;
  }

  const attempts = [];
  if (flightIata) attempts.push({ flight_iata: String(flightIata).toUpperCase() });
  if (flightNumber) attempts.push({ flight_number: String(flightNumber) });

  let lastError = null;
  for (const extra of attempts) {
    const dateVariants = [null];
    if (flightDate) dateVariants.push(flightDate);

    for (const dateVal of dateVariants) {
      const params = new URLSearchParams({
        access_key: accessKey,
        limit: String(limit),
        ...extra,
      });
      if (dateVal) params.set("flight_date", dateVal);

      const url = `https://api.aviationstack.com/v1/flights?${params.toString()}`;
      try {
        const response = await fetch(url);
        const json = await response.json();
        if (json?.error) {
          const msg =
            json.error.info || json.error.message || "Flight lookup failed";
          if (
            String(json.error.code || "").includes("function_access") ||
            String(msg).toLowerCase().includes("subscription")
          ) {
            lastError = msg;
            break;
          }
          lastError = msg;
          continue;
        }
        const flights = Array.isArray(json?.data) ? json.data : [];
        if (flights.length) return flights;
      } catch (err) {
        lastError = err.message;
        logger.warn("AviationStack fetch failed", { error: lastError });
      }
    }
  }

  if (lastError) {
    const err = new Error(lastError);
    err.code = "LOOKUP_FAILED";
    throw err;
  }
  return [];
}

module.exports = { fetchAviationFlights };
