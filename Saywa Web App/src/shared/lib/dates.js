import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export { dayjs };

export const formatDateTime = (value, format = "MMM D, YYYY h:mm A") =>
  value ? dayjs(value).format(format) : "";

export const toDayjs = (value) => (value ? dayjs(value) : null);

export default dayjs;
