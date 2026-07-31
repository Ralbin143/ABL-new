import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Button, Space, Table, Tag, message } from "antd";
import { useSearchParams } from "react-router-dom";
import { apiClient } from "../../../services/apiClient";
import { COMPANY_BILLING } from "../../../const/ApiConst";
import { PageHeader } from "../../../components/ui";
import PayInvoiceModal from "../components/PayInvoiceModal";

function BillingPage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [outstandingTotal, setOutstandingTotal] = useState(0);
  const [paymentTerms, setPaymentTerms] = useState("Net 30");
  const [payTrips, setPayTrips] = useState(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const loadBilling = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.post(COMPANY_BILLING, { page: 1, per_page: 100 });
      setData(res.data.data || []);
      setOutstandingTotal(res.data.outstandingTotal || 0);
      setPaymentTerms(res.data.paymentTerms || "Net 30");
      setSelectedRowKeys([]);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load billing");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBilling();
  }, [loadBilling]);

  useEffect(() => {
    if (searchParams.get("paid") === "1") {
      message.success("Payment received. Invoice will show as paid shortly.");
      loadBilling();
      searchParams.delete("paid");
      setSearchParams(searchParams, { replace: true });
    } else if (searchParams.get("cancel") === "1") {
      message.info("Card payment cancelled");
      searchParams.delete("cancel");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams, loadBilling]);

  const selectedTrips = useMemo(
    () => data.filter((row) => selectedRowKeys.includes(row._id)),
    [data, selectedRowKeys]
  );

  const selectedTotal = useMemo(
    () => selectedTrips.reduce((sum, t) => sum + Number(t.grandTotal || 0), 0),
    [selectedTrips]
  );

  const columns = [
    { title: "Trip #", dataIndex: "tripNo" },
    { title: "Passenger", dataIndex: "customerName" },
    { title: "Ride Type", dataIndex: "rideType" },
    {
      title: "Date",
      render: (row) =>
        row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-",
    },
    {
      title: "Amount",
      dataIndex: "grandTotal",
      render: (v) => `$${Number(v || 0).toFixed(2)}`,
    },
    {
      title: "Status",
      dataIndex: "paymentStatus",
      render: (s) => <Tag color="gold">{s}</Tag>,
    },
    {
      title: "Action",
      render: (row) => (
        <Button
          type="primary"
          size="small"
          className="abl-btn"
          onClick={() => setPayTrips([row])}
        >
          Pay
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <h3>${Number(outstandingTotal).toFixed(2)}</h3>
          <p>Outstanding invoice balance</p>
        </div>
        <div className="stat-card">
          <h3>{paymentTerms}</h3>
          <p>Payment terms · pay by Cash/Check or Card</p>
        </div>
        <div className="stat-card">
          <h3>{data.length}</h3>
          <p>Open invoice trips</p>
        </div>
      </div>

      <div className="page-card">
        <PageHeader
          title="Open invoices"
          extra={
            <Space wrap>
              {selectedRowKeys.length > 0 ? (
                <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                  {selectedRowKeys.length} selected · ${selectedTotal.toFixed(2)}
                </span>
              ) : null}
              <Button
                type="primary"
                className="abl-btn"
                disabled={!selectedRowKeys.length}
                onClick={() => setPayTrips(selectedTrips)}
              >
                Pay selected
              </Button>
              <Button
                disabled={!data.length}
                onClick={() => setPayTrips([...data])}
              >
                Pay all
              </Button>
            </Space>
          }
        />
        <Table
          rowKey="_id"
          loading={loading}
          columns={columns}
          dataSource={data}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys),
          }}
        />
      </div>

      <PayInvoiceModal
        open={!!payTrips?.length}
        trips={payTrips || []}
        onClose={() => setPayTrips(null)}
        onPaid={loadBilling}
      />
    </div>
  );
}

export default BillingPage;
