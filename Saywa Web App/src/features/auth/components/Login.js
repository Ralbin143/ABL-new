import {
  getAuth,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useState, useEffect } from "react";
import { auth } from '@/shared/config/firebase';
import Cookies from "js-cookie";
import { apiClient } from '@/shared/api/apiClient';
import {
  SIGNUP_WITH_EMAIL,
  SIGN_IN_WITH_GOOGLE,
  CHECK_EXIST_USER,
  RESET_PASSWORD_LINK,
} from '@/shared/config/apiConst';
import { Alert } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  authRefresh,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';
import * as yup from "yup";
import { useFormik } from "formik";
import { useJsApiLoader } from "@react-google-maps/api";
import AppModal from '@/shared/ui/AppModal';
import "./Login.css";
import SignInForm, { SignInGoogleSection } from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ForgotPasswordForm from "./ForgotPasswordForm";
import { getEnv } from "@/shared/lib/env";

const libraries = ["places"];

function Login() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: getEnv("GOOGLE_MAPS_API_KEY"),
    libraries: libraries,
  });

  const [authError, setAuthError] = useState("");
  const [fullName, setFullName] = useState("");
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [signUpLoading, setSignUpLoading] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [signUpContainer, setSignUpContainer] = useState(false);
  const [resetPasswordEmail, setResetPasswordEmail] = useState("");
  const [restPasswordLoading, setRestPasswordLoading] = useState(false);
  const [restEmailError, setRestEmailError] = useState();
  const [googleSignUpError, setGoogleSignUpError] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setSignUpContainer(false);
      setSignUpLoading(false);
    }, 100);
  }, []);

  const [containerTypea, setContainerType] = useState("login");
  const { containerType, authFormTitle } = useSelector(
    (state) => state?.authRefresh
  );

  const [isMobileExist, setIsMobileExist] = useState(false);
  const [isEmailExists, setIsEmailExists] = useState(false);
  const [signUpEmailError, setSignUpEmailError] = useState("");
  const [signUpPasswordError, setSignUpPasswordError] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressLine3, setAddressLine3] = useState("");
  const [addressLine4, setAddressLine4] = useState("");
  const [zipCode, setZipCode] = useState("");

  const [passwordResetSuccessmessage, setPasswordResetSuccessmessage] =
    useState(false);
  const [googleSigninButtonLoading, setGoogleSigninButtonLoading] =
    useState(false);

  const [newUserUpdateName, setNewUserUpdateName] = useState();
  const [newUserNameBox, setNewUserNameBox] = useState(false);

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

  const validationSchema = yup.object({
    firstName: yup
      .string()
      .required("First Name is Required")
      .matches(noEmojiRegex, "Emojis are not allowed in name"),
    lastName: yup
      .string()
      .required("Last Name is Required")
      .matches(noEmojiRegex, "Emojis are not allowed in name"),
    zipCode: yup.string().required("Required"),
  });
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      addressLine1: "",
      addressLine2: "",
      addressLine3: "",
      addressLine4: "",
      zipCode: "",
    },

    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const phoneDigits = String(values.phoneNumber || "").replace(/\D/g, "");
      if (!phoneDigits || phoneDigits.length < 8) {
        formik.setFieldError("phoneNumber", "Phone Number is Required");
        return;
      }
      if (!values.firstName?.trim() || !values.lastName?.trim()) {
        formik.setFieldError("firstName", "First and Last Name are Required");
        return;
      }

      try {
        setSignUpLoading(true);
        const payload = {
          ...newUserUpdateName,
          ...values,
          fullName: `${values.firstName} ${values.lastName}`.trim(),
          phoneNumber: phoneDigits,
        };
        instance
          .post(SIGN_IN_WITH_GOOGLE, payload)
          .then((result) => {
            setGoogleSigninButtonLoading(true);
            dispatch(authRefresh(true));
            setTimeout(() => {
              dispatch(authRefresh(false));
            }, 100);

            const data = {
              uid: result.data[0].user_id,
              fullName: result.data[0].fullName,
              email: result.data[0].email,
              phoneNumber: result.data[0].contact_no,
              userImage: result.data[0].userImage,
              avatar: result.data[0].userImage,
            };

            Cookies.set("photoURL", result.data[0].userImage, { expires: 7 });
            Cookies.set("udtl", JSON.stringify(data), { expires: 7 });
            dispatch(authRefresh(true));
            setTimeout(() => {
              dispatch(authRefresh(false));
            }, 100);
            setSignUpLoading(false);
          });
      } catch (error) {
        setSignUpLoading(false);
        console.error("submission failed", error);
      }
    },
  });
  useEffect(() => {
    if (newUserUpdateName?.fullName) {
      const name = newUserUpdateName.fullName.trim();

      const nameParts = name.split(" ").filter(Boolean);

      const firstName = nameParts[0] || "";
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

      formik.setValues({
        firstName,
        lastName,
        phoneNumber: newUserUpdateName?.phoneNumber || "",
      });
    }
  }, [newUserUpdateName]);

  const signupAction = async () => {
    setSignUpLoading(true);
    if (fName === "") {
      setAuthError("First name required");
      setSignUpLoading(false);
      return;
    } else if (lName === "") {
      setAuthError("Last name required");
      setSignUpLoading(false);
      return;
    } else if (contactNumber === "") {
      setAuthError("Contact Number required");
      setSignUpLoading(false);
      return;
    } else if (String(contactNumber || "").replace(/\D/g, "").length < 8) {
      setAuthError("Valid contact number is required");
      setSignUpLoading(false);
      return;
    } else if (isMobileExist) {
      setAuthError("Contact Number already in use");
      setSignUpLoading(false);
      return;
    } else if (
      authEmail === undefined ||
      authEmail === null ||
      authEmail === ""
    ) {
      setAuthError("Email required");
      setSignUpLoading(false);
      return;
    } else if (!validateEmail(authEmail)) {
      setAuthError("Invalid email");
      setSignUpLoading(false);
      return;
    } else if (isEmailExists) {
      setAuthError("Email already exits");
      setSignUpLoading(false);
      return;
    } else if (authPassword === "") {
      setSignUpPasswordError("Password required");
      setSignUpLoading(false);
      return;
    } else if (addressLine1 === "") {
      setAuthError("Street required");
      setSignUpLoading(false);
      return;
    } else if (addressLine3 === "") {
      setAuthError("City Required");
      setSignUpLoading(false);
      return;
    } else if (addressLine4 === "") {
      setAuthError("State Required");
      setSignUpLoading(false);
      return;
    } else if (zipCode === "") {
      setAuthError("Zip Code Required");
      setSignUpLoading(false);
      return;
    } else {
      try {
        const displayName = `${fName} ${lName}`.trim();
        setFullName(displayName);
        const data = {
          fullName: displayName,
          firstName: fName,
          lastName: lName,
          email: authEmail,
          password: authPassword,
          contactNumber: String(contactNumber || "").replace(/\D/g, ""),
          addressLine1,
          addressLine2,
          addressLine3,
          addressLine4,
          zipCode,
        };

        apiClient.post(SIGNUP_WITH_EMAIL, data).then((response) => {
          setAuthError("");
          setSignUpContainer(false);
          setSignUpLoading(false);
          dispatch(setAuthModalContainerType("login"));
          setContainerType("login");
        });
      } catch (error) {
        switch (error.message) {
          case "Firebase: Error (auth/missing-password).":
            setAuthError("Password cannot be empty");
            break;
          case "Firebase: Error (auth/invalid-email).":
            setAuthError("Invalid Email");
            break;
          case "Firebase: Password should be at least 6 characters (auth/weak-password).":
            setAuthError("Password should be at least 6 characters.");
            break;
          case "Firebase: Error (auth/email-already-in-use).":
            setAuthError("Email already in use.");
            break;
          default:
            break;
        }
        setSignUpLoading(false);
      }
    }
  };

  const restPasswordAction = async () => {
    setRestPasswordLoading(true);
    if (resetPasswordEmail === "") {
      setRestEmailError("Please enter email");
      setRestPasswordLoading(false);
    } else {
      try {
        const googleEmailData = {
          email: resetPasswordEmail,
        };

        instance
          .post(CHECK_EXIST_USER, googleEmailData)
          .then(async (result) => {
            if (result.data == "Exist") {
              const data = {
                email: resetPasswordEmail,
              };
              const response = await apiClient.post(RESET_PASSWORD_LINK, data);
              setPasswordResetSuccessmessage(response?.data?.message);
            } else {
              setPasswordResetSuccessmessage(false);
              setRestPasswordLoading(false);
              setRestEmailError("Email not found. Please create an account.");
            }
          });
      } catch (error) {
        setRestEmailError("Sorry, something went wrong");
        setRestPasswordLoading(false);
      }
    }
  };

  const dispatch = useDispatch();

  const loginAction = async () => {
    try {
      await signInWithEmailAndPassword(auth, authEmail, authPassword)
        .then((response) => {
          sessionStorage.setItem("photoURL", "No Image");
          sessionStorage.setItem("udtl", JSON.stringify(response));

          const data = {
            uid: response.user.uid,
            fullName: response.user.displayName,
            email: response.user.email,
            phoneNumber: response.user.phoneNumber,
            userImage: response.user.photoURL,
          };

          Cookies.set("photoURL", "No Image", { expires: 7 });
          Cookies.set("udtl", JSON.stringify(data), { expires: 7 });

          dispatch(authRefresh(true));
          setTimeout(() => {
            dispatch(authRefresh(false));
          }, 100);
        })
        .catch((err) => {
          if (err.message === "Firebase: Error (auth/user-not-found)") {
            setAuthError("User Not found");
          } else {
            setAuthError("Username or password are not matching");
          }
        });
    } catch (error) {}
  };

  const signInNewMethod = (datax) => {
    setGoogleSigninButtonLoading(true);

    const data = {
      uid: datax.sub,
      fullName: datax.name,
      email: datax.email,
      phoneNumber: "",
      userImage: datax.picture,
      avatar: datax.picture,
    };
    setNewUserUpdateName(data);
    const googleEmailData = {
      email: datax.email,
    };

    apiClient.post(CHECK_EXIST_USER, googleEmailData).then((result) => {
      if (result.data == "Exist") {
        setNewUserNameBox(false);

        apiClient.post(SIGN_IN_WITH_GOOGLE, data).then((result) => {
          if (datax.sub !== result?.data[0]?.user_id) {
            setGoogleSignUpError(true);
            return;
          }

          dispatch(authRefresh(true));
          setTimeout(() => {
            dispatch(authRefresh(false));
          }, 100);

          const data = {
            uid: datax.sub,
            fullName: datax.name,
            email: datax.email,
            phoneNumber: "",
            userImage: datax.picture,
          };

          Cookies.set("photoURL", datax.picture, { expires: 7 });
          Cookies.set("udtl", JSON.stringify(data), { expires: 7 });
          dispatch(authRefresh(true));
          setTimeout(() => {
            dispatch(authRefresh(false));
          }, 100);
        });
        setGoogleSigninButtonLoading(false);
      } else {
        setNewUserNameBox(true);
        setGoogleSigninButtonLoading(false);
      }
    });
  };

  const updateUserProfileFirebase = (data) => {
    const auth = getAuth();

    const { uid, fullName, email, contactNumber } = data;

    updateProfile(auth.currentUser, {
      displayName: fullName,
      email,
    })
      .then((response) => {})
      .catch((error) => {});
  };

  const renderForm = () => {
    if (!isLoaded) {
      return <div className="text-center">Loading...</div>;
    }
    if (containerType === "login") {
      return (
        <SignInForm
          authFormTitle={authFormTitle}
          authEmail={authEmail}
          setAuthEmail={setAuthEmail}
          setAuthPassword={setAuthPassword}
          setAuthError={setAuthError}
          sanitizeEmail={sanitizeEmail}
          sanitizeName={sanitizeName}
          sanitizePlaceName={sanitizePlaceName}
          loginAction={loginAction}
          newUserNameBox={newUserNameBox}
          setNewUserNameBox={setNewUserNameBox}
          formik={formik}
          signUpLoading={signUpLoading}
          setSignUpContainer={setSignUpContainer}
          setContainerType={setContainerType}
          setIsMobileExist={setIsMobileExist}
        />
      );
    } else if (containerType === "restPassword") {
      return (
        <ForgotPasswordForm
          authFormTitle={authFormTitle}
          resetPasswordEmail={resetPasswordEmail}
          setResetPasswordEmail={setResetPasswordEmail}
          restEmailError={restEmailError}
          setRestEmailError={setRestEmailError}
          passwordResetSuccessmessage={passwordResetSuccessmessage}
          setPasswordResetSuccessmessage={setPasswordResetSuccessmessage}
          restPasswordLoading={restPasswordLoading}
          restPasswordAction={restPasswordAction}
          sanitizeEmail={sanitizeEmail}
          setAuthError={setAuthError}
          setContainerType={setContainerType}
          setSignUpContainer={setSignUpContainer}
        />
      );
    } else if (containerType === "signUp") {
      return (
        <SignUpForm
          authFormTitle={authFormTitle}
          fName={fName}
          setFName={setFName}
          lName={lName}
          setLName={setLName}
          contactNumber={contactNumber}
          setContactNumber={setContactNumber}
          authEmail={authEmail}
          setAuthEmail={setAuthEmail}
          setAuthPassword={setAuthPassword}
          addressLine1={addressLine1}
          setAddressLine1={setAddressLine1}
          addressLine2={addressLine2}
          setAddressLine2={setAddressLine2}
          addressLine3={addressLine3}
          setAddressLine3={setAddressLine3}
          addressLine4={addressLine4}
          setAddressLine4={setAddressLine4}
          zipCode={zipCode}
          setZipCode={setZipCode}
          setAuthError={setAuthError}
          sanitizeName={sanitizeName}
          sanitizeEmail={sanitizeEmail}
          sanitizePlaceName={sanitizePlaceName}
          validateEmail={validateEmail}
          isMobileExist={isMobileExist}
          setIsMobileExist={setIsMobileExist}
          signUpEmailError={signUpEmailError}
          setSignUpEmailError={setSignUpEmailError}
          signUpPasswordError={signUpPasswordError}
          setSignUpPasswordError={setSignUpPasswordError}
          signUpLoading={signUpLoading}
          signupAction={signupAction}
          setContainerType={setContainerType}
          setSignUpContainer={setSignUpContainer}
        />
      );
    }
    return null;
  };

  return (
    <div>
      <div className="text-center d-flex flex-column gap-2">
        {authError ? <Alert severity="error">{authError}</Alert> : ""}

        {renderForm()}
        {newUserNameBox ? (
          ""
        ) : (
          <SignInGoogleSection
            googleSigninButtonLoading={googleSigninButtonLoading}
            signInNewMethod={signInNewMethod}
          />
        )}
      </div>
      <AppModal
        open={googleSignUpError}
        centered
        footer={false}
        closeIcon={false}
        onCancel={() => {
          setGoogleSignUpError(false);
        }}
      >
        <div className="d-flex flex-column align-items-center">
          <div className="text-center text-danger">
            This email uses password login. Please sign in with your email and
            password.
          </div>
          <div
            className="mt-3"
            style={{
              background: "black",
              color: "white",
              padding: "5px 10px",
              minWidth: "100px",
              textAlign: "center",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => {
              setGoogleSignUpError(false);
            }}
          >
            OK
          </div>
        </div>
      </AppModal>
    </div>
  );
}

export default Login;
