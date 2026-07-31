import React from "react";
import { Button, Form, Input, InputNumber, Select, Spin } from "antd";
import { PageHeader } from "../../../components/ui";
import FlightInfoInput from "../../../components/FlightInfoInput";
import { useBookRide } from "../hooks/useBookRide";
import RideTypeTabs from "../components/RideTypeTabs";
import EmployeeVehicleFields from "../components/EmployeeVehicleFields";
import LocationScheduleFields from "../components/LocationScheduleFields";
import MultiCityLegs from "../components/MultiCityLegs";
import BookingTotalsCard from "../components/BookingTotalsCard";

function BookRidePage() {
  const {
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
  } = useBookRide();

  if (!isLoaded) {
    return (
      <div className="page-card" style={{ textAlign: "center", padding: 48 }}>
        <Spin size="large" />
        <p style={{ marginTop: 16, color: "#666" }}>Loading Google Maps…</p>
      </div>
    );
  }

  return (
    <div className="page-card">
      <PageHeader title="Book a ride (Invoice billing)" />

      <RideTypeTabs rideType={rideType} onChange={setRideType} />

      <Form
        form={form}
        layout="vertical"
        onValuesChange={() => setFormTick((t) => t + 1)}
        initialValues={{
          meetAndGreet: "No",
          nightCharge: "Day",
          noOfPassengers: 1,
          noOfBags: 0,
          totalHours: 2,
        }}
      >
        <EmployeeVehicleFields
          rideType={rideType}
          employees={employees}
          vehicles={vehicles}
          packages={packages}
          loadingVehicles={loadingVehicles}
          selectedVehicleId={selectedVehicleId}
          setSelectedVehicleId={setSelectedVehicleId}
          selectedPackageId={selectedPackageId}
          setSelectedPackageId={setSelectedPackageId}
        />

        {rideType !== "multi-city-trip" ? (
          <LocationScheduleFields rideType={rideType} />
        ) : (
          <MultiCityLegs multiLegs={multiLegs} setMultiLegs={setMultiLegs} />
        )}

        <div className="form-row">
          <Form.Item name="meetAndGreet" label="Meet & Greet">
            <Select
              options={[
                { value: "No", label: "No" },
                { value: "Yes", label: "Yes" },
              ]}
            />
          </Form.Item>
          <Form.Item name="nightCharge" label="Day / Night">
            <Select
              options={[
                { value: "Day", label: "Day" },
                { value: "Night", label: "Night (prime time)" },
              ]}
            />
          </Form.Item>
        </div>

        <div className="form-row">
          <Form.Item name="noOfPassengers" label="Passengers">
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="noOfBags" label="Bags">
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
        </div>

        <Form.Item name="flightInformation" label="Flight no.">
          <FlightInfoInput placeholder="Flight no. e.g. AA100" size="large" />
        </Form.Item>
        <Form.Item name="shortDescription" label="Notes">
          <Input.TextArea rows={2} />
        </Form.Item>

        <BookingTotalsCard liveTotals={liveTotals} />

        <Button
          type="primary"
          size="large"
          loading={saving}
          onClick={handleSubmit}
          style={{ height: 46 }}
          className="abl-btn"
        >
          Confirm booking on invoice
        </Button>
      </Form>
    </div>
  );
}

export default BookRidePage;
