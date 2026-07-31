import { TAX_URL } from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

const getTaxDataProvider = async (data) => {
  const response = await apiClient.get(TAX_URL, data);
  return response.data;
};

const TaxDataProvider = { getTaxDataProvider };
export default TaxDataProvider;
