import { HERO_SECTION_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

const getHeroSection = async () => {
  const response = await instance.post(`${HERO_SECTION_URL}/`);
  return response.data;
};
const updateHeroSection = async (data) => {
  const response = await instance.post(`${HERO_SECTION_URL}/update`, data);
  return response.data;
};

export const heroSectionDataProvider = { getHeroSection, updateHeroSection };
export default heroSectionDataProvider;
