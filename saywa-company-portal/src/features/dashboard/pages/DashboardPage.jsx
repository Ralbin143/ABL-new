import React, { useEffect, useState } from "react";
import { Button, Table, Tag, message } from "antd";
import { useNavigate } from "react-router-dom";
import { apiClient } from "../../../services/apiClient";
import { COMPANY_DASHBOARD } from "../../../const/ApiConst";
import { PageHeader } from "../../../components/ui";

function DashboardPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await apiClient.post(COMPANY_DASHBOARD, {});
        setData(res.data);
      } catch (err) {
        message.error(err?.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const columns = [
    { title: "Trip #", dataIndex: "tripNo" },
    { title: "Passenger", dataIndex: "customerName" },
    { title: "Type", dataIndex: "rideType" },
    {
      title: "Total",
      dataIndex: "grandTotal",
      render: (v) => `$${Number(v || 0).toFixed(2)}`,
    },
    {
      title: "Status",
      dataIndex: "tripStatus",
      render: (s) => <Tag>{s}</Tag>,
    },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      render: (s) => (
        <Tag color={s === "Invoice" ? "gold" : "green"}>{s}</Tag>
      ),
    },
  ];

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <h3>${Number(data?.outstanding?.outstandingTotal || 0).toFixed(2)}</h3>
          <p>Open invoice balance</p>
        </div>
        <div className="stat-card">
          <h3>{data?.outstanding?.count || 0}</h3>
          <p>Unpaid invoice trips</p>
        </div>
        <div className="stat-card">
          <h3>{data?.employeeCount || 0}</h3>
          <p>Active employees</p>
        </div>
        <div className="stat-card">
          <Button type="primary" className="abl-btn" onClick={() => navigate("/book")}>
            Book a ride
          </Button>
          <p style={{ marginTop: 10 }}>Invoice billing — no card required</p>
        </div>
      </div>

      <div className="page-card">
        <PageHeader title="Upcoming / active trips" />
        <Table
          rowKey="_id"
          loading={loading}
          columns={columns}
          dataSource={data?.upcoming || []}
          pagination={false}
        />
      </div>
    </div>
  );
}

export default DashboardPage;
