export const BACKEND_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

// Image
export const IMAGE_BASE_URL = `${BACKEND_BASE_URL}/vehicle_images/`;
export const IMAGE_BASE_URL_HOME = `${BACKEND_BASE_URL}/home/`;

// Dashboard
export const GET_DASHBOARD_DATA_URL = `${BACKEND_BASE_URL}/api/trip/dashboard-items`;
export const DASHBOARD_URL = `${BACKEND_BASE_URL}/api/dashboard`;

// Clients
export const ALL_CLIENTS = `${BACKEND_BASE_URL}/api/customers/list_customers`;
export const ALL_CLIENTS_COUNTS = `${BACKEND_BASE_URL}/api/customers/live-customers-count`;
export const CLIENT_UPDATE = `${BACKEND_BASE_URL}/api/customers/client-update`;
export const LOAD_CLIENT_DATA = `${BACKEND_BASE_URL}/api/trip/get_client_trips`;
export const LIVE_CUSTOMER = `${BACKEND_BASE_URL}/api/customers/live_search_customers`;
export const SIGNUP_WITH_EMAIL = `${BACKEND_BASE_URL}/api/customers/signup_with_email`;
export const ADMIN_SIGNUP_WITH_EMAIL = `${BACKEND_BASE_URL}/api/customers/admin_signup_with_email`;
export const TRIP_COUNT = `${BACKEND_BASE_URL}/api/trip/trip-count`;
export const DELETE_USER = `${BACKEND_BASE_URL}/api/trip/delete-user`;
export const FIND_CUSTOMER_BY_EMAIL_URL = `${BACKEND_BASE_URL}/api/customers/find_customer-email`;
export const FIND_CUSTOMER = `${BACKEND_BASE_URL}/api/customers/find_customer`;
export const DOWNLOAD_CLIENT_URL = `${BACKEND_BASE_URL}/api/customers/download`;
export const RESET_PASSWORD_LINK = `${BACKEND_BASE_URL}/api/customers/send-password`;
export const RESET_PASSWORD_URL = `${BACKEND_BASE_URL}/api/customers/reset-password`;

// User Users
export const LOGIN = `${BACKEND_BASE_URL}/api/login`;
export const CHECKUSERNAME = `${BACKEND_BASE_URL}/api/users/check_user_name`;
export const ADDUSER = `${BACKEND_BASE_URL}/api/users/add_user`;
export const UPDATEUSER = `${BACKEND_BASE_URL}/api/users/update_user`;
export const GETUSERS = `${BACKEND_BASE_URL}/api/users/all_users`;
export const GET_ALL_USERS = `${BACKEND_BASE_URL}/api/users/get_all_users`;
export const TOGGLESTATUS = `${BACKEND_BASE_URL}/api/users/toggle_status`;
export const GETSINGLEUSER = `${BACKEND_BASE_URL}/api/users/get_single_user`;

// Vehicle Routes
export const ADDVEHICLE = `${BACKEND_BASE_URL}/api/vehicles/add_vehicle`;
export const GETVEHICLE = `${BACKEND_BASE_URL}/api/vehicles/get_vehicle`;
export const GET_VEHICLE_LIST = `${BACKEND_BASE_URL}/api/vehicles/get_vehicle_list`;
export const GET_SINGLE_VEHICLE = `${BACKEND_BASE_URL}/api/vehicles/get_single_vehicle`;
export const DELETE_VEHICLE_IMAGE = `${BACKEND_BASE_URL}/api/vehicles/delete_image`;
export const UPDATE_VEHICLE = `${BACKEND_BASE_URL}/api/vehicles/update_vehicle`;
export const UPDATE_VEHICLE_IMAGE = `${BACKEND_BASE_URL}/api/vehicles/update_image`;
export const ALL_VEHICLE_COUNT = `${BACKEND_BASE_URL}/api/vehicles/vehicle-count`;
export const UPDATE_VEHICLE_BASE_DISTANCE_URL = `${BACKEND_BASE_URL}/api/vehicles/update-base-distance`;
export const UPDATE_VEHICLE_BASE_DISTANCE_PRICE_URL = `${BACKEND_BASE_URL}/api/vehicles/update-distance-unit-price`;
export const UPDATE_VEHICLE_BASE_DISTANCE_OR_PRICE_PRICE_URL = `${BACKEND_BASE_URL}/api/vehicles/update-price-distance`;
export const LIVE_SEARCH_VEHICLE_URL = `${BACKEND_BASE_URL}/api/vehicles/live-search`;

// Trips
export const NEW_ADMIN_TRIP = `${BACKEND_BASE_URL}/api/trip/new_admin_trips`;
export const GET_PENDING_TRIPS = `${BACKEND_BASE_URL}/api/trip/get_unassigned_trips`;
export const GET_TRIP_DATA = `${BACKEND_BASE_URL}/api/trip/get_all_trips`;
export const GET_SINGLE_TRIP_DATA = `${BACKEND_BASE_URL}/api/trip/get_single_trips`;
export const UPDATE_TRIP_DRIVER = `${BACKEND_BASE_URL}/api/trip/update_driver`;
export const VARIFY_TRIP = `${BACKEND_BASE_URL}/api/trip/varify-content`;
export const CANCEL_TRIP = `${BACKEND_BASE_URL}/api/trip/cancel-trip`;
export const REJECT_TRIP = `${BACKEND_BASE_URL}/api/trip/reject-trip`;
export const SEND_STATUS = `${BACKEND_BASE_URL}/api/trip/send-status`;
export const UPDATE_TRIP_DATE = `${BACKEND_BASE_URL}/api/trip/update-trip-date`;
export const UPDATE_TRIP_STATUS_URL = `${BACKEND_BASE_URL}/api/trip/update-status`;
export const UPDATE_TRIP_DRIVER_URL = `${BACKEND_BASE_URL}/api/trip/update-driver`;

