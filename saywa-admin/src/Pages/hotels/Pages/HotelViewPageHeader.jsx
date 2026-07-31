import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM,
  setHotelAddress,
  setHotelCommission,
  setHotelDrawerState,
  setHotelId,
  setHotelImage,
  setHotelPackageName,
} from "../../../store/Hotel/HotelSlice";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaRegEdit } from "react-icons/fa";
import { Modal } from "antd";
import AddOrUpdateHotel from "../components/AddOrUpdateHotel";

function HotelViewPageHeader() {
  const dispatch = useDispatch();
  const params = useParams();
  const { isLoading, drawerState, hotelList } = useSelector(
    (state) => state?.hotels
  );
  useEffect(() => {
    const data = { id: params?.id };
    dispatch(GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM(data));
  }, []);

  const openEdit = () => {
    dispatch(setHotelDrawerState(true));
    dispatch(setHotelCommission(hotelList[0]?.commission));
    dispatch(setHotelImage(hotelList[0]?.image));
    dispatch(setHotelPackageName(hotelList[0]?.packageName));
    dispatch(setHotelAddress(hotelList[0]?.address));
    dispatch(setHotelId(hotelList[0]?._id));
  };
  const closeModal = () => {
    dispatch(setHotelDrawerState(false));
    dispatch(setHotelCommission(""));
    dispatch(setHotelImage([]));
    dispatch(setHotelPackageName(""));
    dispatch(setHotelAddress(""));
    dispatch(setHotelId(""));
  };
  return (
    <div>
      <div
        className="main-containers d-flex gap-3"
        style={{ position: "relative" }}
      >
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            cursor: "pointer",
          }}
          onClick={() => openEdit()}
        >
          <FaRegEdit />
        </div>
        <img
          src={hotelList[0]?.image}
          alt=""
          style={{
            width: "200px",
            height: "100px",
            objectFit: "cover",
            borderRadius: "5px",
          }}
        />

        <div className="d-flex justify-content-between align-items-start gap-5">
          <div>
            <div style={{ fontSize: "12px", fontWeight: "300", color: "grey" }}>
              Package Name
            </div>
            <div style={{ fontWeight: "500", fontSize: "16px" }}>
              {hotelList[0]?.packageName}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: "300", color: "grey" }}>
              Commission
            </div>
            <div style={{ fontWeight: "500", fontSize: "16px" }}>
              {hotelList[0]?.commission}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: "300", color: "grey" }}>
              Discount
            </div>
            <div style={{ fontWeight: "500", fontSize: "16px" }}>
              {hotelList[0]?.discount}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "12px", fontWeight: "300", color: "grey" }}>
              Address
            </div>
            <div style={{ fontWeight: "500", fontSize: "16px" }}>
              {hotelList[0]?.address}
            </div>
          </div>
        </div>
      </div>
      <Modal
        open={drawerState}
        onCancel={closeModal}
        title="&nbsp;"
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
      >
        <AddOrUpdateHotel />
      </Modal>
    </div>
  );
}

export default HotelViewPageHeader;
