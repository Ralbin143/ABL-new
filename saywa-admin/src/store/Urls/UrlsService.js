import { URL_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getAllUrls = async () => {
  const response = await instance.get(URL_URL);
  return response.data;
};

const updateUrls = async (data) => {
  const response = await instance.post(`${URL_URL}`, data);
  return response.data;
};

export const UrlService = { getAllUrls, updateUrls };

export default UrlService;
