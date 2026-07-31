import { GET_SINGLE_VEHICLE, GET_VEHICLE_LIST } from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

export const getVehicles = async () => {
  const response = await apiClient.post(GET_VEHICLE_LIST);
  return response.data;
};

export const getSingleVehicle = async (vehicleData) => {
  const response = await apiClient.post(GET_SINGLE_VEHICLE, vehicleData);
  return response.data;
};

const vehicleService = {
  getVehicles,
  getSingleVehicle,
};

export default vehicleService;
