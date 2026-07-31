import "./TripsComponent.css";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import React from "react";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";

function TableTripComponentHeaderSection() {
  const { isLoading, tripData } = useSelector((state) => state?.singleTrip);

  const sampleAvatar =
    "https://icons.veryicon.com/png/o/miscellaneous/two-color-webpage-small-icon/user-244.png";

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-end">
        <div className="d-flex gap-2">
          <div>
            {isLoading ? (
              <Skeleton height={100} width={100} />
            ) : (
              <img
                src={
                  tripData[0]?.customerdata[0]?.avatar === undefined ||
                  tripData[0]?.customerdata[0]?.avatar === null ||
                  tripData[0]?.customerdata[0]?.avatar === ""
                    ? sampleAvatar
                    : tripData[0]?.customerdata[0]?.avatar
                }
                style={{
                  height: "100px",
                  width: "100px",
                  objectFit: "contain",
                  borderRadius: "5px",
                }}
              />
            )}
          </div>
          <div>
            <div className="d-flex gap-2">
              <div
                style={{
                  fontSize: "12px",
                  color: "#FFF",
                  background: "#18a533",
                  borderRadius: "15px",
                  padding: "1px 10px",
                  marginBottom: "8px",
                  textTransform: "capitalize",
                }}
              >
                {isLoading ? (
                  <Skeleton />
                ) : (
                  tripData[0]?.customerdata?.[0]?.customerStatus ||
                  (tripData[0]?.bookingSource === "Company" ? "Partner" : "")
                )}
              </div>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div style={{ fontWeight: "bold" }}>
                {isLoading ? (
                  <Skeleton />
                ) : (
                  tripData[0]?.customerdata?.[0]?.fullName ||
                  tripData[0]?.customerName ||
                  "-"
                )}
              </div>
              {!isLoading && tripData[0]?.bookingSource === "Company" ? (
                <div
                  style={{
                    fontSize: "11px",
                    color: "#fff",
                    background: "#2563eb",
                    borderRadius: "12px",
                    padding: "1px 8px",
                  }}
                >
                  Partner
                  {tripData[0]?.customerdata?.[0]?.partnerName
                    ? ` · ${tripData[0].customerdata[0].partnerName}`
                    : ""}
                </div>
              ) : null}
              {isLoading ? (
                <Skeleton />
              ) : (
                tripData[0]?.customerdata?.[0]?.documentStatus === "Verified" && (
                  <div style={{ color: "#007ff1" }} className="d-flex">
                    <RiVerifiedBadgeFill />{" "}
                    <div style={{ fontSize: "12px", marginLeft: "3px" }}>
                      Verified
                    </div>
                  </div>
                )
              )}
            </div>
            <div className="d-flex gap-2">
              <div
                style={{
                  fontSize: "14px",
                  color: "#939393",
                }}
              >
                {isLoading ? (
                  <Skeleton />
                ) : (
                  tripData[0]?.customerdata?.[0]?.email
                )}
              </div>
            </div>
            <div className="d-flex gap-2">
              <div
                style={{
                  fontSize: "14px",
                  color: "#939393",
                }}
              >
                {isLoading ? (
                  <Skeleton />
                ) : (
                  tripData[0]?.customerdata?.[0]?.contact_no
                )}
              </div>
            </div>
          </div>
        </div>

        {tripData[0]?.rideType === "hotel-trip" && (
          <div style={{ maxWidth: "200px" }}>
            <div
              style={{
                fontSize: "14px",
                color: "#939393",
              }}
            >
              Hotel Staff
            </div>
            <div style={{ fontWeight: "bold" }}>
              {tripData[0]?.hotelStaff[0]?.userName},
            </div>
            <div>{tripData[0]?.hotelData[0]?.packageName}</div>
          </div>
        )}
        <div className="d-flex flex-column align-items-end">
          <div
            style={{
              fontSize: "14px",
              color: "#939393",
            }}
          >
            {tripData[0]?.customerdata[0]?.addressLine1}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#939393",
            }}
          >
            {tripData[0]?.customerdata[0]?.addressLine2}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#939393",
            }}
          >
            {tripData[0]?.customerdata[0]?.addressLine3}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#939393",
            }}
          >
            {tripData[0]?.customerdata[0]?.zipCode}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TableTripComponentHeaderSection;
