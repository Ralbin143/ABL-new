import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import user from "../../Imges/users-svgrepo-com.svg";
import limo from "../../Imges/car-limousine-svgrepo-com.svg";
import travel from "../../Imges/travel-svgrepo-com.svg";
import { instance } from "../../Const/ApiHeader";
import {
  ALL_CLIENTS_COUNTS,
  ALL_VEHICLE_COUNT,
  LAST_FIVE_TRIPS,
  TOTAL_TRIPS,
} from "../../Const/ApiConst";
import moment from "moment";
import { Link } from "react-router-dom";
import DashboardBookingChart from "./DashboardBookingChart";
import { useDispatch } from "react-redux";
import {
  DashboardDataSliceItem,
  getDashboardDataSliceItem,
} from "../../store/Dashboard/DashboardSlice";
import NewDashboardItems from "./NewDashboardItems";

function Dashboard() {
  const dispatch = useDispatch();

  const [isLoadingTable, setIsLoadingTable] = useState(false);
  const [trips, setTrips] = useState([]);
  const [custCount, setCustCount] = useState(0);
  const [vehicleCount, setVehicleCount] = useState(0);
  const [totalTripCount, settotalTripCount] = useState(0);
  const [isLoadingCustCount, setIsLoadingCustCount] = useState(true);
  const [isLoadingVehCount, setIsLoadingVehCount] = useState(true);
  const [isLoadingTripCount, setIsLoadingTripCount] = useState(true);

  useEffect(() => {
    loadCustomersCount();
    const data = {
      filter: "1week",
    };
    dispatch(DashboardDataSliceItem(data));
    dispatch(getDashboardDataSliceItem(data));

    loadVehicleCount()
      .then((res) => {
        setIsLoadingCustCount(false);
      })
      .catch((e) => console.log(e));
    loadTripCount()
      .then((res) => {
        setIsLoadingTripCount(false);
      })
      .catch((e) => console.log(e));
    loadLastTrips()
      .then((res) => {
        setIsLoadingVehCount(false);
      })
      .catch((e) => console.log(e));
  }, []);

  const [cancelledTripCount, setcancelledTripCount] = useState(0);
  const loadTripCount = async () => {
    const value = await instance.get(TOTAL_TRIPS);

    settotalTripCount(value?.data?.count);
  };
  const loadCustomersCount = async () => {
    const value = await instance.get(ALL_CLIENTS_COUNTS);
    setCustCount(value?.data?.count);
  };
  const loadVehicleCount = async () => {
    const value = await instance.get(ALL_VEHICLE_COUNT);
    setVehicleCount(value?.data?.pendingTrips);
    setcancelledTripCount(value?.data?.cancelledTrip);
  };
  const loadLastTrips = async () => {
    setIsLoadingTable(true);
    await instance
      .get(LAST_FIVE_TRIPS)
      .then((response) => {
        setTrips(response.data);
      })
      .catch((e) => console.log(e));
    setIsLoadingTable(false);
  };

  return (
    <div className="p-3">
      <div className="dashboard-title-container">
        <div className="dashboard-tile">
          <div style={{ fontSize: "13px" }}>REGISTERED USERS</div>
          <h4>
            <strong>
              {isLoadingCustCount ? (
                <div className="lds-dual-ring"></div>
              ) : (
                custCount
              )}
            </strong>
          </h4>
          <div className="dashboard-tile-image">
            <img src={user} alt="" height={60} />
          </div>
        </div>
        <div className="dashboard-tile">
          <div style={{ fontSize: "13px" }}>NEW TRIPS</div>
          <h4>
            <strong>
              {isLoadingVehCount ? (
                <div className="lds-dual-ring"></div>
              ) : (
                vehicleCount
              )}
            </strong>
          </h4>
          <div className="dashboard-tile-image">
            <img src={limo} alt="" height={60} />
          </div>
        </div>
        <div className="dashboard-tile">
          <div style={{ fontSize: "13px" }}>CANCELLED TRIPS</div>
          <h4>
            <strong>
              {isLoadingVehCount ? (
                <div className="lds-dual-ring"></div>
              ) : (
                cancelledTripCount
              )}
            </strong>
          </h4>
          <div className="dashboard-tile-image">
            <img src={limo} alt="" height={60} />
          </div>
        </div>
        <div className="dashboard-tile">
          <div style={{ fontSize: "13px" }}>TRIPS COMPLETED</div>
          <h4>
            <strong>
              {isLoadingTripCount ? (
                <div className="lds-dual-ring"></div>
              ) : (
                totalTripCount
              )}
            </strong>
          </h4>
          <div className="dashboard-tile-image">
            <img src={travel} alt="" height={60} />
          </div>
        </div>
      </div>
      <DashboardBookingChart />
      <div
        style={{
          background: "#fff",
          padding: "15px",
          borderRadius: "10px",
          marginTop: "20px",
          border: "1px solid #e0e0e0",
        }}
      >
        <div className="d-flex justify-content-between w-100">
          <div style={{ fontWeight: "700", fontSize: "20px" }}>
            Last 5 Trips
          </div>
          <div style={{ fontSize: "14px" }}>
            <Link to="/trips">View All</Link>
          </div>
        </div>
        {isLoadingTable ? (
          <div className="text-center p-5">
            <div className="lds-dual-ring-black"></div>
          </div>
        ) : (
          <table
            className="table"
            style={{
              borderCollapse: "separate",
              borderSpacing: "0 25px",
            }}
          >
            <thead>
              <tr>
                <td
                  style={{
                    color: "#a0a0a0",
                    fontSize: "14px",
                    textAlign: "center",
                    textTransform: "uppercase",
                    verticalAlign: "center",
                  }}
                >
                  Trip No
                </td>
                <td
                  style={{
                    color: "#a0a0a0",
                    fontSize: "14px",
                    textAlign: "center",
                    textTransform: "uppercase",
                    verticalAlign: "center",
                  }}
                >
                  Customer Name
                </td>
                <td
                  style={{
                    color: "#a0a0a0",
                    fontSize: "14px",
                    textAlign: "center",
                    textTransform: "uppercase",
                    verticalAlign: "center",
                    width: "130px",
                  }}
                >
                  Date
                </td>
                <td
                  style={{
                    color: "#a0a0a0",
                    fontSize: "14px",
                    textAlign: "center",
                    textTransform: "uppercase",
                    verticalAlign: "center",
                  }}
                >
                  Amount
                </td>
                <td
                  style={{
                    color: "#a0a0a0",
                    fontSize: "14px",
                    textAlign: "center",
                    textTransform: "uppercase",
                    verticalAlign: "center",
                  }}
                >
                  Status
                </td>
              </tr>
            </thead>
            <tbody>
              {trips.map((res, i) => (
                <tr key={i}>
                  <td
                    style={{
                      fontSize: "16px",
                      width: "80px",
                      verticalAlign: "middle",
                      fontWeight: "500",
                    }}
                  >
                    {res.tripNo}
                  </td>
                  <td
                    style={{
                      verticalAlign: "middle",
                      flexDirection: "column",
                      fontSize: "14px",
                      fontWeight: "500",
                      color: "#333",
                    }}
                  >
                    {res?.customerdata[0]?.fullName}
                  </td>
                  <td
                    style={{
                      fontSize: "14px",
                      verticalAlign: "middle",
                      color: "grey",
                    }}
                  >
                    {moment(Date(res.scheduledDate)).format("MMM DD, YYYY")}
                  </td>
                  <td
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      verticalAlign: "middle",
                      textAlign: "center",
                    }}
                  >
                    $ {parseFloat(res.grandTotal).toFixed(0)}
                  </td>
                  <td
                    style={{
                      fontSize: "14px",
                      width: "60px",
                      verticalAlign: "middle",
                    }}
                  >
                    <div
                      style={{
                        background:
                          res.paymentStatus === "Refunded"
                            ? "#c6d8ff"
                            : res.paymentStatus === "Paid"
                              ? "#ccffcc"
                              : res.paymentStatus === "Unpaid"
                                ? "#ffd0d0"
                                : null,
                        padding: " 3px 8px",
                        borderRadius: "15px",
                        fontSize: "12px",
                        textAlign: "center",
                        color:
                          res.paymentStatus === "Refunded"
                            ? "blue"
                            : res.paymentStatus === "Paid"
                              ? "green"
                              : res.paymentStatus === "Unpaid"
                                ? "red"
                                : null,
                      }}
                    >
                      {res.paymentStatus}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
