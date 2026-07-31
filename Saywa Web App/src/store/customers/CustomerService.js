import { GET_CUSTOMER } from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

export const customerData = async (custData) => {
  const response = await apiClient.post(GET_CUSTOMER, custData);
  return response.data?.data;
};

const customerService = {
  customerData,
};

export default customerService;
