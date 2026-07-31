import React from "react";
import { FaRegUserCircle, FaMobileAlt } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md";
import { useSelector } from "react-redux";
import PackageSelectionComponent from "./PackageSelectionComponent";

function PackageTripSecondStepContainer() {
  const { selectedCustomer, isLoading } = useSelector(
    (state) => state?.customer
  );
  return (
    <div>
      <div
        className="mt-3"
        style={{
          boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
          borderRadius: "5px",
          padding: "10px",
          width: "100%",
        }}
      >
        <strong>
          <FaRegUserCircle />
          {isLoading ? "Loading" : selectedCustomer?.fullName},
        </strong>
        <div>
          <FaMobileAlt /> {isLoading ? "Loading" : selectedCustomer?.contact_no}
          ,
        </div>
        <div>
          <MdAlternateEmail /> {isLoading ? "Loading" : selectedCustomer?.email}
        </div>
      </div>
      <div className="mt-4">
        <PackageSelectionComponent />
      </div>
    </div>
  );
}

export default PackageTripSecondStepContainer;
