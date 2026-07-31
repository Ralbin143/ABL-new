import { useEffect, useRef, useState } from "react";
import { apiClient, instance } from '@/shared/api/apiClient';
import {
  CHECK_EXIST_MOBILE_USER,
  CHECK_EXIST_USER,
  GET_CUSTOMER,
  UPDATE_CUSTOMER,
} from '@/shared/config/apiConst';
import Cookies from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import AppSkeleton from "@/shared/ui/AppSkeleton";
import MyInputMain from '@/shared/ui/rootComponents/MyInputMain';
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import MapAutoComplete from '@/shared/ui/rootComponents/MapAutoComplete';
import PhoneInput from "react-phone-input-2";
import SignUpAutoCompleteWidget from '@/features/auth/components/SignUpAutoCompleteWidget';

const libraries = ["places"];

function ProfileUpdate() {
  const { isLoaded, loadError } = useJsApiLoader({
    libraries: libraries,
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
  });

  const [userData, setUserData] = useState([]);
  const [name, setName] = useState("");
  const [fName, setFName] = useState("");
  const [fNameError, setFNameError] = useState("");
  const [lName, setLName] = useState("");
  const [lNameError, setLNameError] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [isUniqNo, setIsUniqNo] = useState(false);
  const [email, setEmail] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine1Error, setAddressLine1Error] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressLine3, setAddressLine3] = useState("");
  const [addressLine3Error, setAddressLine3Error] = useState("");
  const [addressLine4, setAddressLine4] = useState("");
  const [addressLine4Error, setAddressLine4Error] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [zipCodeError, setzipCodeError] = useState("");
  const [responseAlert, setResponseAlert] = useState("");
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [isMobileExist, setIsMobileExist] = useState(false);
  const [signUpEmailError, setSignUpEmailError] = useState("");

  // Address Refs
  const streetRef = useRef(null);

  const loadData = async () => {
    const data = {
      customer_id: JSON.parse(Cookies.get("udtl")).uid,
    };
    await instance
      .post(GET_CUSTOMER, data)
      .then((response) => {
        setLoading(true);
        setUserData(response.data);
        setName(response.data?.data[0].fullName);
        const name = response.data?.data[0].fullName.trim();
        const nameParts = name.split(" ").filter(Boolean);
        setFName(nameParts[0] || "");
        const lastName =
          nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";
        setLName(lastName);
        setContactNo(response.data?.data[0].contact_no);
        setEmail(response.data?.data[0].email);
        setAddressLine1(response.data?.data[0].addressLine1);
        setAddressLine2(response.data?.data[0].addressLine2);
        setAddressLine3(response.data?.data[0].addressLine3);
        setAddressLine4(response.data?.data[0].addressLine4);
        setZipCode(response.data?.data[0].zipCode);
      })
      .catch((err) => {});
  };
  useEffect(() => {
    loadData();
  }, []);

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

  const updateAction = async () => {
    setSaveLoading(true);
    setContactNumberError("");

    const first = sanitizeName(fName).trim();
    const last = sanitizeName(lName).trim();
    const phoneDigits = String(contactNo || "").replace(/\D/g, "");

    if (!first) {
      setFNameError("Required");
      setSaveLoading(false);
      return;
    }

    if (!last) {
      setLNameError("Required");
      setSaveLoading(false);
      return;
    }

    if (!phoneDigits || phoneDigits.length < 8) {
      setContactNumberError("Valid contact number is required");
      setSaveLoading(false);
      return;
    }

    if (isUniqNo || isMobileExist) {
      setContactNumberError("Contact number already exists");
      setSaveLoading(false);
      return;
    }
    if (addressLine1 === "") {
      setAddressLine1Error("Required");
      setSaveLoading(false);
      return;
    }

    if (addressLine3 === "") {
      setAddressLine3Error("Required");
      setSaveLoading(false);
      return;
    }

    if (addressLine4 === "") {
      setAddressLine4Error("Required");
      setSaveLoading(false);
      return;
    }
    if (zipCode === "") {
      setzipCodeError("Required");
      setSaveLoading(false);
      return;
    }

    const displayName = `${first} ${last}`.trim();
    setName(displayName);

    const data = {
      cid: JSON.parse(Cookies.get("udtl")).uid,
      name: displayName,
      firstName: first,
      lastName: last,
      contactNo: phoneDigits,
      addressLine1,
      addressLine2,
      addressLine3,
      addressLine4,
      zipCode,
    };

    updateUserProfileFirebase(displayName);
    try {
      await apiClient.post(UPDATE_CUSTOMER, data);
      setSaveLoading(false);
      setResponseAlert("success");
    } catch (err) {
      setSaveLoading(false);
      setResponseAlert("error");
    }
  };

  const updateUserProfileFirebase = (name) => {
    const auth = getAuth();

    updateProfile(auth.currentUser, {
      displayName: name,
    })
      .then(() => {
        getUserData(auth);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getUserData = (auth) => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const data = {
          uid: user.uid,
          fullName: user.displayName,
          email: user.email,
          phoneNumber: user.phoneNumber,
          userImage: user.photoURL,
        };
        Cookies.set("photoURL", "No Image", { expires: 7 });
        Cookies.set("udtl", JSON.stringify(data), { expires: 7 });
        setSaveLoading(false);
        window.location.reload();
      } else {
        // User is signed out
        // ...
      }
    });
  };

  useEffect(() => {
    if (responseAlert === "success") {
      toast.success("Updated successfully!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else if (responseAlert === "error") {
      toast.error("Sorry! Something went wrong", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  }, [responseAlert]);

  const [contactNumberError, setContactNumberError] = useState("");

  const contactNoAction = (e) => {
    const value = e.target.value;

    if (/^\d*$/.test(value) && value.length <= 12) {
      setContactNo(value);
      setContactNumberError(""); // Clear any error message
    } else if (value.length > 12) {
      setContactNumberError("Invalid contact number");
    } else {
      setContactNumberError("Only numbers are allowed");
    }
  };

  return (
    isLoaded && (
      <div>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <h3>My Profile</h3>
        {loading ? (
          <div
            className="row"
            style={{
              // background: "#181818",
              borderRadius: "10px",
            }}
          >
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"First Name"}
                value={fName}
                onChange={(e) => {
                  setFNameError("");
                  setFName(sanitizeName(e.target.value));
                }}
              />
              <small className="text-danger">{fNameError}</small>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"Last Name"}
                value={lName}
                onChange={(e) => {
                  setLNameError("");
                  setLName(sanitizeName(e.target.value));
                }}
              />
              <small className="text-danger">{lNameError}</small>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <div
                style={{
                  background: "#181818",
                  display: "flex",
                  flexDirection: "column",
                  background: "#181818",
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                }}
              >
                <label style={{ fontSize: "14px", color: "#858585" }}>
                  Contact Number
                </label>
                <PhoneInput
                  className="emptyInputTwo"
                  country={"us"}
                  onlyCountries={["us", "ca"]}
                  disableDropdown={false}
                  value={contactNo}
                  inputStyle={{
                    color: "#fff",
                    fontSize: "14px",
                  }}
                  onChange={(phone) => {
                    const digits = String(phone || "").replace(/\D/g, "");
                    setContactNumberError("");
                    setContactNo(digits);
                    if (digits.length >= 8) {
                      instance
                        .post(CHECK_EXIST_MOBILE_USER, {
                          phoneNumber: digits,
                        })
                        .then((response) => {
                          if (response.data === "Exist") {
                            setIsMobileExist(true);
                            setIsUniqNo(true);
                          } else {
                            setIsMobileExist(false);
                            setIsUniqNo(false);
                          }
                        });
                    } else {
                      setIsMobileExist(false);
                      setIsUniqNo(false);
                    }
                  }}
                />{" "}
                <small className="text-danger">
                  {isMobileExist ? "Contact number already exists" : ""}
                </small>
              </div>
              <small className="text-danger">{contactNumberError}</small>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <div
                style={{
                  background: "#181818",
                  display: "flex",
                  flexDirection: "column",
                  background: "#181818",
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                }}
              >
                <label style={{ fontSize: "14px", color: "#858585" }}>
                  Email
                </label>
                <input
                  placeholder="Email"
                  disabled
                  className="emptyInputTwo p-2"
                  style={{
                    color: "grey",
                    cursor: "not-allowed",
                  }}
                  value={email}
                  onBlur={() => {
                    if (email === undefined || email === null || email === "") {
                    } else if (validateEmail(email)) {
                      setSignUpEmailError("");
                    } else {
                      setSignUpEmailError("Invalid email");
                    }
                  }}
                  onChange={async (e) => {
                    setSignUpEmailError("");
                    setEmail(sanitizeEmail(e.target.value));
                    await instance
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
              </div>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <div
                style={{
                  background: "#181818",
                  display: "flex",
                  flexDirection: "column",
                  background: "#181818",
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                }}
              >
                {" "}
                <label style={{ fontSize: "14px", color: "#858585" }}>
                  Street
                </label>
                <SignUpAutoCompleteWidget
                  placeholder="Street"
                  value={addressLine1}
                  onChange={(e) => {
                    setAddressLine1(e?.streetVal);
                    setAddressLine3(e?.city);
                    setAddressLine4(e?.state);
                    setZipCode(e?.zip);
                  }}
                />{" "}
                <small className="text-danger">{addressLine1Error}</small>
              </div>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"Apartment"}
                size="small"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                fullWidth
              />{" "}
            </div>
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"City"}
                size="small"
                value={addressLine3}
                onChange={(e) => {
                  setAddressLine3Error("");
                  setAddressLine3(e.target.value);
                }}
                fullWidth
              />{" "}
              <small className="text-danger">{addressLine3Error}</small>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"State"}
                size="small"
                value={addressLine4}
                onChange={(e) => {
                  setAddressLine4Error("");
                  setAddressLine4(e.target.value);
                }}
                fullWidth
              />{" "}
              <small className="text-danger">{addressLine4Error}</small>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <MyInputMain
                label={"ZipCode"}
                size="small"
                value={zipCode}
                onChange={(e) => {
                  setzipCodeError("");
                  setZipCode(e.target.value);
                }}
                fullWidth
              />{" "}
              <small className="text-danger">{zipCodeError}</small>
            </div>
            <div className="text-center mt-4">
              <div style={{ maxWidth: "300px", margin: "0 auto" }}>
                <MyButtonMain
                  title={saveLoading ? "Please wait..." : "Update"}
                  onClick={() => !saveLoading && updateAction()}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="row">
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
            <div className="col-12 col-md-6">
              <AppSkeleton height={32} />
            </div>
          </div>
        )}
      </div>
    )
  );
}

export default ProfileUpdate;
