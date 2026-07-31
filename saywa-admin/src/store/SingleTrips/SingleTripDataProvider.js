import {
  GET_SINGLE_TRIP_DATA,
  UPDATE_ADDITIONAL_INFO_TRIP_URL,
  UPDATE_FLIGHT_INFO_TRIP_URL,
  UPDATE_TRIP_DATE,
  UPDATE_TRIP_DRIVER_URL,
  UPDATE_TRIP_STATUS_URL,
} from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getSingleTripDataProvider = async (tripdata) => {
  const response = await instance.post(GET_SINGLE_TRIP_DATA, tripdata);
  return response.data;
};

const updateMainBookingDate = async (data) => {
  const response = await instance.post(UPDATE_TRIP_DATE, data);
  return response.data;
};

const updateBookingItemStatus = async (data) => {
  const response = await instance.post(UPDATE_TRIP_STATUS_URL, data);
  return response.data;
};

const updateBookingItemDriver = async (data) => {
  const response = await instance.post(UPDATE_TRIP_DRIVER_URL, data);
  return response.data;
};

const updateTripItemAdditionalInfo = async (data) => {
  const response = await instance.post(UPDATE_ADDITIONAL_INFO_TRIP_URL, data);
  return response.data;
};

const updateTripItemFlightInfo = async (data) => {
  const response = await instance.post(UPDATE_FLIGHT_INFO_TRIP_URL, data);
  return response.data;
};

const SingleTripDataProvider = {
  getSingleTripDataProvider,
  updateMainBookingDate,
  updateBookingItemStatus,
  updateBookingItemDriver,
  updateTripItemAdditionalInfo,
  updateTripItemFlightInfo,
};

export default SingleTripDataProvider;
