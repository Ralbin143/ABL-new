import { TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import Box from "@mui/material/Box";
import { useFormik } from "formik";
import * as yup from "yup";
import { Input, Table } from "antd";
import { useDispatch } from "react-redux";
import {
  ALLCUSTOMERS,
  DELETE_CUSTOMERS,
  UPDATE_CUSTOMERS,
} from "../../store/Customers/CustomerSlice";
import { useSelector } from "react-redux";
import DownloadClientsListComponent from "./DownloadClientsListComponent";
import AddClientContainer from "./AddClientContainer";

function Clients() {
  const validationSchema = yup.object({
    name: yup
      .string()
      .required("Name is required")
      .min(3, "Product Name must be at least 3 characters")
      .max(50, "Product Name can be at most 50 characters")
      .matches(/^[a-zA-Z ]+$/, "Enter characters only"),
    contactNo: yup
      .string()
      .matches(/^[0-9]{10}$/, "Enter 10-digit number")
      .required("Contact number is required"),
    email: yup
      .string()
      .email("Enter a valid email") // Use Yup's built-in email validation
      .required("Email address is required")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Enter a valid email address"
      ),
  });

  const [searchKey, setSearchKey] = useState("");
  const [userId, setUserId] = useState();
  const [isSaving, setIsSaving] = useState(false);

  const { customers, isLoading } = useSelector((state) => state?.customer);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // new validations
  const noEmojiRegex = /^[\p{L}\p{M}\p{N}\p{P}\p{Zs}]+$/u;
  const sanitizeName = (text) => {
    return text
      .replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, "")
      .replace(/[^a-zA-Z\s]/g, "");
  };
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };
  const sanitizeEmail = (email) => {
    if (!email) return "";
    return email
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "")
      .replace(/[^a-z0-9@._+-]/g, "")
      .replace(/@{2,}/g, "@")
      .replace(/\.{2,}/g, ".");
  };
  const sanitizePlaceName = (text) => {
    if (!text) return "";

    return text
      .replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, "")
      .replace(/[^\p{L}\p{N} ., -]/gu, "")
      .replace(/\s+/g, " ");
  };
  // new validations

  const formik = useFormik({
    initialValues: {
      name: "",
      contactNo: 0,
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const contactnoAsNumber = parseInt(values.contactNo, 10);
      const data = {
        ...values,
        contactNo: contactnoAsNumber,
        id: userId,
      };

      dispatch(UPDATE_CUSTOMERS(data));
      handleClose();
    },
  });

  const searchAction = async (e) => {
    setSearchKey(e.target.value);

    const data = {
      page: e.current,
      per_page: e.pageSize,
      searchKey: e.target.value,
    };
    dispatch(ALLCUSTOMERS(data));
  };

  useEffect(() => {
    const data = {
      page: 1,
      per_page: 10,
      searchKey,
    };
    dispatch(ALLCUSTOMERS(data));
    // eslint-disable-next-line
  }, []);

  const loadPaginationData = (e) => {
    const data = {
      page: e.current,
      per_page: e.pageSize,
      searchKey,
    };
    dispatch(ALLCUSTOMERS(data));
  };

  // modelbox
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const newColumns = [
    {
      title: "Avatar",
      render: (row) => (
        <div>
          <img
            src={row?.userImage}
            alt=""
            style={{
              width: "50px",
              height: "50px",
              objectFit: "contain",
              borderRadius: "100px",
            }}
          />
        </div>
      ),
    },
    { title: "Name", dataIndex: "fullName" },
    { title: "Email", dataIndex: "email" },
    { title: "Contact No", dataIndex: "contact_no" },
    {
      title: "Actions",
      render: (row) => (
        <div className="d-flex gap-2">
          <Button
            variant="contained"
            style={{ background: "#c19b65" }}
            size="small"
            onClick={() => navigate(`/view-user/${row.user_id}`)}
          >
            View
          </Button>
        </div>
      ),
    },
  ];

  const [deletemodalShow, setDeleteModalShow] = React.useState(false);
  const [deleteUserData, setDeleteUserData] = useState([]);

  function DeleteModal(props) {
    return (
      <Modal
        {...props}
        size="sm"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Delete User?
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Are you sure, want to delete <b>{deleteUserData.fullName}</b>?{" "}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={props.onHide}>No</Button>
          <Button
            onClick={() => {
              const data = {
                id: deleteUserData._id,
              };
              dispatch(DELETE_CUSTOMERS(data));
              setDeleteModalShow(false);
            }}
            variant="contained"
            color="error"
          >
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="page-title">Registered Users</div>

        <div>
          <DownloadClientsListComponent />
        </div>

        <div>
          <AddClientContainer />
        </div>

        <div className="mb-2 mt-2 d-flex">
          <div>
            <Input.Search
              type="search"
              placeholder="Search Client..."
              onChange={(e) => searchAction(e)}
            />
          </div>
        </div>
      </div>

      <Table
        rowKey={"_id"}
        loading={isLoading}
        columns={newColumns}
        dataSource={customers?.data}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          total: customers?.total,
          pageSizeOptions: ["10", "20", "50", "100", "500"],
        }}
        onChange={(e) => loadPaginationData(e)}
      />

      <DeleteModal
        show={deletemodalShow}
        onHide={() => setDeleteModalShow(false)}
      />
    </div>
  );
}

export default Clients;
