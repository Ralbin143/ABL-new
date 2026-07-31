import { EVENT_SETTINGS_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getEventSettings = async (data) => {
  const response = await instance.post(`${EVENT_SETTINGS_URL}`, data);
  return response.data;
};
const addEventSettings = async (data) => {
  const response = await instance.post(`${EVENT_SETTINGS_URL}/add`, data);
  return response.data;
};
const updateEventSettings = async (data) => {
  const response = await instance.post(`${EVENT_SETTINGS_URL}/update`, data);
  return response.data;
};

export const EventService = {
  getEventSettings,
  addEventSettings,
  updateEventSettings,
};
export default EventService;
