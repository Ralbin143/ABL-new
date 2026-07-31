import { Button, Input } from "antd";
import React from "react";

function HomeContactSection() {
  return (
    <div
      style={{
        boxShadow: " rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <h4>Contact Section</h4>
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-column">
          <lable>Image</lable>
          <input type="file" />
        </div>
        <div className="d-flex flex-column">
          <lable>Title</lable>
          <Input placeholder="Title" />
        </div>
        <div className="d-flex flex-column">
          <lable>Description</lable>
          <Input.TextArea rows={6} placeholder="Title" />
        </div>
      </div>
      Two Buttons with navigation label and url
      <div className="text-center mt-3">
        <Button type="primary">Save</Button>
      </div>
    </div>
  );
}

export default HomeContactSection;