export const TOTAL_TRIPS = `${BACKEND_BASE_URL}/api/trip/trips-count`;
export const LAST_FIVE_TRIPS = `${BACKEND_BASE_URL}/api/trip/last-five-trips`;
export const DOWNLOAD_TRIP_URL = `${BACKEND_BASE_URL}/api/trip/download-report`;

export const UPDATE_ADDITIONAL_INFO_TRIP_URL = `${BACKEND_BASE_URL}/api/trip/update-additional-info`;
export const UPDATE_FLIGHT_INFO_TRIP_URL = `${BACKEND_BASE_URL}/api/trip/update-flight-info`;

// Trips - Filter
export const ALL_TRIP = `${BACKEND_BASE_URL}/api/trip/get_all_trips`;
export const UNASSIGNEDTRIPS = `${BACKEND_BASE_URL}/api/trip/get_unassigned_trips`;
export const UNASSIGNED_TRIPS_NEW_URL = `${BACKEND_BASE_URL}/api/trip/get_unassigned_trips_new`;
export const UPDATE_STATUS = `${BACKEND_BASE_URL}/api/trip/update-trips`;

// Notifications
export const GET_NOTIFICATIONS = `${BACKEND_BASE_URL}/api/notifications/get_admin_notifications`;

export const GET_DRIVERS_LIST = `${BACKEND_BASE_URL}/api/users/users_list`;

export const SEND_PAYMENT = `${BACKEND_BASE_URL}/api/trip/send-payment-link`;

export const PACKAGES_URL = `${BACKEND_BASE_URL}/api/packages`;

export const TAX_URL = `${BACKEND_BASE_URL}/api/tax`;

export const UPLOAD_URL = `${BACKEND_BASE_URL}/api/uploads`;

export const HERO_SECTION_URL = `${BACKEND_BASE_URL}/api/hero_section`;

export const HOME_SERVICE_URL = `${BACKEND_BASE_URL}/api/home_service`;

export const APP_SETTINGS_URL = `${BACKEND_BASE_URL}/api/app-settings`;

export const SEND_INVOICE_URL = `${BACKEND_BASE_URL}/api/trip/sent-invoice`;

export const HOTEL_URL = `${BACKEND_BASE_URL}/api/hotel`;
export const HOTEL_BOOKING_URL = `${BACKEND_BASE_URL}/api/hotel-booking`;
export const CHECK_EXIST_USER = `${BACKEND_BASE_URL}/api/customers/checkexist_db`;
export const CHECK_EXIST_MOBILE_USER = `${BACKEND_BASE_URL}/api/customers/checkexist_db_mobile`;

export const EVENT_SETTINGS_URL = `${BACKEND_BASE_URL}/api/event-settings`;
export const URL_URL = `${BACKEND_BASE_URL}/api/urls`;

export const COST_REPORT_URL = `${BACKEND_BASE_URL}/api/reports/trip-cost-report`;

// Flights (AviationStack)
export const FLIGHTS_SEARCH = `${BACKEND_BASE_URL}/api/flights/search`;
export const FLIGHTS_TRACK = `${BACKEND_BASE_URL}/api/flights/track`;

// Partners (corporate accounts)
export const PARTNERS_URL = `${BACKEND_BASE_URL}/api/partners`;
export const PARTNERS_CREATE = `${BACKEND_BASE_URL}/api/partners/create`;
export const PARTNERS_LIST = `${BACKEND_BASE_URL}/api/partners/list`;
export const PARTNERS_GET = `${BACKEND_BASE_URL}/api/partners/get`;
export const PARTNERS_UPDATE = `${BACKEND_BASE_URL}/api/partners/update`;
export const PARTNERS_PORTAL_USER_CREATE = `${BACKEND_BASE_URL}/api/partners/portal-user/create`;
export const PARTNERS_PORTAL_USER_RESET = `${BACKEND_BASE_URL}/api/partners/portal-user/reset-password`;
export const PARTNERS_PORTAL_USER_TOGGLE = `${BACKEND_BASE_URL}/api/partners/portal-user/toggle-status`;
export const PARTNERS_TRIPS = `${BACKEND_BASE_URL}/api/partners/trips`;
export const PARTNERS_MARK_INVOICE_PAID = `${BACKEND_BASE_URL}/api/partners/mark-invoice-paid`;

// Legacy aliases
export const COMPANIES_URL = PARTNERS_URL;
export const COMPANIES_CREATE = PARTNERS_CREATE;
export const COMPANIES_LIST = PARTNERS_LIST;
export const COMPANIES_GET = PARTNERS_GET;
export const COMPANIES_UPDATE = PARTNERS_UPDATE;
export const COMPANIES_PORTAL_USER_CREATE = PARTNERS_PORTAL_USER_CREATE;
export const COMPANIES_PORTAL_USER_RESET = PARTNERS_PORTAL_USER_RESET;
export const COMPANIES_PORTAL_USER_TOGGLE = PARTNERS_PORTAL_USER_TOGGLE;
export const COMPANIES_TRIPS = PARTNERS_TRIPS;
export const COMPANIES_MARK_INVOICE_PAID = PARTNERS_MARK_INVOICE_PAID;
