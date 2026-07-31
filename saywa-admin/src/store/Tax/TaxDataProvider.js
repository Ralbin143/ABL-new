import { TAX_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getTaxDataProvider = async (data) => {
  const response = await instance.get(TAX_URL, data);
  return response.data;
};
const updateTaxDataProvider = async (data) => {
  const response = await instance.post(TAX_URL, data);
  return response.data;
};

const TaxDataProvider = { getTaxDataProvider, updateTaxDataProvider };
export default TaxDataProvider;
