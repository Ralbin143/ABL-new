import { HOTEL_BOOKING_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getAllHotelBookings = async () => {
  const response = await instance.post(`${HOTEL_BOOKING_URL}/`);
  return response.data;
};
const hotelBookingService = {
  getAllHotelBookings,
};

export default hotelBookingService;
