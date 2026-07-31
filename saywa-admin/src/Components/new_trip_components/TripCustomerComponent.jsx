import { Button, CircularProgress, TextField } from "@mui/material";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import {
  ALLCUSTOMERS,
  LIVECUSTOMERS,
  selectCustomer,
} from "../../store/Customers/CustomerSlice";
import { auth } from "../../Const/Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
  ADMIN_SIGNUP_WITH_EMAIL,
  CHECK_EXIST_MOBILE_USER,
  CHECK_EXIST_USER,
  SIGNUP_WITH_EMAIL,
} from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";
import { LoadingButton } from "@mui/lab";
import { Pagination, Table } from "antd";
import PhoneInput from "react-phone-input-2";
import debounce from "lodash.debounce";

function TripCustomerComponent() {
  const dispatch = useDispatch();
  const { customers, isLoading } = useSelector((state) => state?.customer);

  const currentTabIndex = 1;

  const [customerTypeSelector, setCustomerTypeSelector] = useState("Existing");
  const [authError, setAuthError] = useState("");
  const [fullName, setFullName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [contactNoError, setContactNoError] = useState("");
  const [signUpLoading, setSignUpLoading] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [fName, setFName] = useState("");
  const [fNameError, setFNameError] = useState("");
  const [lName, setLName] = useState("");
  const [lNameError, setLNameError] = useState("");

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

  useEffect(() => {
    const data = {
      page: 1,
      per_page: 10,
    };
    dispatch(ALLCUSTOMERS(data));
  }, []);

  const paginationActions = (event) => {
    const data = {
      page: event,
      per_page: 10,
    };
    dispatch(ALLCUSTOMERS(data));
  };

  // const liveSearchAction = async (e) => {
  //   await dispatch(LIVECUSTOMERS({ searchKey: e }));
  // };

  const liveSearchAction = useCallback(
    debounce((value) => {
      dispatch(LIVECUSTOMERS({ searchKey: value }));
    }, 300),
    [],
  );

  const isEmailExists = (email) => {
    try {
      instance
        .post(CHECK_EXIST_USER, {
          email: email,
        })
        .then((response) => {
          if (response.data === "Exist") {
            setEmailError("Email exists");
            return true;
          } else {
            setEmailError("");
            return false;
          }
        });
    } catch (error) {
      setEmailError("Sorry, something went wrong");
      return true;
    }
  };

  const isMobileExists = (mobile) => {
    instance
      .post(CHECK_EXIST_MOBILE_USER, {
        phoneNumber: mobile,
      })
      .then((response) => {
        if (response.data === "Exist") {
          setContactNoError("Mobile number exists");
          return true;
        } else {
          setContactNoError("");
          return false;
        }
      });
  };

  const columns = [
    {
      title: "Customer Name",
      dataIndex: "fullName",
    },
    {
      title: "Contact no",
      dataIndex: "contact_no",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "",
      render: (row) => (
        <Button
          size="small"
          variant="contained"
          style={{ background: "#c19b65" }}
          color="success"
          onClick={() => {
            console.log(row);

            dispatch(selectCustomer(row));
            dispatch(changeTabIndexState(currentTabIndex));
          }}
        >
          Select
        </Button>
      ),
    },
  ];

  const existingCustomerContainer = () => {
    return (
      <div>
        <TextField
          size="small"
          placeholder="Search..."
          onChange={(e) => liveSearchAction(e.target.value)}
        />
        <div style={{ overflow: "auto" }}>
          <Table
            pagination={false}
            loading={isLoading}
            columns={columns}
            dataSource={customers?.data}
          />

          <div className="mt-3">
            <Pagination
              defaultCurrent={1}
              pageSize={customers?.pageSize || 10}
              total={customers?.total}
              onChange={(value) => paginationActions(value)}
            />
          </div>
        </div>
      </div>
    );
  };

  const signupAction = async () => {
    setSignUpLoading(true);
    // if (fullName === "") {
    //   setAuthError("Invalid name");
    //   setSignUpLoading(false);
    // }
    if (fName === "") {
      setFNameError("Required");
      setSignUpLoading(false);
      return;
    } else if (lName === "") {
      setLNameError("Required");
      setSignUpLoading(false);
      return;
    } else if (
      contactNumber === undefined ||
      contactNumber === null ||
      contactNumber === ""
    ) {
      setContactNoError("Invalid contact number");
      setSignUpLoading(false);
      return;
    } else if (!isMobileExists) {
      setContactNoError("Mobile nuumber exist");
      setSignUpLoading(false);
      return;
    } else if (authEmail === "") {
      setEmailError("Required");
      setSignUpLoading(false);
      return;
    } else if (!validateEmail(authEmail)) {
      setEmailError("Invalid email");
      setSignUpLoading(false);
      return;
    }
    if (isEmailExists(authEmail)) {
      setEmailError("Email exist");
      setSignUpLoading(false);
      return;
    } else if (
      authPassword === undefined ||
      authPassword === null ||
      authPassword === ""
    ) {
      setPasswordError("Password required");
      setSignUpLoading(false);
      return;
    } else {
      try {
        const data = {
          fullName: fullName,
          firstName: fName,
          lastName: lName,
          email: authEmail,
          contactNumber: contactNumber,
          password: authPassword,
        };

        const result = await instance.post(ADMIN_SIGNUP_WITH_EMAIL, data);
        setAuthError("");
        dispatch(selectCustomer(result.data.data));
        dispatch(changeTabIndexState(currentTabIndex));
      } catch (error) {
        setPasswordError(error?.response?.data?.message?.message);
        // console.log(error);

        switch (error) {
          case "Firebase: Error (auth/missing-password).":
            setAuthError("Password cannot be empty");
            setSignUpLoading(false);
            break;
          case "Firebase: Error (auth/invalid-password).":
            setAuthError("Invalid password");
            setSignUpLoading(false);
            break;
          case "Firebase: Error (auth/invalid-email).":
            setAuthError("Invalid Email");
            setSignUpLoading(false);
            break;
          case "Firebase: Password should be at least 6 characters (auth/weak-password).":
            setAuthError("Password should be at least 6 characters.");
            setSignUpLoading(false);
            break;
          case "Firebase: Error (auth/email-already-in-use).":
            setAuthError("Email already in use.");
            setSignUpLoading(false);
            break;
          default:
            break;
        }
        setSignUpLoading(false);
      }
    }
  };

  const newCustomerContainer = () => {
    return (
      <div>
        <div className="d-flex flex-wrap gap-3">
          <div>
            <small>First Name</small>
            <input
              type="text"
              className="form-control"
              value={fName}
              onChange={(e) => {
                setFNameError("");
                setFName(sanitizeName(e.target.value));
              }}
            />
            <div className="text-danger">{fNameError}</div>
          </div>
          <div>
            <small>Last Name</small>
            <input
              type="text"
              className="form-control"
              value={lName}
              onChange={(e) => {
                setLNameError("");
                setLName(sanitizeName(e.target.value));
              }}
            />
            <div className="text-danger">{lNameError}</div>
          </div>
          <div>
            <small>Contact No</small>
            <PhoneInput
              country={"us"}
              onBlur={() => {
                isMobileExists(contactNumber);
              }}
              onChange={(e) => {
                setContactNoError("");
                setContactNumber(e);
              }}
            />
            {/* <input
              type="number"
              className="form-control"
              inputMode="numeric"
              pattern="[0-9]*"
              onBlur={() => {
                isMobileExists(contactNumber);
              }}
              onChange={(e) => {
                setContactNoError("");
                setContactNumber(e.target.value);
              }}
            /> */}
            <div className="text-danger">{contactNoError}</div>
          </div>
          <div>
            <small>Email Id</small>
            <input
              type="text"
              className="form-control"
              value={authEmail}
              onBlur={() => {
                isEmailExists(authEmail);
              }}
              onChange={(e) => {
                setEmailError("");
                setAuthEmail(sanitizeEmail(e.target.value));
              }}
            />{" "}
            <div className="text-danger">{emailError}</div>
          </div>
          <div>
            <small>Password</small>
            <input
              type="text"
              className="form-control"
              onChange={(e) => {
                setPasswordError("");
                setAuthPassword(e.target.value);
              }}
            />{" "}
            <div className="text-danger">{passwordError}</div>
          </div>
        </div>
        <div className="text-end mt-4">
          <LoadingButton
            loading={signUpLoading}
            size="small"
            variant="contained"
            onClick={() => signupAction()}
          >
            Save & Select
          </LoadingButton>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="d-flex gap-3">
        <div className="d-flex gap-1">
          <input
            type="radio"
            id="existing-customer"
            checked={customerTypeSelector === "Existing" ? true : false}
            name="customer-type"
            onClick={() => setCustomerTypeSelector("Existing")}
          />
          <label
            htmlFor="existing-customer"
            onClick={() => setCustomerTypeSelector("Existing")}
          >
            Select Existing
          </label>
        </div>
        <div className="d-flex gap-1">
          <input
            type="radio"
            id="new-customer"
            name="customer-type"
            checked={customerTypeSelector === "New" ? true : false}
            onClick={() => setCustomerTypeSelector("New")}
          />
          <label
            htmlFor="new-customer"
            onClick={() => setCustomerTypeSelector("New")}
          >
            Create New
          </label>
        </div>
      </div>
      <div className="mt-2 pt-3 pb-3">
        {customerTypeSelector === "Existing"
          ? existingCustomerContainer()
          : newCustomerContainer()}
      </div>
    </div>
  );
}

export default TripCustomerComponent;
