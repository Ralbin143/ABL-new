import { Button } from "antd";
import { useState } from "react";
import { DOWNLOAD_CLIENT_URL } from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";

function DownloadClientsListComponent() {
  const [isDownloading, setIsDownloading] = useState(false);
  const downloadUsers = async () => {
    setIsDownloading(true);
    try {
      const response = await instance.get(`${DOWNLOAD_CLIENT_URL}`, {
        responseType: "blob",
      });
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      link.setAttribute("download", `users_list.xlsx`);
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
    <div>
      <Button type="primary" loading={isDownloading} onClick={downloadUsers}>
        Download Client List
      </Button>
    </div>
  );
}

export default DownloadClientsListComponent;
