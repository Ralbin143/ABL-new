import React from "react";
import OrderComponent from "@/features/rides/components/orders/OrderComponent";

function ProfileandRides() {
  return (
    <div className="container">
      <h3 className="mt-4">My Trips</h3>
      <div className="pb-4">
        <OrderComponent />
      </div>
    </div>
  );
}

export default ProfileandRides;
