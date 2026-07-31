const flightsService = require("../service/flights.service");

const searchFlights = async (req, res) => {
  const result = await flightsService.searchFlights({
    query: req.body?.query || req.query?.query,
    flightDate: req.body?.flight_date || req.query?.flight_date,
  });
  return res.status(result.status).json(result.body);
};

const trackFlight = async (req, res) => {
  const result = await flightsService.trackFlight({
    flightInformation: req.body?.flightInformation,
    query: req.body?.query || req.query?.query,
    flight_iata: req.body?.flight_iata,
  });
  return res.status(result.status).json(result.body);
};

module.exports = {
  searchFlights,
  trackFlight,
};
