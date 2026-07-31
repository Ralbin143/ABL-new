import { Button, Input } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  GET_URLS_SLICE_ITEM,
  UPDATE_URLS_SLICE_ITEM,
} from "../../store/Urls/UrlsSlice";
import { useSelector } from "react-redux";

function UrlsPage() {
  const dispatch = useDispatch();

  const { urlList, isLoading, saveLoading } = useSelector(
    (state) => state?.urls
  );
  const [termsUrl, setTermsUrl] = useState("");

  useEffect(() => {
    setTermsUrl(urlList?.termsAndConditionUrl);
  }, [urlList]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    dispatch(GET_URLS_SLICE_ITEM());
  };

  const saveData = () => {
    console.log(urlList);

    if (termsUrl === "") {
      return;
    }

    const data = {
      id: urlList?._id,
      termsAndConditionUrl: termsUrl,
    };
    dispatch(UPDATE_URLS_SLICE_ITEM(data));
  };

  return (
    <div className="main-containers">
      <div>URL Settings</div>
      <div className="d-flex flex-column gap-4 mt-4">
        <div>
          <label style={{ color: "grey", fontSize: "12px" }}>
            Terms & Conditions
          </label>
          <Input
            placeholder="Terms & Conditions Url"
            value={termsUrl}
            onChange={(e) => setTermsUrl(e.target.value)}
          />
        </div>
        <div className="text-center">
          <Button loading={saveLoading} onClick={saveData}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UrlsPage;
