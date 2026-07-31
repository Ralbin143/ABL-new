import { PACKAGES_URL } from "@/shared/config/apiConst";
import { apiClient } from "@/shared/api/apiClient";

export const getActivePackages = async () => {
  const response = await apiClient.post(`${PACKAGES_URL}/get-active`);
  return response.data;
};

export const getSinglePackage = async (data) => {
  const response = await apiClient.post(`${PACKAGES_URL}/get-single`, data);
  return response.data;
};

const PackageServices = {
  getActivePackages,
  getSinglePackage,
};

export default PackageServices;
