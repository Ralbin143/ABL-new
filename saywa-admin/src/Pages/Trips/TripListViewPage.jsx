import { useEffect, useState } from "react";
import { Input, Pagination, Select, Table, Tag } from "antd";
import { useDispatch } from "react-redux";
import { GetOrdersSliceItem } from "../../store/Trips/TripSlice";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import "./TripList.css";
import DownloadTripExcel from "./DownloadTripExcel";
import moment from "moment";

function TripListViewPage() {
  const dispatch = useDispatch();
  const { isLoading, tripData } = useSelector((state) => state?.trips);
  const [page, setPage] = useState(1);
  const [per_page, setPer_page] = useState(10);

  const [searchKey, setSearchKey] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    const data = {
      date: filterDate,
      status: statusFilter,
      paymentFilter,
      page: page,
      per_page: per_page,
      searchKey: "",
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  }, []);

  const paginatedData = (value, perpage) => {
    const data = {
      date: filterDate,
      status: statusFilter,
      paymentFilter,
      page: value,
      per_page: perpage,
      searchKey: "",
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };

  const searchAction = (e) => {
    setSearchKey(e.target.value);
    const data = {
      date: filterDate,
      status: statusFilter,
      paymentFilter,
      page: page,
      per_page: per_page,
      searchKey: e.target.value,
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };

  const paymetnFilterAction = (value) => {
    setPaymentFilter(value);
    const data = {
      date: filterDate,
      status: statusFilter,
      paymentFilter: value,
      page: page,
      per_page: per_page,
      searchKey,
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };

  const statusFilterAction = (value) => {
    setStatusFilter(value);
    const data = {
      date: filterDate,
      status: value,
      paymentFilter,
      page: page,
      per_page: per_page,
      searchKey,
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };

  const columns = [
    {
      title: "Source",
      render: (row) => (
        <Tag color={row?.bookingSource === "Company" ? "blue" : "default"}>
          {row?.bookingSource === "Company" ? "Partner" : row?.bookingSource || "-"}
        </Tag>
      ),
    },
    {
      title: "Created On",
      render: (row) => (
        <div>{moment(row?.createdAt).format("MM-DD-YYYY hh:mm a")}</div>
      ),
    },
    {
      title: "Type",
      width: 20,
      render: (row) =>
        row.rideType === "hourly-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#58A4FF",
            }}
          ></div>
        ) : row.rideType === "oneway-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#B978EC",
            }}
          ></div>
        ) : row.rideType === "package-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "teal",
            }}
          ></div>
        ) : row.rideType === "round-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#FF8FE0",
            }}
          ></div>
        ) : row.rideType === "return-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#FFC11E",
            }}
          ></div>
        ) : row.rideType === "hotel-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "magenta",
            }}
          ></div>
        ) : row.rideType === "multi-city-trip" ? (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "indigo",
            }}
          ></div>
        ) : (
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "teal",
            }}
          ></div>
        ),
    },
    {
      title: "Trip #",
      style: { color: "#58A4FF", fontSize: "14px", fontWeight: "700" },
      dataIndex: "tripNo",
    },
    {
      title: "Full Name",
      style: { color: "#58A4FF", fontSize: "10px", fontWeight: "700" },
      render: (row) => {
        const name =
          row?.customerdata?.fullName ||
          row?.customerdata?.[0]?.fullName ||
          row?.customerName ||
          "-";
        const partner =
          row?.partnerName ||
          row?.customerdata?.partnerName ||
          row?.customerdata?.[0]?.partnerName;
        return (
          <div>
            <div>{name}</div>
            {partner ? (
              <div style={{ fontSize: 11, color: "#2563eb" }}>{partner}</div>
            ) : null}
          </div>
        );
      },
    },

    {
      title: "Total Amount",
      align: "center",
      render: (row) => (
        <div
          style={{
            fontWeight: "700",
            color: "#4a3901",
            textAlign: "end",
            width: "100%",
          }}
        >
          {"$" + Number(row?.grandTotal || 0).toFixed(2)}
        </div>
      ),
    },
    {
      title: "Payment Status",
      width: 10,
      render: (row) => (
        <Tag
          color={
            row?.paymentStatus === "Paid"
              ? "green"
              : row?.paymentStatus === "Invoice"
                ? "blue"
                : "red"
          }
        >
          {row?.paymentStatus}
        </Tag>
      ),
    },

    {
      title: "Action",
      width: "10px",
      render: (row) => (
        <Link to={"/trip/" + row._id}>
          <RemoveRedEyeIcon />
        </Link>
      ),
    },
  ];

  const rowClassName = (record, index) => {
    if (record?.rideType === "hourly-trip") {
      return "hourly-row";
    }
  };

  const filterByDate = (date) => {
    const formattedDate = moment(date).format("MM-DD-YYYY");
    setFilterDate(formattedDate);
    const data = {
      date: formattedDate,
      paymentFilter,
      page: page,
      per_page: per_page,
      searchKey: "",
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };
  return (
    <div className="main-containers">
      <div className="d-flex justify-content-end pb-3">
        <DownloadTripExcel />
      </div>
      <hr />
      <div className="d-flex flex-column flex-md-row flex-wrap gap-3 justify-content-between align-items-start align-items-md-end mb-3">
        <div className="page-title">Trips</div>
        <div
          className="d-flex flex-column"
          style={{ width: "200px", color: "gray" }}
        >
          <label style={{ fontSize: "12px" }}>Pickup Date</label>
          <Input type="date" onChange={(e) => filterByDate(e.target.value)} />
        </div>
        <div
          className="d-flex flex-column"
          style={{ width: "200px", color: "gray" }}
        >
          <label style={{ fontSize: "12px" }}>Trip status</label>
          <Select
            options={[
              { label: "All", value: "All" },
              { label: "Pending", value: "Pending" },
              { label: "Enroute", value: "Enroute" },
              { label: "Arrival", value: "Arrival" },
              { label: "Onboard", value: "Onboard" },
              {
                label: "Pending Trip Completion",
                value: "Completed",
              },
              {
                label: "Cancelled",
                value: "Cancelled",
              },
            ]}
            value={statusFilter}
            onChange={(value) => statusFilterAction(value)}
          />
        </div>
        <div
          className="d-flex flex-column"
          style={{ width: "200px", color: "gray" }}
        >
          <label style={{ fontSize: "12px" }}>Payment status</label>
          <Select
            options={[
              { label: "All", value: "All" },
              { label: "Pending", value: "Pending" },
              {
                label: "Completed",
                value: "Completed",
              },
            ]}
            value={paymentFilter}
            onChange={(value) => paymetnFilterAction(value)}
          />
        </div>
        <div className="  d-flex">
          <div style={{ width: "200px" }}>
            <Input.Search
              placeholder="Search..."
              onChange={(e) => searchAction(e)}
            />
          </div>
        </div>
      </div>
      <div className="d-flex flex-wrap gap-3 align-items-center mb-2">
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#58A4FF",
            }}
          ></div>
          Hourly Trips
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#B978EC",
            }}
          ></div>
          Oneway Trip
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#FF8FE0",
            }}
          ></div>
          Round Trip
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#FFC11E",
            }}
          ></div>
          Return Trip
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "teal",
            }}
          ></div>
          Package Trip
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "magenta",
            }}
          ></div>
          Hotel Trip
        </div>
        <div
          className="d-flex gap-2 align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "indigo",
            }}
          ></div>
          Multi City
        </div>
      </div>
      <Table
        loading={isLoading}
        pagination={false}
        dataSource={tripData?.tripData}
        columns={columns}
        rowClassName={rowClassName}
      />
      <div className="mt-3 text-end">
        <Pagination
          defaultCurrent={1}
          total={tripData?.totalCount}
          onChange={(value, vv) => paginatedData(value, vv)}
          showSizeChanger={true}
        />
      </div>
    </div>
  );
}

export default TripListViewPage;
