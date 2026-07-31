import companyLogo from '@/images/Asset1.png';
import "./footer.css";
import dayjs from 'dayjs';

function Footer() {
  const topbarLogoStyle = {
    width: "140px",
    marginBottom: "25px",
  };

  return (
    <div
      style={{
        background: "#000",
        color: "#fff",
        borderTop: "1px solid #1c1c1c",
      }}
      className="footer-top"
    >
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-6 mb-3 m-text-center mt-4">
            <img src={companyLogo} alt="" style={topbarLogoStyle} />
            <div
              style={{
                fontSize: "14px",
                color: "#dcdcdc",
                textTransform: "uppercase",
              }}
            >
              <ul style={{ paddingLeft: "0" }} className="nostyleUl">
                <li>5800 Soundview dr A104 Gig Harbor, WA 98335</li>
                <li>555 Andover Park West, Tukwila, WA 98188</li>
              </ul>
            </div>
            <div style={{ fontSize: "14px", color: "#dcdcdc" }}>
              Our Service: Available 24/7, Monday through Sunday.
            </div>
          </div>
          <div className="col-12 col-md-3 mt-4 m-text-center">
            <h4>Company</h4>
            <ul className="nostyleUl">
              <li className="footer-li">
                <a href={`${process.env.REACT_APP_URL}/about-us`}>About Us</a>
              </li>
              <li className="footer-li">
                <a href={`${process.env.REACT_APP_URL}/services`}>Services</a>
              </li>
              <li className="footer-li">
                <a
                  href={`${process.env.REACT_APP_URL}/seattle-luxury-car-rental`}
                >
                  Our Fleet
                </a>
              </li>
              <li className="footer-li">
                <a
                  href={`${process.env.REACT_APP_URL}/terms-conditions-privacy-policy`}
                >
                  Terms, Conditions and Privacy Policy
                </a>
              </li>
              <li className="footer-li">
                <a href={`${process.env.REACT_APP_URL}/liability-disclaimer`}>
                  Liability Disclaimer
                </a>
              </li>
            </ul>
          </div>
          <div className="col-12 col-md-3 mt-4 m-text-center">
            <h4>Services</h4>
            <ul className="nostyleUl">
              <li className="footer-li">
                <a
                  href={`${process.env.REACT_APP_URL}/seattles-premier-corporate-transportation-service`}
                >
                  Corporate Service
                </a>
              </li>
              <li className="footer-li">
                <a
                  href={`${process.env.REACT_APP_URL}/luxury-limo-service-seattle`}
                >
                  VIP Service
                </a>
              </li>
              <li className="footer-li">
                <a
                  href={`${process.env.REACT_APP_URL}/airport-transportation-services`}
                >
                  Airport Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <hr />
      <div style={{ fontSize: "12px" }} className="text-center">
        Copyright © ${dayjs(new Date()).format("YYYY")} All Black Limo. All
        Rights Reserved
      </div>
    </div>
  );
}

export default Footer;
