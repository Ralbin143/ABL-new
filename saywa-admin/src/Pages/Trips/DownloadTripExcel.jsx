import { Button, Input } from "antd";
import moment from "moment";
import React, { useState } from "react";
import { instance } from "../../Const/ApiHeader";
import { DOWNLOAD_TRIP_URL } from "../../Const/ApiConst";

function DownloadTripExcel() {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadTripReport = async () => {
    try {
      setIsDownloading(true);
      const response = await instance.post(
        `${DOWNLOAD_TRIP_URL}`, // Adjust URL as needed
        { fromDate, toDate },
        {
          responseType: "blob", // Important for binary file
        }
      );

      // Create a downloadable link
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      link.setAttribute(
        "download",
        `trip_report_${fromDate}_to_${toDate}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      setIsDownloading(false);
    } catch (error) {
      console.error("Failed to download trip report:", error);
      alert("Error downloading report.");
      setIsDownloading(false);
    }
  };

  return (
    <div className="d-flex flex-wrap gap-3 align-items-end">
      <div>
        <label style={{ color: "grey", fontSize: "12px" }}>From Date</label>
        <Input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
      </div>
      <div>
        <label style={{ color: "grey", fontSize: "12px" }}>To Date</label>
        <Input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>
      <div>
        <Button
          loading={isDownloading}
          type="primary"
          onClick={downloadTripReport}
        >
          {isDownloading ? "Downloading" : "Download"}
        </Button>
      </div>
    </div>
  );
}

export default DownloadTripExcel;
