import { Button, Input, Modal, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  GET_SINGLE_CUSTOMER_SLICE_ITEM,
  UPDATE_CUSTOMERS,
} from "../../store/Customers/CustomerSlice";
import { toast } from "react-toastify";
import { instance } from "../../Const/ApiHeader";
import {
  CHECK_EXIST_MOBILE_USER,
  CHECK_EXIST_USER,
  RESET_PASSWORD_LINK,
  RESET_PASSWORD_URL,
} from "../../Const/ApiConst";
import PhoneInput from "react-phone-input-2";

function ClientManageContainer() {
  const dispatch = useDispatch();
  const params = useParams();

  const { isLoading, selectedCustomer } = useSelector(
    (state) => state?.customer
  );

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [custId, setCustId] = useState("");
  const [customerName, setCustomerName] = useState("");

  const [fName, setFName] = useState("");
  const [fNameError, setFNameError] = useState("");
  const [lName, setLName] = useState("");
  const [lNameError, setLNameError] = useState("");

  const [email, setEmail] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [currentContactNo, setCurrentContactNo] = useState("");
  const [contactNoError, setContactNoError] = useState("");

  const [isEditableModalOpen, setIsEditableModalOpen] = useState(false);
  const [resetPassword, setResetPassword] = useState("");
  const [resetPasswordError, setresetPasswordError] = useState("");

  const [isSendingPassword, setIsSendingPassword] = useState(false);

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
  const isEmailExists = async (email) => {
    try {
      if (currentEmail === email) {
        return false;
      }
      const response = await instance.post(CHECK_EXIST_USER, { email });

      if (response.data === "Exist") {
        setEmailError("Email already exists");
        return true;
      } else {
        setEmailError("");
        return false;
      }
    } catch (error) {
      setEmailError("Server error");
      return true;
    }
  };

  const isMobileExists = async (mobile) => {
    try {
      if (currentContactNo === mobile) {
        return false;
      }

      const response = await instance.post(CHECK_EXIST_MOBILE_USER, {
        phoneNumber: mobile,
      });

      if (response.data === "Exist") {
        setContactNoError("Mobile number already exists");
        return true;
      } else {
        setContactNoError("");
        return false;
      }
    } catch (error) {
      setContactNoError("Server error");
      return true;
    }
  };

  const sendPasswordLink = async () => {
    setIsSendingPassword(true);
    const data = {
      custId: params?.id,
      email: selectedCustomer[0]?.email,
      customerName: customerName,
    };
    const response = await instance.post(RESET_PASSWORD_LINK, data);
    if (response?.data?.type === "error") {
      toast.error(response?.data?.message);
    } else {
      toast.success("Password reset link sent successfully!");
    }
    setIsSendingPassword(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const data = { customer_id: params?.id };
    dispatch(GET_SINGLE_CUSTOMER_SLICE_ITEM(data));
  };

  const resetPasswordUserStyle = {
    color: "#0015ff",
    background: "#dfdeffff",
    border: "1px solid #0015ff",
  };
  const deleteUserStyle = {
    color: "grey",
    background: "#e5e5e5ff",
    border: "1px solid grey",
  };

  const closeEditModalBox = () => {
    setCustId("");
    setCustomerName("");
    setFName("");
    setLName("");
    setEmail("");
    setContactNo("");
    setCurrentEmail("");
    setCurrentContactNo("");
    setIsUpdateModalOpen(false);
  };

  const updateUserAction = async () => {
    if (fName === "") {
      setFNameError("Required");
      return;
    } else if (lName === "") {
      setLNameError("Required");
      return;
    } else if (email === "") {
      setEmailError("Required");
      return;
    } else if (!validateEmail(email)) {
      setEmailError("Invalid email");
      return;
    }
    const emailExists = await isEmailExists(email);
    if (emailExists) return;

    const mobileExists = await isMobileExists(contactNo);
    if (mobileExists) return;

    try {
      const data = {
        name: customerName,
        firstName: fName,
        lastName: lName,
        email: selectedCustomer[0]?.email,
        contactNo: contactNo,
        id: custId,
      };
      dispatch(UPDATE_CUSTOMERS(data));
      setIsUpdateModalOpen(false);
    } catch (error) {
      console.log(error);

      return;
    }
  };

  const resetPasswordAction = async () => {
    if (resetPassword === "") {
      setresetPasswordError("Required");
      return;
    }
    // if (!validateEmail(resetPassword)) {
    //   setresetPasswordError("Invalid email");
    //   return;
    // }

    const data = {
      custId: params?.id,
      email: selectedCustomer[0]?.email,
      password: resetPassword,
    };
    const response = await instance.post(RESET_PASSWORD_URL, data);
    if (response?.data?.type === "error") {
      toast.error(response?.data?.message);
    } else {
      toast.success(response?.data?.message);
      setIsEditableModalOpen(false);
    }
  };

  return (
    <div>
      <div>
        <h4 style={{ fontWeight: "600" }}>
          {isLoading ? "-----------" : selectedCustomer[0]?.fullName}
        </h4>
        <div className="text-secondary">
          {isLoading ? "-----------" : selectedCustomer[0]?.email}
        </div>
        <div className="text-secondary">
          {isLoading ? "-----------" : selectedCustomer[0]?.contact_no}
        </div>
      </div>
      {!isLoading && (
        <div className="d-flex gap-2 justify-content-end">
          <Button
            onClick={() => {
              setCustId(selectedCustomer[0]?._id);
              setCustomerName(selectedCustomer[0]?.fullName);
              setFName(selectedCustomer[0]?.fullName?.split(" ")[0]);
              setLName(selectedCustomer[0]?.fullName?.split(" ")[1] || "");
              setEmail(selectedCustomer[0]?.email);
              setCurrentEmail(selectedCustomer[0]?.email);
              setContactNo(selectedCustomer[0]?.contact_no);
              setCurrentContactNo(selectedCustomer[0]?.contact_no);
              setIsUpdateModalOpen(true);
            }}
          >
            Update User
          </Button>
          <Button
            style={resetPasswordUserStyle}
            onClick={() => {
              //   setResetPassword(selectedCustomer[0]?.email);
              setIsEditableModalOpen(true);
            }}
          >
            {" "}
            Reset Password
          </Button>
          <Button
            loading={isSendingPassword}
            style={resetPasswordUserStyle}
            onClick={() => !isSendingPassword && sendPasswordLink()}
          >
            {isSendingPassword ? "Sending..." : "Resend Password Link"}
          </Button>
          <Tooltip title="Coming Soon.">
            <Button disabled style={deleteUserStyle}>
              Delete User
            </Button>
          </Tooltip>
        </div>
      )}
      <Modal
        centered
        open={isUpdateModalOpen}
        title="Update customer"
        okText="Update"
        onCancel={closeEditModalBox}
        onOk={updateUserAction}
      >
        <div className="d-flex flex-column gap-3">
          <div>
            <small>First Name</small>
            <Input
              value={fName}
              onChange={(e) => {
                setFNameError("");
                setFName(sanitizeName(e.target.value));
              }}
            />
            <div className="text-danger">{fNameError}</div>
          </div>
          <div>
            <small>Last name</small>
            <Input
              value={lName}
              onChange={(e) => {
                setLNameError("");
                setLName(sanitizeName(e.target.value));
              }}
            />{" "}
            <div className="text-danger">{lNameError}</div>
          </div>
          <div>
            <small>Email </small>
            <Input
              value={email}
              onBlur={() => {
                isEmailExists(email);
              }}
              onChange={(e) => {
                setEmailError("");
                setEmail(sanitizeEmail(e.target.value));
              }}
            />{" "}
            <div className="text-danger">{emailError}</div>
          </div>
          <div>
            <small>Contact No </small>
            <PhoneInput
              country={"us"}
              className="w-100"
              value={contactNo}
              onBlur={() => {
                isMobileExists(contactNo);
              }}
              onChange={(e) => {
                setContactNoError("");
                setContactNo(e);
              }}
            />{" "}
            <div className="text-danger">{contactNoError}</div>
            {/* <Input
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
            /> */}
          </div>
        </div>
      </Modal>
      <Modal
        centered
        open={isEditableModalOpen}
        title="Reset Password"
        onCancel={() => {
          setResetPassword("");
          setIsEditableModalOpen(false);
        }}
        okText="Reset"
        onOk={resetPasswordAction}
      >
        <div>
          <small>Password</small>
          <Input
            value={resetPassword}
            onChange={(e) => {
              setresetPasswordError("");
              setResetPassword(e.target.value);
            }}
          />
          <div className="text-danger">{resetPasswordError}</div>
        </div>
      </Modal>
    </div>
  );
}

export default ClientManageContainer;
