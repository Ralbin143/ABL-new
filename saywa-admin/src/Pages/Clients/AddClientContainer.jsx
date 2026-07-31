import { Button, Input, Modal, message } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { instance } from "../../Const/ApiHeader";
import {
  ADMIN_SIGNUP_WITH_EMAIL,
  CHECK_EXIST_MOBILE_USER,
  CHECK_EXIST_USER,
} from "../../Const/ApiConst";
import { selectCustomer } from "../../store/Customers/CustomerSlice";
import PhoneInput from "react-phone-input-2";

function AddClientContainer() {
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [fName, setFName] = useState("");
  const [fNameError, setFNameError] = useState("");
  const [lName, setLName] = useState("");
  const [lNameError, setLNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isMobileExist, setIsMobileExist] = useState(false);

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

  const saveAction = async () => {
    const first = sanitizeName(fName).trim();
    const last = sanitizeName(lName).trim();
    const phoneDigits = String(phone || "").replace(/\D/g, "");

    if (!first) {
      setFNameError("Required");
      return;
    }
    if (!last) {
      setLNameError("Required");
      return;
    }
    if (!email) {
      setEmailError("Required");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("Invalid email");
      return;
    }
    if (!phoneDigits || phoneDigits.length < 8) {
      setPhoneError("Valid contact number is required");
      return;
    }
    if (isMobileExist) {
      setPhoneError("Mobile number already exists");
      return;
    }
    if (!password) {
      setPasswordError("Required");
      return;
    }
    if (!confirmPassword) {
      setConfirmPasswordError("Required");
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError("Password not match!");
      return;
    }

    try {
      setIsSaving(true);
      const displayName = `${first} ${last}`.trim();
      const data = {
        fullName: displayName,
        firstName: first,
        lastName: last,
        email: email,
        contactNumber: phoneDigits,
        password: confirmPassword,
      };

      const response = await instance.post(ADMIN_SIGNUP_WITH_EMAIL, data);
      dispatch(selectCustomer(response.data.data));
      setIsSaving(false);
      closeDrawer();
      window.location.reload();
    } catch (error) {
      setIsSaving(false);
      const apiMessage =
        error?.response?.data?.message ||
        error?.response?.data ||
        error?.message ||
        "Failed to create client";
      message.error(
        typeof apiMessage === "string" ? apiMessage : "Failed to create client"
      );
    }
  };

  const openDrawer = () => {
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setFName("");
    setFNameError("");
    setLName("");
    setLNameError("");
    setEmail("");
    setEmailError("");
    setPhone("");
    setPhoneError("");
    setPassword("");
    setPasswordError("");
    setConfirmPassword("");
    setConfirmPasswordError("");
    setIsMobileExist(false);
    setIsOpen(false);
  };

  return (
    <div>
      <Button type="primary" onClick={openDrawer}>
        Add Client
      </Button>
      <Modal
        centered={true}
        open={isOpen}
        onOk={() => {
          !isSaving && saveAction();
        }}
        onCancel={closeDrawer}
        okText={isSaving ? "Please wait..." : "Create"}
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
              placeholder="First Name"
            />
            <div className="text-danger">{fNameError}</div>
          </div>
          <div>
            <small>Last Name</small>
            <Input
              value={lName}
              onChange={(e) => {
                setLNameError("");
                setLName(sanitizeName(e.target.value));
              }}
              placeholder="Last Name"
            />
            <div className="text-danger">{lNameError}</div>
          </div>
          <div>
            <small>Email Address</small>
            <Input
              placeholder="Email"
              value={email}
              onBlur={() => {
                if (!email) return;
                instance
                  .post(CHECK_EXIST_USER, {
                    email: email,
                  })
                  .then((response) => {
                    if (response.data === "Exist") {
                      setEmailError("Email already exists");
                    }
                  });
              }}
              onChange={(e) => {
                setEmailError("");
                setEmail(sanitizeEmail(e.target.value));
              }}
            />
            <div className="text-danger">{emailError}</div>
          </div>
          <div>
            <small>Contact Number</small>
            <PhoneInput
              country={"us"}
              onlyCountries={["us", "ca"]}
              value={phone}
              onBlur={() => {
                const phoneDigits = String(phone || "").replace(/\D/g, "");
                if (!phoneDigits || phoneDigits.length < 8) return;
                instance
                  .post(CHECK_EXIST_MOBILE_USER, {
                    phoneNumber: phoneDigits,
                  })
                  .then((response) => {
                    if (response.data === "Exist") {
                      setPhoneError("Mobile number already exists");
                      setIsMobileExist(true);
                    } else {
                      setPhoneError("");
                      setIsMobileExist(false);
                    }
                  });
              }}
              onChange={(value) => {
                const digits = String(value || "").replace(/\D/g, "");
                setPhoneError("");
                setIsMobileExist(false);
                setPhone(digits);
              }}
            />
            <div className="text-danger">{phoneError}</div>
          </div>
          <div>
            <small>Password</small>
            <Input
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError("");
              }}
            />
            <div className="text-danger">{passwordError}</div>
          </div>
          <div>
            <small>Confirm Password</small>
            <Input
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setConfirmPasswordError("");
              }}
            />
            <div className="text-danger">{confirmPasswordError}</div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AddClientContainer;
