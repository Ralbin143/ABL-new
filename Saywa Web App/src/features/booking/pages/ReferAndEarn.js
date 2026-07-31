import React, { useState } from "react";
import referImage from '@/images/refer.png';
import referImageSuccess from '@/images/success-send-email-message-your-request-will-be-processed-concept-illustration-flat-design-eps10-modern-graphic-element-for-landing-page-empty-state-ui-infographic-icon-vector.jpg';
import { apiClient } from '@/shared/api/apiClient';
import { NEW_REFERAL_URL } from '@/shared/config/apiConst';
import Cookies from "js-cookie";
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';
import { toast, ToastContainer } from "react-toastify";
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';
import { useNavigate } from "react-router-dom";

function ReferAndEarn() {
  const Navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const sendReferAction = async () => {
    const result = JSON.parse(Cookies.get("udtl")).email;
    if (result == email) {
      toast.error("You can't refer yourself", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return;
    }
    if (email === "") {
      toast.error("Please enter a valid email", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });

      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });

      return;
    }

    const cid = JSON.parse(Cookies.get("udtl")).uid;

    const data = {
      clientEmail: result,
      email,
      cid,
    };

    setIsLoading(true);

    await instance
      .post(NEW_REFERAL_URL, data)
      .then((result) => {
        setIsSuccess(true);
        setIsLoading(false);
      })
      .catch((e) => {
        setIsLoading(false);
        console.log(e);
      });
  };

  return (
    <div className="p-3">
      <div
        className="container p-4"
        style={{ background: "#181818", borderRadius: "10px" }}
      >
        <ToastContainer
          position="top-center"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <div className="row">
          <div className="col-12 col-md-6">
            <img
              src={referImage}
              alt=""
              style={{
                height: "300px",
                marginBottom: "20px",
                filter: "grayscale(1)",
                opacity: ".8",
              }}
            />
          </div>
          <div className="col-12 col-md-6 p-3">
            {isSuccess ? (
              <div className="d-flex flex-column justify-content-center align-items-center w-100 h-100">
                <h3 className="text-center">Success!</h3>
                <p>Referral link send successfully!</p>
                {/* <img src={referImageSuccess} alt="" style={{ width: "200px" }} /> */}

                <div className="mt-3">
                  <MyButtonMain
                    title={"Back to home"}
                    onClick={() => Navigate("/")}
                  />
                </div>
              </div>
            ) : (
              <div className="d-flex flex-column justify-content-center align-items-center w-100 h-100">
                <h4 className="text-center">Refer A Friend</h4>
                <p style={{ textAlign: "justify" }}>
                  Enjoying our service? Share the Love! Get $25 off your next
                  ride when your friend books.
                </p>

                <p style={{ textAlign: "start" }} className="w-100">
                  Note: Your $25 discount awaits once their trip is complete.
                </p>
                <input
                  type="text"
                  placeholder="Email"
                  className="emptyInput"
                  style={{ padding: "10px" }}
                  // className="form-control"
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div style={{ marginTop: "15px", width: "100%" }}>
                  <MyButtonSecondary
                    title={isLoading ? "Please wait..." : "Refer Now"}
                    onClick={() => !isLoading && sendReferAction()}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReferAndEarn;
