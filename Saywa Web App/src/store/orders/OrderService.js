import {
  CANCEL_TRIP_DATA,
  GET_TRIP_DATA,
  NEW_TRIP,
  SINGLE_TRIP_DATA,
  UPDATE_TRIP_DATE_URL,
} from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

export const newOrder = async (orderData) => {
  const response = await apiClient.post(NEW_TRIP, orderData);
  return response.data;
};

export const newFreeOrder = async (orderData) => {
  const response = await apiClient.post(`${NEW_TRIP}-free`, orderData);
  return response.data;
};

export const getOrder = async (orderData) => {
  const response = await apiClient.post(GET_TRIP_DATA, orderData);
  return response.data;
};

export const canceltOrder = async (orderData) => {
  const response = await apiClient.post(CANCEL_TRIP_DATA, orderData);
  return response.data;
};

export const singleOrder = async (orderData) => {
  const response = await apiClient.post(SINGLE_TRIP_DATA, orderData);
  return response.data;
};

export const reScheduleDateTime = async (orderData) => {
  const response = await apiClient.post(UPDATE_TRIP_DATE_URL, orderData);
  return response.data;
};

const orderService = {
  newOrder,
  getOrder,
  canceltOrder,
  singleOrder,
  newFreeOrder,
  reScheduleDateTime,
};

export default orderService;
