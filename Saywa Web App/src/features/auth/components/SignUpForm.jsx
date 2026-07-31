import { Button } from "@mui/material";
import { useDispatch } from "react-redux";
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';
import PhoneInput from "react-phone-input-2";
import SignUpAutoCompleteWidget from "./SignUpAutoCompleteWidget";
import { CHECK_EXIST_MOBILE_USER, CHECK_EXIST_USER } from '@/shared/config/apiConst';
import { instance } from '@/shared/api/apiClient';

function SignUpForm({
  authFormTitle,
  fName,
  setFName,
  lName,
  setLName,
  contactNumber,
  setContactNumber,
  authEmail,
  setAuthEmail,
  setAuthPassword,
  addressLine1,
  setAddressLine1,
  addressLine2,
  setAddressLine2,
  addressLine3,
  setAddressLine3,
  addressLine4,
  setAddressLine4,
  zipCode,
  setZipCode,
  setAuthError,
  sanitizeName,
  sanitizeEmail,
  sanitizePlaceName,
  validateEmail,
  isMobileExist,
  setIsMobileExist,
  signUpEmailError,
  setSignUpEmailError,
  signUpPasswordError,
  setSignUpPasswordError,
  signUpLoading,
  signupAction,
  setContainerType,
  setSignUpContainer,
}) {
  const dispatch = useDispatch();

  return (
    <>
      <h4 className="text-center mb-4">
        <strong style={{ color: "#7d7d7dff" }}>{authFormTitle}</strong>
      </h4>
      <input
        placeholder="First Name"
        className="emptyInput p-2"
        value={fName}
        onChange={(e) => {
          setAuthError("");
          setFName(sanitizeName(e.target.value));
        }}
      />
      <input
        placeholder="Last Name"
        className="emptyInput p-2"
        value={lName}
        onChange={(e) => {
          setAuthError("");
          setLName(sanitizeName(e.target.value));
        }}
      />
      <PhoneInput
        className="emptyInput"
        country={"us"}
        onlyCountries={["us", "ca"]}
        value={contactNumber}
        inputStyle={{
          color: "#fff",
          fontSize: "14px",
        }}
        onChange={(phone) => {
          const digits = String(phone || "").replace(/\D/g, "");
          setAuthError("");
          setContactNumber(digits);
          if (digits.length >= 8) {
            instance
              .post(CHECK_EXIST_MOBILE_USER, {
                phoneNumber: digits,
              })
              .then((response) => {
                if (response.data === "Exist") {
                  setIsMobileExist(true);
                } else {
                  setIsMobileExist(false);
                }
              });
          } else {
            setIsMobileExist(false);
          }
        }}
      />
      <small className="text-danger">
        {isMobileExist ? "Contact number already exists" : ""}
      </small>
      <input
        placeholder="Email"
        className="emptyInput p-2"
        value={authEmail}
        onBlur={() => {
          if (
            authEmail === undefined ||
            authEmail === null ||
            authEmail === ""
          ) {
          } else if (validateEmail(authEmail)) {
            setSignUpEmailError("");
          } else {
            setSignUpEmailError("Invalid email");
          }
        }}
        onChange={(e) => {
          setAuthError("");
          setAuthEmail(sanitizeEmail(e.target.value));
          setSignUpEmailError("");

          instance
            .post(CHECK_EXIST_USER, {
              email: e.target.value,
            })
            .then((response) => {
              if (response.data === "Exist") {
                setSignUpEmailError("Email already exists");
              }
            });
        }}
      />{" "}
      <small className="text-danger">{signUpEmailError}</small>
      <input
        placeholder="Password"
        type="password"
        className="emptyInput p-2"
        onChange={(e) => {
          setSignUpPasswordError("");
          setAuthPassword(e.target.value);
        }}
      />
      <small className="text-danger">{signUpPasswordError}</small>
      <hr />
      <SignUpAutoCompleteWidget
        placeholder="Street"
        value={addressLine1}
        onChange={(e) => {
          setAddressLine1(e?.streetVal);
          setAddressLine3(e?.city);
          setAddressLine4(e?.state);
          setZipCode(e?.zip);
        }}
      />
      <input
        placeholder="Apartment"
        className="emptyInput p-2"
        value={addressLine2}
        onChange={(e) => setAddressLine2(sanitizePlaceName(e.target.value))}
      />
      <input
        className="emptyInput p-2"
        type="text"
        placeholder="City"
        value={addressLine3}
        onChange={(e) => setAddressLine3(sanitizePlaceName(e.target.value))}
      />
      <input
        className="emptyInput p-2"
        placeholder="State"
        value={addressLine4}
        onChange={(e) => setAddressLine4(sanitizePlaceName(e.target.value))}
      />
      <input
        placeholder="Zip Code"
        className="emptyInput p-2"
        value={zipCode}
        onChange={(e) => setZipCode(sanitizePlaceName(e.target.value))}
      />
      <Button
        loading={signUpLoading}
        variant="contained"
        style={{ background: "black", marginBlock: "10px" }}
        onClick={() => {
          !signUpLoading && signupAction();
        }}
      >
        {signUpLoading ? "Please wait..." : "Sign Up"}
      </Button>
      <div style={{ fontSize: "13px", color: "#7d7d7dff" }}>
        Already have an account? &nbsp;
        <span
          style={{ cursor: "pointer", fontSize: "13px", color: "#c19b65" }}
          onClick={() => {
            setAuthError("");
            dispatch(setAuthFormTitle("Sign In"));
            setContainerType("login");
            dispatch(setAuthModalContainerType("login"));
            setSignUpContainer(false);
          }}
        >
          Click Here
        </span>
        &nbsp; to Login
      </div>
    </>
  );
}

export default SignUpForm;
