import React, { useEffect, useState } from "react";
import { Button, Input, Modal, Select, Space, Table, Tag, message } from "antd";
import { useNavigate } from "react-router-dom";
import { apiClient } from "../../../services/apiClient";
import { COMPANY_TRIPS_CANCEL, COMPANY_TRIPS_GET, COMPANY_TRIPS_LIST } from "../../../const/ApiConst";
import { PageHeader } from "../../../components/ui";
import PayInvoiceModal from "../../billing/components/PayInvoiceModal";

function BookingsPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ paymentStatus: "", tripStatus: "", searchKey: "" });
  const [detail, setDetail] = useState(null);
  const [payTrip, setPayTrip] = useState(null);

  const loadTrips = async (page = 1, nextFilters = filters) => {
    setLoading(true);
    try {
      const res = await apiClient.post(COMPANY_TRIPS_LIST, {
        page,
        per_page: 20,
        paymentStatus: nextFilters.paymentStatus || undefined,
        tripStatus: nextFilters.tripStatus || undefined,
        searchKey: nextFilters.searchKey || undefined,
      });
      setTrips(res.data.data || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrips();
    // eslint-disable-next-line
  }, []);

  const viewTrip = async (id) => {
    try {
      const res = await apiClient.post(COMPANY_TRIPS_GET, { id });
      setDetail(res.data.data);
    } catch (err) {
      message.error("Failed to load trip");
    }
  };

  const cancelTrip = async (id) => {
    Modal.confirm({
      title: "Cancel this trip?",
      onOk: async () => {
        try {
          await apiClient.post(COMPANY_TRIPS_CANCEL, { id, reason: "Cancelled by partner" });
          message.success("Trip cancelled");
          loadTrips();
        } catch (err) {
          message.error(err?.response?.data?.message || "Cancel failed");
        }
      },
    });
  };

  const columns = [
    { title: "Trip #", dataIndex: "tripNo" },
    { title: "Passenger", dataIndex: "customerName" },
    { title: "Type", dataIndex: "rideType" },
    {
      title: "Pickup",
      render: (row) => row?.tripdata?.[0]?.source || "-",
    },
    {
      title: "Date",
      render: (row) => row?.tripdata?.[0]?.scheduledDate || "-",
    },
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
      render: (s, row) => (
        <Space size={4} wrap>
          <Tag color={s === "Invoice" ? "gold" : "green"}>{s}</Tag>
          {row.paymentMethod ? <Tag>{row.paymentMethod}</Tag> : null}
        </Space>
      ),
    },
    {
      title: "Actions",
      render: (row) => (
        <Space>
          <Button size="small" onClick={() => viewTrip(row._id)}>
            View
          </Button>
          {row.paymentStatus === "Invoice" ? (
            <Button
              size="small"
              type="primary"
              className="abl-btn"
              onClick={() => setPayTrip(row)}
            >
              Pay
            </Button>
          ) : null}
          {!["Complete", "Cancelled", "Onboard"].includes(row.tripStatus) ? (
            <Button size="small" danger onClick={() => cancelTrip(row._id)}>
              Cancel
            </Button>
          ) : null}
        </Space>
      ),
    },
  ];

  return (
    <div className="page-card">
      <PageHeader
        title="Bookings"
        extra={
          <Button type="primary" className="abl-btn" onClick={() => navigate("/book")}>
            Book ride
          </Button>
        }
      />

      <Space wrap style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Search trip # or passenger"
          allowClear
          onSearch={(val) => {
            const next = { ...filters, searchKey: val };
            setFilters(next);
            loadTrips(1, next);
          }}
          style={{ width: 240 }}
        />
        <Select
          placeholder="Payment"
          allowClear
          style={{ width: 140 }}
          onChange={(val) => setFilters({ ...filters, paymentStatus: val || "" })}
          options={[
            { value: "Invoice", label: "Invoice" },
            { value: "Paid", label: "Paid" },
          ]}
        />
        <Select
          placeholder="Trip status"
          allowClear
          style={{ width: 160 }}
          onChange={(val) => setFilters({ ...filters, tripStatus: val || "" })}
          options={[
            { value: "Pending", label: "Pending" },
            { value: "Trip Confirmed", label: "Trip Confirmed" },
            { value: "Complete", label: "Complete" },
            { value: "Cancelled", label: "Cancelled" },
          ]}
        />
        <Button onClick={() => loadTrips(1, filters)}>Apply</Button>
      </Space>

      <Table
        rowKey="_id"
        loading={loading}
        columns={columns}
        dataSource={trips}
        pagination={{
          total,
          pageSize: 20,
          onChange: (p) => loadTrips(p),
        }}
      />

      <Modal
        open={!!detail}
        title={`Trip #${detail?.tripNo || ""}`}
        onCancel={() => setDetail(null)}
        footer={null}
        width={720}
      >
        {detail ? (
          <div>
            <p>
              <strong>Passenger:</strong> {detail.customerName}
            </p>
            <p>
              <strong>Ride type:</strong> {detail.rideType}
            </p>
            <p>
              <strong>Status:</strong> {detail.tripStatus} · {detail.paymentStatus}
              {detail.paymentMethod ? ` · ${detail.paymentMethod}` : ""}
            </p>
            <p>
              <strong>Total:</strong> ${Number(detail.grandTotal || 0).toFixed(2)}
            </p>
            <h5>Legs</h5>
            {(detail.tripdata || []).map((leg, i) => (
              <div key={i} style={{ marginBottom: 8, padding: 10, background: "#f7f7f7", borderRadius: 8 }}>
                <div>
                  {leg.source} → {leg.destination || "Hourly"}
                </div>
                <div>
                  {leg.scheduledDate} {leg.scheduledTime}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </Modal>

      <PayInvoiceModal
        open={!!payTrip}
        trip={payTrip}
        onClose={() => setPayTrip(null)}
        onPaid={() => loadTrips()}
      />
    </div>
  );
}

export default BookingsPage;
