import { Button, Input, message, Modal, Select, Table } from "antd";
import React, { useState } from "react";
import UploadComponent from "../../home_settings/components/ImageUploadComponent";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM,
  GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM,
  setHotelDrawerState,
} from "../../../store/Hotel/HotelSlice";
import { HOTEL_URL, IMAGE_BASE_URL_HOME } from "../../../Const/ApiConst";
import { useNavigate, useParams } from "react-router-dom";
import { instance } from "../../../Const/ApiHeader";

function HotelViewStaffList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();
  const { hotelList, isLoading } = useSelector((state) => state?.hotels);
  const [openModal, setOpenModal] = useState(false);
  const [staffId, setStaffId] = useState("");
  const [image, setImage] = useState([]);
  const [userName, setUserName] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [Email, setEmail] = useState("");
  const [designation, setDesignation] = useState("Admin");
  const [Password, setPassword] = useState("");

  const openModalAction = () => {
    setOpenModal(true);
  };
  const closeModalAction = () => {
    setOpenModal(false);
    setStaffId("");
    setImage([]);
    setUserName("");
    setContactNo("");
    setEmail("");
    setDesignation("");
    setPassword("");
  };

  const saveData = () => {
    const data = {
      staffId,
      id: hotelList[0]._id,
      image,
      userName,
      contactNo,
      Email,
      designation,
      Password,
    };
    dispatch(ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM(data));
    closeModalAction();
  };

  const columns = [
    {
      title: "Image",
      render: (row) => (
        <img
          src={row?.image}
          alt=""
          style={{
            width: "50px",
            height: "50px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
      ),
    },
    { title: "Name", dataIndex: "userName" },
    { title: "Contact No", dataIndex: "contactNo" },
    { title: "Email", dataIndex: "email" },
    { title: "Designation", dataIndex: "designation" },
    {
      title: "Wallet Balance",
      render: (row) =>
        row?.walletBalance && (
          <div>${parseFloat(row?.walletBalance).toFixed(2)}</div>
        ),
      align: "end",
    },
    {
      render: (row) => (
        <div className="d-flex gap-2">
          <Button size="small" onClick={() => openEdit(row)}>
            Modify
          </Button>
          {/* <Button size="small" onClick={() => openTransfer(row)}>
            Transfer Amount
          </Button> */}
          {/* <Button
            size="small"
            onClick={() => navigate("/view-hotel-staff/" + row?._id)}
          >
            View
          </Button> */}
        </div>
      ),
    },
  ];

  const openEdit = (row) => {
    setStaffId(row?._id);
    setImage(row?.image);
    setUserName(row?.userName);
    setContactNo(row?.contactNo);
    setEmail(row?.email);
    setDesignation(row?.designation);
    setPassword(row?.password);
    setOpenModal(true);
  };

  const [transferModalState, setTransferModalState] = useState(false);
  const [bankAccountNo, setBankAccountNo] = useState("");
  const [amountToTransfer, setAmountToTransfer] = useState(0);
  const openTransfer = (row) => {
    setStaffId(row?._id);
    setImage(row?.image);
    setUserName(row?.userName);
    setContactNo(row?.contactNo);
    setEmail(row?.email);
    setDesignation(row?.designation);
    setPassword(row?.password);
    setAmountToTransfer(row?.walletBalance);
    setBankAccountNo(row?.accountNo);
    setTransferModalState(true);
  };

  const [isTransferLoading, setIsTransferLoading] = useState(false);

  const transferAction = async () => {
    setIsTransferLoading(true);
    const data = { staffId, amount: amountToTransfer };
    const response = await instance.post(`${HOTEL_URL}/transfer-amount`, data);

    if (response.status === 200) {
      message.success("Transfer Successful");
    } else {
      message.error("Transfer Failed");
    }
    const xxxxx = { id: params?.id };
    dispatch(GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM(xxxxx));
    setTransferModalState(false);
    setIsTransferLoading(false);
  };

  return (
    <div className="main-containers mt-4">
      <div className="text-end">
        <Button
          type="primary"
          style={{ width: "150px" }}
          onClick={openModalAction}
        >
          Add
        </Button>
      </div>

      <div className="mt-3">
        <Table
          loading={isLoading}
          columns={columns}
          dataSource={hotelList[0]?.Staffs}
        />
      </div>

      <Modal
        centered
        title="Manage User"
        open={openModal}
        onCancel={closeModalAction}
        onOk={saveData}
      >
        <hr />
        <div className="d-flex flex-column gap-3">
          <UploadComponent
            image={image}
            onChange={(value) => setImage(IMAGE_BASE_URL_HOME + value)}
            clearImage={() => setImage([])}
          />
          <div>
            <label style={{ color: "grey" }}>User Name</label>
            <Input
              placeholder="User name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
          <div>
            <label style={{ color: "grey" }}>Contact No</label>
            <Input
              placeholder="Contact No"
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
            />
          </div>
          <div>
            <label style={{ color: "grey" }}>Email</label>
            <Input
              placeholder="Email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column">
            <label style={{ color: "grey" }}>Designation</label>
            <Select
              value={designation}
              options={[
                { label: "Admin", value: "Admin" },
                { label: "Manager", value: "Manager" },
              ]}
              onChange={(value) => setDesignation(value)}
            />
          </div>
          <div>
            <label style={{ color: "grey" }}>Password</label>
            <Input
              placeholder="Password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <hr />
      </Modal>
      <Modal
        centered
        open={transferModalState}
        confirmLoading={isTransferLoading}
        title={`Transfer Amount ${
          amountToTransfer !== undefined ? `$${amountToTransfer}` : ""
        }`}
        okText="Transfer"
        onOk={() => transferAction()}
        onCancel={() => setTransferModalState(false)}
      >
        <div>
          <hr />
          <div>{userName}</div>
          <div>{contactNo}</div>
          <div>{Email}</div>

          <div>
            <Input
              type="number"
              value={amountToTransfer}
              onChange={(e) => setAmountToTransfer(e.target.value)}
            />
          </div>

          <hr />
          <div>Bank Details : {bankAccountNo}</div>
          <hr />
          <div>Was the transaction suceessful?</div>
          <div className="d-flex gap-3">
            <div className="d-flex gap-1">
              <input type="radio" name="transaction" id="transactionSuccess" />
              <label htmlFor="transactionSuccess">Yes</label>
            </div>
            <div className="d-flex gap-1">
              <input type="radio" name="transaction" id="transactionFailed" />
              <label htmlFor="transactionFailed">No</label>
            </div>
          </div>
          {/* <div>Description</div> */}
        </div>
      </Modal>
    </div>
  );
}

export default HotelViewStaffList;
