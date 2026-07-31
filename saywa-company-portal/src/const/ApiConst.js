export const BACKEND_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

const PORTAL_BASE = `${BACKEND_BASE_URL}/api/partner-portal`;

export const COMPANY_LOGIN = `${PORTAL_BASE}/login`;
export const COMPANY_ME = `${PORTAL_BASE}/me`;
export const COMPANY_DASHBOARD = `${PORTAL_BASE}/dashboard`;
export const COMPANY_EMPLOYEES_LIST = `${PORTAL_BASE}/employees/list`;
export const COMPANY_EMPLOYEES_CREATE = `${PORTAL_BASE}/employees/create`;
export const COMPANY_EMPLOYEES_UPDATE = `${PORTAL_BASE}/employees/update`;
export const COMPANY_TRIPS_LIST = `${PORTAL_BASE}/trips/list`;
export const COMPANY_TRIPS_GET = `${PORTAL_BASE}/trips/get`;
export const COMPANY_TRIPS_CREATE = `${PORTAL_BASE}/trips/create`;
export const COMPANY_TRIPS_CANCEL = `${PORTAL_BASE}/trips/cancel`;
export const COMPANY_BILLING = `${PORTAL_BASE}/billing`;
export const COMPANY_BILLING_MARK_PAID = `${PORTAL_BASE}/billing/mark-paid`;
export const COMPANY_BILLING_CHECKOUT = `${PORTAL_BASE}/billing/checkout`;
export const COMPANY_VEHICLES = `${PORTAL_BASE}/vehicles`;
export const COMPANY_BOOKING_META = `${PORTAL_BASE}/booking-meta`;

export const GET_VEHICLE_LIST = `${BACKEND_BASE_URL}/api/vehicles/get_vehicle_list`;
export const TAX_URL = `${BACKEND_BASE_URL}/api/tax`;
export const PACKAGES_ACTIVE = `${BACKEND_BASE_URL}/api/packages/active`;
export const FLIGHTS_SEARCH = `${BACKEND_BASE_URL}/api/flights/search`;
