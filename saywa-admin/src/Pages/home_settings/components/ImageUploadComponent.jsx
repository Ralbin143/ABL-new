import { UploadOutlined } from "@ant-design/icons";
import React, { useState } from "react";

import { Progress } from "antd";
import { IoIosCloseCircle } from "react-icons/io";
import { imageInstance } from "../../../Const/ApiHeader";
import { UPLOAD_URL } from "../../../Const/ApiConst";

function UploadComponent({ onChange, image, clearImage }) {
  const [isLoading, setisLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const handleChange = async (e) => {
    setUploadProgress(0);
    setisLoading(true);
    const formData = new FormData();
    formData.append("image", e.target.files[0]);
    const response = await imageInstance.post(`${UPLOAD_URL}`, formData, {
      onUploadProgress: (progressEvent) => {
        const percentage = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        setUploadProgress(percentage);
      },
    });
    setisLoading(false);
    onChange(response.data);
  };

  return isLoading ? (
    <div className="d-flex flex-column justify-content-center align-items-center p-4">
      <Progress type="circle" height={10} percent={uploadProgress} />

      {uploadProgress < 100 ? (
        <small>Uploading Data...</small>
      ) : (
        <small>Saving...</small>
      )}
    </div>
  ) : image?.length !== 0 ? (
    <div className="mb-3" style={{ position: "relative" }}>
      <div
        className="text-end"
        style={{ position: "absolute", top: "0", left: "0" }}
      >
        <IoIosCloseCircle
          size={"30px"}
          style={{ cursor: "pointer", color: "red" }}
          onClick={clearImage}
        />
      </div>
      <img src={image} height={"150px"} style={{ borderRadius: "14px" }} />
    </div>
  ) : (
    <div className="mb-3 ">
      <div
        style={{
          border: "1px dashed grey",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "20px",
            position: "relative",
          }}
        >
          <UploadOutlined style={{ fontWeight: "bold", fontSize: "40px" }} />
          <div>Upload</div>
          <div>
            <input
              type="file"
              style={{
                width: "100%",
                background: "red",
                height: "100%",
                position: "absolute",
                top: "0",
                left: "0",
                borderRadius: "10px",
                opacity: "0",
                cursor: "pointer",
              }}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadComponent;
