import { useEffect, useMemo, useState } from "react";
import { Form, message } from "antd";
import { useJsApiLoader } from "@react-google-maps/api";
import { useNavigate } from "react-router-dom";
import { apiClient } from "../../../services/apiClient";
import {
  COMPANY_EMPLOYEES_LIST,
  COMPANY_TRIPS_CREATE,
  COMPANY_VEHICLES,
  COMPANY_BOOKING_META,
} from "../../../const/ApiConst";

const libraries = ["places"];

export function useBookRide() {
  const navigate = useNavigate();
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries,
  });
  const [form] = Form.useForm();
  const [rideType, setRideType] = useState("oneway-trip");
  const [employees, setEmployees] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [packages, setPackages] = useState([]);
  const [tax, setTax] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loadingVehicles, setLoadingVehicles] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [multiLegs, setMultiLegs] = useState([
    { from: "", to: "", scheduledDate: null, scheduledTime: null },
  ]);
  const [formTick, setFormTick] = useState(0);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const empRes = await apiClient.post(COMPANY_EMPLOYEES_LIST, {
          status: "Active",
          per_page: 200,
        });
        setEmployees(empRes.data.data || []);
      } catch (err) {
        message.error(err?.response?.data?.message || "Failed to load employees");
      }
    };

    const loadVehicles = async () => {
      setLoadingVehicles(true);
      try {
        const vehRes = await apiClient.post(COMPANY_VEHICLES, {});
        const list = vehRes.data?.data || [];
        setVehicles(Array.isArray(list) ? list : []);
        if (!list.length) {
          message.warning("No vehicles available");
        }
      } catch (err) {
        message.error(err?.response?.data?.message || "Failed to load vehicles");
      } finally {
        setLoadingVehicles(false);
      }
    };

    const loadMeta = async () => {
      try {
        const metaRes = await apiClient.post(COMPANY_BOOKING_META, {});
        setTax(metaRes.data?.tax || null);
        setPackages(metaRes.data?.packages || []);
      } catch (err) {
        console.log("booking meta:", err?.response?.data || err.message);
      }
    };

    loadEmployees();
    loadVehicles();
    loadMeta();
  }, []);

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v._id === selectedVehicleId),
    [vehicles, selectedVehicleId]
  );

  const selectedPackage = useMemo(
    () => packages.find((p) => p._id === selectedPackageId),
    [packages, selectedPackageId]
  );

  const estimateTotals = (values) => {
    const taxPct = Number(tax?.value || 0);
    const meetGreetCost = values.meetAndGreet === "Yes" ? Number(tax?.meetGreetCost || 0) : 0;
    const primeCost = values.nightCharge === "Night" ? Number(tax?.primeTimeCost || 0) : 0;
    let base = 0;

    if (rideType === "package-trip" && selectedPackage) {
      base = Number(
        selectedPackage.price ||
          selectedPackage.packagePrice ||
          selectedPackage.Price ||
          0
      );
    } else if (selectedVehicle) {
      const basePrice = Number(selectedVehicle.basePrice || 0);
      if (rideType === "hourly-trip") {
        const hours = Number(values.totalHours || 1);
        const perHour = Number(selectedVehicle.pricePerUnitHour || basePrice);
        base = perHour * hours;
      } else {
        base = basePrice;
      }
    }

    if (rideType === "round-trip") {
      base = base * 2;
    }

    if (rideType === "multi-city-trip") {
      const legBase = Number(selectedVehicle?.basePrice || 0);
      base = legBase * Math.max(multiLegs.length, 1);
    }

    const subTotal = base + meetGreetCost + primeCost;
    const taxAmount = (subTotal * taxPct) / 100;
    const grandTotal = subTotal + taxAmount;

    return {
      baseRate: base,
      subTotal,
      tax: taxAmount,
      totalAmount: grandTotal,
      meetGreetCost,
      primeCost,
    };
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (!values.companyEmployeeId) {
        message.warning("Select an employee");
        return;
      }
      if (rideType !== "package-trip" && !selectedVehicleId) {
        message.warning("Select a vehicle");
        return;
      }
      if (rideType === "package-trip" && !selectedPackageId) {
        message.warning("Select a package");
        return;
      }

      const totals = estimateTotals(values);
      const payload = {
        companyEmployeeId: values.companyEmployeeId,
        rideType,
        source: values.source,
        destination: values.destination || "",
        scheduleDate: values.scheduleDate?.format("YYYY-MM-DD"),
        scheduleTime: values.scheduleTime?.format("HH:mm"),
        nightCharge: values.nightCharge || "Day",
        meetAndGreet: values.meetAndGreet || "No",
        noOfPassengers: String(values.noOfPassengers || 1),
        noOfBags: String(values.noOfBags || 0),
        carryBags: String(values.carryBags || 0),
        checkInBags: String(values.checkInBags || 0),
        vehicleId: selectedVehicleId || undefined,
        packageId: selectedPackageId || undefined,
        totalHours: values.totalHours ? String(values.totalHours) : undefined,
        flightInformation: values.flightInformation || "",
        shortDescription: values.shortDescription || "",
        tripOccasion: values.tripOccasion || "Corporate",
        baseRate: totals.baseRate,
        subTotal: totals.subTotal,
        tax: totals.tax,
        totalAmount: totals.totalAmount,
        gratuityAmount: 0,
        gratuityFinalAmount: 0,
        discount: "0",
        stops: [],
        seatCount: [],
      };

      if (rideType === "round-trip") {
        payload.returnDate = values.returnDate?.format("YYYY-MM-DD");
        payload.returnTime = values.returnTime?.format("HH:mm");
        payload.returnCharge = totals.baseRate / 2;
        payload.returnmeetAndGreet = values.meetAndGreet || "No";
        payload.returnNightCharge = values.nightCharge || "Day";
        payload.returngratuityAmount = 0;
        payload.returngratuityFinalAmount = 0;
        payload.returnseats = [];
      }

      if (rideType === "multi-city-trip") {
        payload.multicityData = multiLegs.map((leg) => ({
          from: leg.from,
          to: leg.to,
          scheduledDate: leg.scheduledDate?.format("YYYY-MM-DD"),
          scheduledTime: leg.scheduledTime?.format("HH:mm"),
          isPrimeTime: "No",
          meetAndGreet: "No",
          baseRate: Number(selectedVehicle?.basePrice || 0),
          gratuity: 0,
          additionalSeats: [],
        }));
        payload.source = multiLegs[0]?.from || values.source;
        payload.destination = multiLegs[multiLegs.length - 1]?.to || values.destination;
        payload.scheduleDate =
          multiLegs[0]?.scheduledDate?.format("YYYY-MM-DD") || payload.scheduleDate;
        payload.scheduleTime =
          multiLegs[0]?.scheduledTime?.format("HH:mm") || payload.scheduleTime;
      }

      setSaving(true);
      const res = await apiClient.post(COMPANY_TRIPS_CREATE, payload);
      message.success(`Trip #${res.data.data.tripNo} booked on invoice`);
      navigate("/bookings");
    } catch (err) {
      if (err?.errorFields) return;
      message.error(err?.response?.data?.message || "Booking failed");
    } finally {
      setSaving(false);
    }
  };

  const liveTotals = estimateTotals(form.getFieldsValue(true));
  void formTick;

  return {
    isLoaded,
    form,
    rideType,
    setRideType,
    employees,
    vehicles,
    packages,
    saving,
    loadingVehicles,
    selectedVehicleId,
    setSelectedVehicleId,
    selectedPackageId,
    setSelectedPackageId,
    multiLegs,
    setMultiLegs,
    setFormTick,
    liveTotals,
    handleSubmit,
  };
}

export default useBookRide;
