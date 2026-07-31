import { Button } from "@mui/material";
import loginImage from '@/images/Asset1.png';
import { useDispatch } from "react-redux";
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import PhoneInput from "react-phone-input-2";
import SignUpAutoCompleteWidget from "./SignUpAutoCompleteWidget";
import { CHECK_EXIST_MOBILE_USER } from '@/shared/config/apiConst';
import { instance } from '@/shared/api/apiClient';

function SignInForm({
  authFormTitle,
  authEmail,
  setAuthEmail,
  setAuthPassword,
  setAuthError,
  sanitizeEmail,
  sanitizeName,
  sanitizePlaceName,
  loginAction,
  newUserNameBox,
  setNewUserNameBox,
  formik,
  signUpLoading,
  setSignUpContainer,
  setContainerType,
  setIsMobileExist,
}) {
  const dispatch = useDispatch();

  if (newUserNameBox) {
    return (
      <div>
        <h4 class="text-center mb-4">
          <strong style={{ color: "#7d7d7dff" }}>
            Update profile info
          </strong>
        </h4>
        <form onSubmit={formik.handleSubmit} autoComplete="off">
          <div className="text-start mt-2 emptyInput">
            <small>First name</small>
            <input
              className="emptyInput p-2 my-1"
              placeholder="First name"
              id={"firstName"}
              name={"firstName"}
              value={formik.values.firstName}
              onChange={(e) => {
                const sanitizeNameValue = sanitizeName(e.target.value);
                formik.setFieldValue("firstName", sanitizeNameValue);
              }}
              onBlur={() => formik.setFieldTouched("firstName", true)}
            />
          </div>
          <small className="text-danger error ">
            {formik.touched.firstName && formik.errors.firstName}
          </small>
          <div className="text-start mt-2 emptyInput">
            <small>Last name</small>
            <input
              className="emptyInput p-2 my-1"
              placeholder="Last name"
              id={"lastName"}
              name={"lastName"}
              value={formik.values.lastName}
              onChange={(e) => {
                const sanitizeNameValue = sanitizeName(e.target.value);
                formik.setFieldValue("lastName", sanitizeNameValue);
              }}
              onBlur={() => formik.setFieldTouched("lastName", true)}
            />
          </div>
          <small className="text-danger error ">
            {formik.touched.lastName && formik.errors.lastName}
          </small>
          <div className="text-start mt-2 emptyInput">
            <small>Contact No</small>
            <PhoneInput
              className="emptyInput mb-1"
              country={"us"}
              onlyCountries={["us", "ca"]}
              inputStyle={{
                color: "#fff",
                fontSize: "14px",
              }}
              value={formik.values.phoneNumber}
              onChange={(phone) => {
                const digits = String(phone || "").replace(/\D/g, "");
                formik.setFieldValue("phoneNumber", digits);
                if (digits.length < 8) {
                  setIsMobileExist(false);
                  return;
                }
                instance
                  .post(CHECK_EXIST_MOBILE_USER, {
                    phoneNumber: digits,
                  })
                  .then((response) => {
                    if (response.data === "Exist") {
                      formik.setFieldError(
                        "phoneNumber",
                        "Phone number already in use"
                      );
                      setIsMobileExist(true);
                    } else {
                      formik.setFieldTouched("phoneNumber", true);
                      setIsMobileExist(false);
                    }
                  });
              }}
            />
          </div>
          <small className="text-danger error">
            {formik.touched.phoneNumber && formik.errors.phoneNumber}
          </small>
          <div className="text-start mt-2 emptyInput">
            <small>Street</small>
            <SignUpAutoCompleteWidget
              placeholder="Street name"
              value={formik.values.addressLine1}
              onChange={(e) => {
                formik.setFieldValue("addressLine1", e?.streetVal);
                formik.setFieldValue("addressLine3", e?.city);
                formik.setFieldValue("addressLine4", e?.state);
                formik.setFieldValue("zipCode", e?.zip);
              }}
            />
          </div>
          <div className="text-danger error">
            {formik.touched.addressLine1 && formik.errors.addressLine1}
          </div>{" "}
          <div className="text-start mt-2 emptyInput">
            <small>Apartment</small>
            <input
              className="emptyInput p-2 my-1"
              placeholder="Apartment name"
              id={"addressLine2"}
              name={"addressLine2"}
              value={formik.values.addressLine2}
              onChange={(e) => {
                const sanitizeaddressLine2Value = sanitizePlaceName(
                  e.target.value
                );
                formik.setFieldValue(
                  "addressLine2",
                  sanitizeaddressLine2Value
                );
              }}
              onBlur={() => formik.setFieldTouched("addressLine2", true)}
            />
          </div>
          <div className="text-danger error">
            {formik.touched.addressLine2 && formik.errors.addressLine2}
          </div>{" "}
          <div className="text-start mt-2 emptyInput">
            <small>City</small>
            <input
              className="emptyInput pt-2"
              placeholder="City name"
              value={formik.values.addressLine3}
              onChange={(e) => {
                const sanitizeaddressLine3Value = sanitizePlaceName(
                  e.target.value
                );
                formik.setFieldValue(
                  "addressLine3",
                  sanitizeaddressLine3Value
                );
              }}
            />
          </div>
          <div style={{ height: "4px" }} />
          <div className="text-start mt-2 emptyInput">
            <small>State</small>
            <input
              className="emptyInput pt-2"
              placeholder="State name"
              value={formik.values.addressLine4}
              onChange={(e) => {
                const sanitizeaddressLine4Value = sanitizePlaceName(
                  e.target.value
                );
                formik.setFieldValue(
                  "addressLine4",
                  sanitizeaddressLine4Value
                );
              }}
            />
          </div>
          <div className="text-danger error">
            {formik.touched.addressLine4 && formik.errors.addressLine4}
          </div>{" "}
          <div className="text-start mt-2 emptyInput">
            <small>Zip Code</small>
            <input
              className="emptyInput p-2 my-1"
              placeholder="Zip Code"
              id={"zipCode"}
              name={"zipCode"}
              value={formik.values.zipCode}
              onChange={(e) => {
                const sanitizezipCodeValue = sanitizePlaceName(
                  e.target.value
                );
                formik.setFieldValue("zipCode", sanitizezipCodeValue);
              }}
              onBlur={() => formik.setFieldTouched("zipCode", true)}
            />
          </div>
          <div className="text-danger error">
            {formik.touched.zipCode && formik.errors.zipCode}
          </div>{" "}
          <div style={{ height: "4px" }} />
          <Button
            className="my-2"
            variant="contained"
            style={{ background: "black" }}
            onClick={formik.handleSubmit}
          >
            {signUpLoading ? "Please wait..." : "Update Profile"}
          </Button>
        </form>
        <div
          className="text-secondary"
          style={{ cursor: "pointer" }}
          onClick={() => {
            setAuthError("");
            setContainerType("login");
            dispatch(setAuthModalContainerType("login"));
            setSignUpContainer(false);
            setNewUserNameBox(false);
          }}
        >
          Back to login
        </div>
      </div>
    );
  }

  return (
    <div>
      <img
        src={loginImage}
        alt=""
        style={{
          width: "150px",
          marginBottom: "20px",
          marginTop: "30px",
        }}
      />
      <h4 className="text-center mb-4">
        <strong style={{ color: "#7d7d7dff" }}>{authFormTitle}</strong>
      </h4>

      <input
        type="text"
        placeholder="Email"
        className="emptyInput p-2"
        value={authEmail}
        onChange={(e) => {
          setAuthError("");
          setAuthEmail(sanitizeEmail(e.target.value));
        }}
      />
      <div style={{ padding: "5px" }}></div>
      <input
        placeholder="Password"
        type="password"
        className="emptyInput p-2"
        onChange={(e) => {
          setAuthError("");
          setAuthPassword(e.target.value);
        }}
      />
      <div
        className="text-end"
        style={{
          cursor: "pointer",
          fontSize: "13px",
          paddingBlock: "15px",
          color: "#c19b65",
        }}
        onClick={() => {
          dispatch(setAuthFormTitle("Reset Password"));
          setContainerType("restPassword");
          dispatch(setAuthModalContainerType("restPassword"));
          setSignUpContainer(false);
          setAuthError("");
        }}
      >
        Forgot password?
      </div>
      <Button
        variant="contained"
        style={{ background: "black", width: "100%" }}
        onClick={() => loginAction()}
      >
        Login
      </Button>
      <div
        style={{
          fontSize: "13px",
          paddingBlock: "15px",
          color: "#7d7d7dff",
        }}
      >
        Don't have an account?{" "}
        <span
          style={{
            cursor: "pointer",
            fontSize: "13px",
            color: "#c19b65",
          }}
          onClick={() => {
            setAuthError("");
            dispatch(setAuthFormTitle("Sign Up"));
            setContainerType("signUp");
            dispatch(setAuthModalContainerType("signUp"));
            setAuthEmail("");
            setAuthPassword("");
            setSignUpContainer(true);
          }}
        >
          Click Here{" "}
        </span>
        to signup
      </div>
    </div>
  );
}

export function SignInGoogleSection({
  googleSigninButtonLoading,
  signInNewMethod,
}) {
  return (
    <div className="d-flex flex-column align-items-center gap-3">
      <div className="d-flex">
        <hr className="w-100" />
        <div style={{ fontSize: "14px", fontWeight: "600" }}>Or</div>
        <hr className="w-100" />
      </div>
      <div className="text-center">
        {!googleSigninButtonLoading ? (
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const decoded = jwtDecode(credentialResponse.credential);

              signInNewMethod(decoded);
            }}
            onError={() => {
              console.log("Login Failed");
            }}
            text=""
          />
        ) : (
          <div
            style={{
              color: "black",
              background: "white",
              borderRadius: "5px",
              padding: "10px 15px",
              cursor: "not-allowed",
            }}
          >
            Please wait...
          </div>
        )}
      </div>
    </div>
  );
}

export default SignInForm;
