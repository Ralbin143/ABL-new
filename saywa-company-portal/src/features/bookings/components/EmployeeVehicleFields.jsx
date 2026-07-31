import React from "react";
import { Form, Select } from "antd";

function EmployeeVehicleFields({
  rideType,
  employees,
  vehicles,
  packages,
  loadingVehicles,
  selectedVehicleId,
  setSelectedVehicleId,
  selectedPackageId,
  setSelectedPackageId,
}) {
  return (
    <div className="form-row">
      <Form.Item
        name="companyEmployeeId"
        label="Employee (passenger)"
        rules={[{ required: true, message: "Select employee" }]}
      >
        <Select
          showSearch
          optionFilterProp="label"
          placeholder="Select employee"
          options={employees.map((e) => ({
            value: e._id,
            label: `${e.name}${e.department ? ` · ${e.department}` : ""}`,
          }))}
        />
      </Form.Item>
      {rideType === "package-trip" ? (
        <Form.Item label="Package" required>
          <Select
            placeholder="Select package"
            value={selectedPackageId}
            onChange={setSelectedPackageId}
            options={packages.map((p) => ({
              value: p._id,
              label: `${p.PackageName || p.packageName || p.name || "Package"} — $${
                p.price || p.packagePrice || p.Price || 0
              }`,
            }))}
          />
        </Form.Item>
      ) : (
        <Form.Item label="Vehicle" required>
          <Select
            placeholder={loadingVehicles ? "Loading vehicles..." : "Select vehicle"}
            loading={loadingVehicles}
            value={selectedVehicleId}
            onChange={setSelectedVehicleId}
            options={vehicles.map((v) => ({
              value: v._id,
              label: `${v.vehicleName || "Vehicle"} — base $${v.basePrice || 0}`,
            }))}
            notFoundContent={loadingVehicles ? "Loading..." : "No vehicles found"}
          />
        </Form.Item>
      )}
    </div>
  );
}

export default EmployeeVehicleFields;
