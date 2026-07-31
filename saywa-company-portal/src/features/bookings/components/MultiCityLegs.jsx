import React from "react";
import { Button, Card, DatePicker, Space, TimePicker } from "antd";
import PlacesLocationInput from "../../../components/PlacesLocationInput";

function MultiCityLegs({ multiLegs, setMultiLegs }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {multiLegs.map((leg, idx) => (
        <Card key={idx} size="small" title={`Leg ${idx + 1}`} style={{ marginBottom: 10 }}>
          <div className="form-row">
            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13 }}>From</label>
              <PlacesLocationInput
                placeholder="Search from address"
                value={leg.from}
                onChange={(val) => {
                  const next = [...multiLegs];
                  next[idx].from = val;
                  setMultiLegs(next);
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13 }}>To</label>
              <PlacesLocationInput
                placeholder="Search to address"
                value={leg.to}
                onChange={(val) => {
                  const next = [...multiLegs];
                  next[idx].to = val;
                  setMultiLegs(next);
                }}
              />
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 10 }}>
            <DatePicker
              style={{ width: "100%" }}
              value={leg.scheduledDate}
              onChange={(val) => {
                const next = [...multiLegs];
                next[idx].scheduledDate = val;
                setMultiLegs(next);
              }}
            />
            <TimePicker
              style={{ width: "100%" }}
              format="HH:mm"
              value={leg.scheduledTime}
              onChange={(val) => {
                const next = [...multiLegs];
                next[idx].scheduledTime = val;
                setMultiLegs(next);
              }}
            />
          </div>
        </Card>
      ))}
      <Space>
        <Button
          onClick={() =>
            setMultiLegs([
              ...multiLegs,
              { from: "", to: "", scheduledDate: null, scheduledTime: null },
            ])
          }
        >
          Add leg
        </Button>
        {multiLegs.length > 1 ? (
          <Button onClick={() => setMultiLegs(multiLegs.slice(0, -1))}>Remove last</Button>
        ) : null}
      </Space>
    </div>
  );
}

export default MultiCityLegs;
