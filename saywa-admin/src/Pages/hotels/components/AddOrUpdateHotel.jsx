import { Button, Input } from "antd";
import React, { useRef } from "react";
import UploadComponent from "../../home_settings/components/ImageUploadComponent";
import { useSelector, useDispatch } from "react-redux";
import {
  ADD_HOTEL_SERVICE_SLICE_ITEM,
  setHotelAddress,
  setHotelCommission,
  setHotelDiscount,
  setHotelDrawerState,
  setHotelId,
  setHotelImage,
  setHotelPackageName,
} from "../../../store/Hotel/HotelSlice";
import { IMAGE_BASE_URL_HOME } from "../../../Const/ApiConst";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";

const libraries = ["places"];

function AddOrUpdateHotel() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const dispatch = useDispatch();
  const { id, image, packageName, commission, address, discount } = useSelector(
    (state) => state?.hotels
  );

  const fromLocationRef = useRef();

  const saveAction = () => {
    const data = { id, image, packageName, commission, address, discount };
    dispatch(ADD_HOTEL_SERVICE_SLICE_ITEM(data));
    dispatch(setHotelDrawerState(false));
    closeDrawer();
  };

  const closeDrawer = () => {
    dispatch(setHotelDrawerState(false));
    dispatch(setHotelCommission(""));
    dispatch(setHotelImage([]));
    dispatch(setHotelPackageName(""));
    dispatch(setHotelAddress(""));
    dispatch(setHotelId(""));
    dispatch(setHotelDiscount(""));
  };

  return (
    isLoaded && (
      <div>
        <div className="d-flex flex-column gap-3">
          <div>
            <UploadComponent
              image={image}
              clearImage={() => dispatch(setHotelImage([]))}
              onChange={(value) =>
                dispatch(setHotelImage(IMAGE_BASE_URL_HOME + value))
              }
            />
          </div>

          <div>
            <label>Hotel Name</label>
            <Input
              value={packageName}
              onChange={(e) => dispatch(setHotelPackageName(e.target.value))}
            />
          </div>
          <div>
            <label>% of Commission</label>
            <Input
              placeholder="Commission"
              value={commission}
              onChange={(e) => dispatch(setHotelCommission(e.target.value))}
            />
          </div>
          <div>
            <label>% of Discount</label>
            <Input
              placeholder="Commission"
              value={discount}
              onChange={(e) => dispatch(setHotelDiscount(e.target.value))}
            />
          </div>
          <div>
            <label>Address</label>

            <Autocomplete>
              <input
                type="text"
                className="form-control"
                ref={fromLocationRef}
                value={address}
                onBlur={(e) => {
                  dispatch(setHotelAddress(e.target.value));
                }}
                onChange={(e) => {
                  dispatch(setHotelAddress(e.target.value));
                  // setFromLocationError("");
                }}
              />
            </Autocomplete>
          </div>
          <div className="mt-3 text-center">
            <Button onClick={saveAction}>Save</Button>
          </div>
        </div>
      </div>
    )
  );
}

export default AddOrUpdateHotel;
