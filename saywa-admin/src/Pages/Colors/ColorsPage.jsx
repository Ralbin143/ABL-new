import React, { useEffect, useState } from "react";
import { instance } from "../../Const/ApiHeader";
import { APP_SETTINGS_URL, IMAGE_BASE_URL_HOME } from "../../Const/ApiConst";
import { Button, Input, Spin } from "antd";
import UploadComponent from "../home_settings/components/ImageUploadComponent";

function ColorsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [appId, setAppId] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#fff");
  const [secondaryColor, setSecondaryColor] = useState("#fff");
  const [appTitle, setAppTitle] = useState("");
  const [image, setImage] = useState("");
  const handlePrimaryColorChange = (e) => {
    setPrimaryColor(e.target.value.slice(1));
  };

  const handleSecondaryColorChange = (e) => {
    setSecondaryColor(e.target.value.slice(1));
  };

  const loadData = async () => {
    setIsLoading(true);
    const response = await instance.get(APP_SETTINGS_URL);
    const result = response.data[0];
    console.log(result);

    setAppId(result?._id);
    setPrimaryColor(result?.primaryColor);
    setSecondaryColor(result?.secondaryColor);
    setAppTitle(result?.title);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateAction = async () => {
    const data = {
      id: appId,
      appTitle,
      image,
      primaryColor,
      secondaryColor,
    };
    await instance.post(`${APP_SETTINGS_URL}/update`, data);
    loadData();
  };

  const clearImageAction = () => {
    setImage([]);
  };

  return isLoading ? (
    <div className="main-containers p-5">
      <div className="text-center">
        <Spin />
      </div>
    </div>
  ) : (
    <div className="main-containers">
      <div style={{ fontWeight: "bold", padding: "10px 0" }}>
        Color Settings
      </div>
      <hr />
      <div className="d-flex flex-column gap-3">
        {/* <div className="d-flex gap-2">
          <div>App Logo</div>
          <UploadComponent
            clearImage={clearImageAction}
            image={image}
            onChange={(value) => setImage(IMAGE_BASE_URL_HOME + value)}
          />
        </div>
        <div className="d-flex gap-2">
          <div>App Title</div>
          <Input
            value={appTitle}
            onChange={(e) => setAppTitle(e.target.value)}
          />
        </div> */}
        <div className="d-flex gap-2">
          <div>Primary Color</div>
          <input
            type="color"
            value={`#${primaryColor}`}
            onChange={handlePrimaryColorChange}
          />
        </div>
        <div className="d-flex gap-2">
          <div>Secondary Color</div>
          <input
            type="color"
            value={`#${secondaryColor}`}
            onChange={handleSecondaryColorChange}
          />
        </div>
      </div>

      <div className="text-center mt-3 mb-3">
        <Button onClick={updateAction}>Save</Button>
      </div>
    </div>
  );
}

export default ColorsPage;
