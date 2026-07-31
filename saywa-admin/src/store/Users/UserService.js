import {
  FIND_CUSTOMER,
  GET_DRIVERS_LIST,
  GETSINGLEUSER,
  RESET_PASSWORD_URL,
} from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getAllUsers = async () => {
  const response = await instance.get(GET_DRIVERS_LIST);
  return response.data.data;
};

const getSingleUserData = async (data) => {
  const response = await instance.post(FIND_CUSTOMER, data);
  return response.data.data;
};

export default { getAllUsers, getSingleUserData };
