import { Button, Input } from "antd";
import { useState } from "react";
import { COST_REPORT_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

function TripCostReportPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [fromError, setFromError] = useState("");
  const [toDate, setToDate] = useState("");
  const [toDateError, setToDateError] = useState("");

  const generateReport = async () => {
    try {
      const data = {
        fromDate,
        toDate,
      };
      if (fromDate === "") {
        setFromError("Please select a date");
        return;
      }
      if (toDate === "") {
        setToDateError("Please select a to date");
        return;
      }
      //      setIsLoading(true);
      setIsLoading(true);
      const response = await instance.post(
        `${COST_REPORT_URL}`, // Adjust URL as needed
        { fromDate, toDate },
        {
          responseType: "blob", // Important for binary file
        },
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
        `trip_report_${fromDate}_to_${toDate}.xlsx`,
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Failed to download trip report:", error);
      alert("Error downloading report.");
    }
  };

  return (
    <div className="main-containers pb-4">
      <div>
        <div>Trip Cost Report</div>
      </div>
      <hr />
      <div className="d-flex flex-column gap-3 align-items-start justify-content-center">
        <div>
          <label style={{ color: "grey", fontSize: "12px" }}>From</label>
          <Input
            type="date"
            value={fromDate}
            onChange={(e) => {
              setFromError("");
              setFromDate(e.target.value);
            }}
          />
          <small className="text-danger" style={{ fontSize: "12px" }}>
            {fromError}
          </small>
        </div>
        <div>
          <label style={{ color: "grey", fontSize: "12px" }}>To</label>
          <Input
            type="date"
            value={toDate}
            onChange={(e) => {
              setToDateError("");
              setToDate(e.target.value);
            }}
          />
          <small className="text-danger " style={{ fontSize: "12px" }}>
            {toDateError}
          </small>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Button
            type="primary"
            loading={isLoading}
            onClick={() => generateReport()}
          >
            {isLoading ? "Generating..." : "Generate Report"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TripCostReportPage;
