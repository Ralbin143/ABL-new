import { HOME_SERVICE_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getHomeService = async () => {
  const response = await instance.post(`${HOME_SERVICE_URL}/`);
  return response.data;
};
const updateHomeService = async (data) => {
  const response = await instance.post(`${HOME_SERVICE_URL}/update`, data);
  return response.data;
};

export const homeServiceDataProvider = {
  getHomeService,
  updateHomeService,
};
export default homeServiceDataProvider;
