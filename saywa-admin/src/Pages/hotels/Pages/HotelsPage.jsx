import { Button, Drawer, Table } from "antd";
import React, { useEffect } from "react";
import AddOrUpdateHotel from "../components/AddOrUpdateHotel";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  GET_HOTEL_SERVICE_SLICE_ITEM,
  setHotelAddress,
  setHotelCommission,
  setHotelDrawerState,
  setHotelId,
  setHotelImage,
  setHotelPackageName,
} from "../../../store/Hotel/HotelSlice";
import { useNavigate } from "react-router-dom";

function HotelsPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, drawerState, allHotelList } = useSelector(
    (state) => state?.hotels
  );

  useEffect(() => {
    dispatch(GET_HOTEL_SERVICE_SLICE_ITEM());
  }, []);

  const openDrawer = () => {
    dispatch(setHotelDrawerState(true));
  };

  const closeDrawer = () => {
    dispatch(setHotelDrawerState(false));
    dispatch(setHotelCommission(""));
    dispatch(setHotelImage([]));
    dispatch(setHotelPackageName(""));
    dispatch(setHotelAddress(""));
    dispatch(setHotelId(""));
  };

  const columns = [
    {
      title: "Image",
      render: (row) => (
        <div>
          <img
            src={row?.image}
            alt=""
            style={{
              height: "100px",
              width: "200px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        </div>
      ),
    },
    { title: "Package Name", dataIndex: "packageName" },
    { title: "Commission", dataIndex: "commission" },
    { title: "Address", dataIndex: "address" },
    {
      title: "",
      render: (row) => <Button onClick={() => navigate(row?._id)}>View</Button>,
    },
  ];

  return (
    <div className="main-containers">
      <div className="text-end">
        <Button type="primary" style={{ width: "150px" }} onClick={openDrawer}>
          Add
        </Button>
      </div>
      

      <Table loading={isLoading} columns={columns} dataSource={allHotelList} />

      <Drawer open={drawerState} onClose={closeDrawer}>
        <AddOrUpdateHotel />
      </Drawer>
    </div>
  );
}

export default HotelsPage;
