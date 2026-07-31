import { HOTEL_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const addOrModifyHotel = async (data) => {
  const response = await instance.post(`${HOTEL_URL}/add`, data);
  return response.data;
};

const getHotels = async (data) => {
  const response = await instance.post(`${HOTEL_URL}/`, data);
  return response.data;
};

const getSingleHotel = async (data) => {
  const response = await instance.post(`${HOTEL_URL}/single-hotel`, data);
  return response.data;
};

const addSingleHotelStaff = async (data) => {
  const response = await instance.post(`${HOTEL_URL}/add-staff`, data);
  return response.data;
};

export const HotelService = {
  addOrModifyHotel,
  getHotels,
  getSingleHotel,
  addSingleHotelStaff,
};
export default HotelService;
