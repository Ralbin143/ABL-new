import { APP_SETTINGS } from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

export const getAppSettings = async () => {
  const response = await apiClient.get(APP_SETTINGS);
  return response.data;
};

const APP_SETTINGS_LIST = {
  getAppSettings,
};

export default APP_SETTINGS_LIST;
