import React from "react";
import { Form, InputNumber, DatePicker, TimePicker } from "antd";
import dayjs from "dayjs";
import PlacesLocationInput from "../../../components/PlacesLocationInput";

function LocationScheduleFields({ rideType }) {
  return (
    <>
      <div className="form-row">
        <Form.Item
          name="source"
          label="Pickup"
          rules={[{ required: true, message: "Pickup location is required" }]}
        >
          <PlacesLocationInput placeholder="Search pickup address" />
        </Form.Item>
        {rideType !== "hourly-trip" ? (
          <Form.Item
            name="destination"
            label="Drop-off"
            rules={[{ required: true, message: "Drop-off location is required" }]}
          >
            <PlacesLocationInput placeholder="Search drop-off address" />
          </Form.Item>
        ) : (
          <Form.Item name="totalHours" label="Hours" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>
        )}
      </div>
      <div className="form-row">
        <Form.Item name="scheduleDate" label="Date" rules={[{ required: true }]}>
          <DatePicker
            style={{ width: "100%" }}
            disabledDate={(d) => d && d < dayjs().startOf("day")}
          />
        </Form.Item>
        <Form.Item name="scheduleTime" label="Time" rules={[{ required: true }]}>
          <TimePicker style={{ width: "100%" }} format="HH:mm" />
        </Form.Item>
      </div>

      {rideType === "round-trip" ? (
        <div className="form-row">
          <Form.Item name="returnDate" label="Return date" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="returnTime" label="Return time" rules={[{ required: true }]}>
            <TimePicker style={{ width: "100%" }} format="HH:mm" />
          </Form.Item>
        </div>
      ) : null}
    </>
  );
}

export default LocationScheduleFields;
