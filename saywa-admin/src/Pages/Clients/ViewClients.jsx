import React, { useEffect } from "react";
import { instance } from "../../Const/ApiHeader";
import { LOAD_CLIENT_DATA } from "../../Const/ApiConst";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { Button, Table } from "antd";
import moment from "moment";
import ClientManageContainer from "./ClientManageContainer";

function ViewClients() {
  const navigate = useNavigate();
  const params = useParams();

  const [list_data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    setData([]);
    const data = {
      id: params.id,
    };
    await instance.post(LOAD_CLIENT_DATA, data).then((response) => {
      setData(response?.data);
      setIsLoading(false);
    });
  };

  const paymentStatusStyle = (type) => {
    switch (type) {
      case "Paid":
        return {
          color: "green",
          background: "#cbffc9ff",
          padding: "5px",
          borderRadius: "5px",
          textAlign: "center",
        };
        break;
      case "Unpaid":
        return {
          color: "red",
          background: "#ffc9c9ff",
          padding: "5px",
          borderRadius: "5px",
          textAlign: "center",
        };
      case "Refunded":
        return {
          color: "orange",
          background: "#fff0c9ff",
          padding: "5px",
          borderRadius: "5px",
          textAlign: "center",
        };

      default:
        break;
    }
  };

  const columns = [
    { title: "Trip No", dataIndex: "tripNo" },
    {
      title: "Created Date",
      render: (row) => (
        <div className="d-flex flex-column">
          <div>{moment(row?.createdAt).format("MMM DD, YYYY hh:mm a")}</div>
        </div>
      ),
    },

    {
      title: "Amount",
      render: (row) => (
        <div style={{ fontWeight: "600" }}>${row?.grandTotal}</div>
      ),
    },
    {
      title: "Payment Status",
      render: (row) => (
        <div style={paymentStatusStyle(row?.paymentStatus)}>
          {row?.paymentStatus}
        </div>
      ),
    },
    {
      title: "Action",
      render: (row) => (
        <div>
          <Button onClick={() => navigate(`/trip/${row._id}`)}>View</Button>
        </div>
      ),
    },
  ];

  return (
    <div className="main-containers">
      <ClientManageContainer />
      <hr />
      <Table
        loading={isLoading}
        key={"_id"}
        dataSource={list_data}
        columns={columns}
      />
    </div>
  );
}

export default ViewClients;
