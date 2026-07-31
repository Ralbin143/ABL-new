import "./CTA.css";
import { useNavigate } from "react-router-dom";

function CTA() {
  return (
    <div className="ctsContainerStyle">
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: "100%",
        }}
      >
        <div className="container h-100 d-flex align-items-center justify-content-center">
          <div>
            <div
              className="py-4 m-text-center"
              style={{ fontSize: "28px", color: "#e6e6e6", fontWeight: "bold" }}
            >
              Get in Touch
            </div>

            <div className="row">
              <div className="col-12 col-md-8 m-text-center">
                <strong>All Black Limo Support & Reservations</strong>
                <p>
                  Have questions? Need a custom transportation plan? Our team is
                  available 24/7 to assist you. Contact us for reservations,
                  pricing inquiries, or special requests.
                </p>
              </div>
              <div className="col-12 col-md-4  d-flex justify-content-center text-center">
                <div>
                  <div
                    style={{
                      color: "#000000",
                      background: "#ffffff",
                      fontSize: "18px",
                      maxWidth: "fit-content",
                      borderRadius: "50px",
                      padding: "10px 20px",
                      fontWeight: "bold",
                      textAlign: "center",
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      (window.location.href = `${process.env.REACT_APP_URL}/contact`)
                    }
                  >
                    Contact Now
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CTA;
