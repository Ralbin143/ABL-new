import { DASHBOARD_URL, GET_DASHBOARD_DATA_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getDashboardData = async (data) => {
  const response = await instance.post(GET_DASHBOARD_DATA_URL, data);
  return response.data;
};

const dashboardData = async (data) => {
  const response = await instance.post(DASHBOARD_URL, data);
  return response.data;
};

export default { getDashboardData, dashboardData };
