import {
  Button,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tag,
  message,
  Descriptions,
  Card,
} from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiClient from "../../../services/apiClient";
import {
  PARTNERS_GET,
  PARTNERS_UPDATE,
  PARTNERS_PORTAL_USER_CREATE,
  PARTNERS_PORTAL_USER_RESET,
  PARTNERS_PORTAL_USER_TOGGLE,
  PARTNERS_TRIPS,
  PARTNERS_MARK_INVOICE_PAID,
} from "../../../Const/ApiConst";

function PartnerViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [partner, setPartner] = useState(null);
  const [portalUsers, setPortalUsers] = useState([]);
  const [outstanding, setOutstanding] = useState({ outstandingTotal: 0, count: 0 });
  const [employeeCount, setEmployeeCount] = useState(0);
  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [userForm, setUserForm] = useState({ name: "", email: "", password: "" });
  const [resetForm, setResetForm] = useState({ userId: "", password: "" });
  const [payOpen, setPayOpen] = useState(false);
  const [payTrips, setPayTrips] = useState([]);
  const [payMethod, setPayMethod] = useState("Cash/Check");
  const [paying, setPaying] = useState(false);
  const [selectedTripKeys, setSelectedTripKeys] = useState([]);

  const loadPartner = async () => {
    setLoading(true);
    try {
      const res = await apiClient.post(PARTNERS_GET, { id });
      setPartner(res.data.data);
      setPortalUsers(res.data.portalUsers || []);
      setOutstanding(res.data.outstanding || { outstandingTotal: 0, count: 0 });
      setEmployeeCount(res.data.employeeCount || 0);
      setEditForm({
        name: res.data.data.name,
        email: res.data.data.email,
        phone: res.data.data.phone || "",
        address: res.data.data.address || "",
        billingEmail: res.data.data.billingEmail,
        paymentTerms: res.data.data.paymentTerms || "Net 30",
        notes: res.data.data.notes || "",
        status: res.data.data.status,
      });
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load partner");
    } finally {
      setLoading(false);
    }
  };

  const loadTrips = async (paymentStatus) => {
    setTripsLoading(true);
    try {
      const res = await apiClient.post(PARTNERS_TRIPS, {
        companyId: id,
        paymentStatus,
        page: 1,
        per_page: 50,
      });
      setTrips(res.data.data || []);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load trips");
    } finally {
      setTripsLoading(false);
    }
  };

  useEffect(() => {
    loadPartner();
    loadTrips();
    // eslint-disable-next-line
  }, [id]);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await apiClient.post(PARTNERS_UPDATE, { id, ...editForm });
      message.success("Partner updated");
      setEditOpen(false);
      loadPartner();
    } catch (err) {
      message.error(err?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleCreateUser = async () => {
    if (!userForm.name || !userForm.email || !userForm.password) {
      message.warning("All portal user fields are required");
      return;
    }
    setSaving(true);
    try {
      await apiClient.post(PARTNERS_PORTAL_USER_CREATE, {
        companyId: id,
        ...userForm,
      });
      message.success("Portal user created");
      setUserOpen(false);
      setUserForm({ name: "", email: "", password: "" });
      loadPartner();
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to create user");
    } finally {
      setSaving(false);
    }
  };

  const handleResetPassword = async () => {
    if (!resetForm.password) {
      message.warning("Password required");
      return;
    }
    setSaving(true);
    try {
      await apiClient.post(PARTNERS_PORTAL_USER_RESET, resetForm);
      message.success("Password reset");
      setResetOpen(false);
      setResetForm({ userId: "", password: "" });
    } catch (err) {
      message.error(err?.response?.data?.message || "Reset failed");
    } finally {
      setSaving(false);
    }
  };

  const toggleUserStatus = async (userId, status) => {
    try {
      await apiClient.post(PARTNERS_PORTAL_USER_TOGGLE, {
        userId,
        status: status === "Active" ? "Inactive" : "Active",
      });
      message.success("Status updated");
      loadPartner();
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to update status");
    }
  };

  const markPaid = async () => {
    if (!payTrips?.length) return;
    if (!payMethod) {
      message.error("Select a payment method");
      return;
    }
    setPaying(true);
    try {
      await apiClient.post(PARTNERS_MARK_INVOICE_PAID, {
        tripIds: payTrips.map((t) => t._id),
        paymentMethod: payMethod,
      });
      message.success(
        payTrips.length > 1
          ? `${payTrips.length} invoices marked as paid`
          : "Marked as paid"
      );
      setPayOpen(false);
      setPayTrips([]);
      setSelectedTripKeys([]);
      loadPartner();
      loadTrips();
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to mark paid");
    } finally {
      setPaying(false);
    }
  };

  const openPayModal = (rows) => {
    const list = (rows || []).filter((r) => r.paymentStatus === "Invoice");
    if (!list.length) {
      message.warning("Select at least one open invoice");
      return;
    }
    setPayTrips(list);
    setPayMethod("Cash/Check");
    setPayOpen(true);
  };

  const userColumns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => <Tag color={s === "Active" ? "green" : "red"}>{s}</Tag>,
    },
    {
      title: "Actions",
      render: (row) => (
        <Space>
          <Button
            size="small"
            onClick={() => {
              setResetForm({ userId: row._id, password: "" });
              setResetOpen(true);
            }}
          >
            Reset Password
          </Button>
          <Button size="small" onClick={() => toggleUserStatus(row._id, row.status)}>
            {row.status === "Active" ? "Deactivate" : "Activate"}
          </Button>
        </Space>
      ),
    },
  ];

  const tripColumns = [
    { title: "Trip #", dataIndex: "tripNo" },
    { title: "Passenger", dataIndex: "customerName" },
    { title: "Ride Type", dataIndex: "rideType" },
    {
      title: "Total",
      dataIndex: "grandTotal",
      render: (v) => `$${Number(v || 0).toFixed(2)}`,
    },
    { title: "Trip Status", dataIndex: "tripStatus" },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      render: (s, row) => (
        <Space size={4} wrap>
          <Tag color={s === "Paid" ? "green" : s === "Invoice" ? "orange" : "default"}>
            {s}
          </Tag>
          {row.paymentMethod ? <Tag color="gold">{row.paymentMethod}</Tag> : null}
        </Space>
      ),
    },
    {
      title: "Action",
      render: (row) =>
        row.paymentStatus === "Invoice" ? (
          <Button size="small" type="primary" onClick={() => openPayModal([row])}>
            Update Payment
          </Button>
        ) : null,
    },
  ];

  if (!partner && loading) {
    return <div className="main-containers">Loading...</div>;
  }

  if (!partner) {
    return (
      <div className="main-containers">
        <Button onClick={() => navigate("/partners")}>Back</Button>
        <p className="mt-3">Partner not found</p>
      </div>
    );
  }

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <Space>
          <Button onClick={() => navigate("/partners")}>Back</Button>
          <h4 className="mb-0">{partner.name}</h4>
          <Tag color={partner.status === "Active" ? "green" : "red"}>{partner.status}</Tag>
        </Space>
        <Button type="primary" onClick={() => setEditOpen(true)}>
          Edit Partner
        </Button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <Card title="Outstanding Invoice">
            <h3>${Number(outstanding.outstandingTotal || 0).toFixed(2)}</h3>
            <div>{outstanding.count || 0} open invoice trips</div>
          </Card>
        </div>
        <div className="col-md-4">
          <Card title="Employees">
            <h3>{employeeCount}</h3>
            <div>Managed via partner portal</div>
          </Card>
        </div>
        <div className="col-md-4">
          <Card title="Payment Terms">
            <h3>{partner.paymentTerms || "Net 30"}</h3>
            <div>{partner.billingEmail}</div>
          </Card>
        </div>
      </div>

      <Descriptions bordered size="small" column={2} className="mb-4">
        <Descriptions.Item label="Email">{partner.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{partner.phone || "-"}</Descriptions.Item>
        <Descriptions.Item label="Billing Email">{partner.billingEmail}</Descriptions.Item>
        <Descriptions.Item label="Address">{partner.address || "-"}</Descriptions.Item>
        <Descriptions.Item label="Notes" span={2}>
          {partner.notes || "-"}
        </Descriptions.Item>
      </Descriptions>

      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">Portal Users</h5>
        <Button onClick={() => setUserOpen(true)}>Add Portal User</Button>
      </div>
      <Table
        rowKey="_id"
        className="mb-4"
        columns={userColumns}
        dataSource={portalUsers}
        pagination={false}
      />

      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">Partner Bookings</h5>
        <Space>
          <Button
            type="primary"
            disabled={!selectedTripKeys.length}
            onClick={() =>
              openPayModal(trips.filter((t) => selectedTripKeys.includes(t._id)))
            }
          >
            Update selected ({selectedTripKeys.length})
          </Button>
          <Select
            defaultValue=""
            style={{ width: 180 }}
            onChange={(val) => {
              setSelectedTripKeys([]);
              loadTrips(val || undefined);
            }}
            options={[
              { value: "", label: "All payments" },
              { value: "Invoice", label: "Invoice" },
              { value: "Paid", label: "Paid" },
            ]}
          />
        </Space>
      </div>
      <Table
        rowKey="_id"
        loading={tripsLoading}
        columns={tripColumns}
        dataSource={trips}
        pagination={{ pageSize: 10 }}
        rowSelection={{
          selectedRowKeys: selectedTripKeys,
          onChange: (keys) => setSelectedTripKeys(keys),
          getCheckboxProps: (row) => ({
            disabled: row.paymentStatus !== "Invoice",
          }),
        }}
      />

      <Modal
        title="Edit Partner"
        open={editOpen}
        onCancel={() => setEditOpen(false)}
        onOk={handleUpdate}
        confirmLoading={saving}
      >
        <div className="d-flex flex-column gap-2">
          <Input
            placeholder="Name"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
          />
          <Input
            placeholder="Email"
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
          />
          <Input
            placeholder="Billing email"
            value={editForm.billingEmail}
            onChange={(e) => setEditForm({ ...editForm, billingEmail: e.target.value })}
          />
          <Input
            placeholder="Phone"
            value={editForm.phone}
            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
          />
          <Input
            placeholder="Address"
            value={editForm.address}
            onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
          />
          <Select
            value={editForm.paymentTerms}
            onChange={(val) => setEditForm({ ...editForm, paymentTerms: val })}
            options={[
              { value: "Net 15", label: "Net 15" },
              { value: "Net 30", label: "Net 30" },
              { value: "Net 45", label: "Net 45" },
              { value: "Net 60", label: "Net 60" },
            ]}
          />
          <Select
            value={editForm.status}
            onChange={(val) => setEditForm({ ...editForm, status: val })}
            options={[
              { value: "Active", label: "Active" },
              { value: "Inactive", label: "Inactive" },
            ]}
          />
          <Input.TextArea
            placeholder="Notes"
            value={editForm.notes}
            onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
            rows={2}
          />
        </div>
      </Modal>

      <Modal
        title="Add Portal User"
        open={userOpen}
        onCancel={() => setUserOpen(false)}
        onOk={handleCreateUser}
        confirmLoading={saving}
      >
        <div className="d-flex flex-column gap-2">
          <Input
            placeholder="Name"
            value={userForm.name}
            onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
          />
          <Input
            placeholder="Email"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
          />
          <Input.Password
            placeholder="Password"
            value={userForm.password}
            onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
          />
        </div>
      </Modal>

      <Modal
        title="Reset Portal Password"
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onOk={handleResetPassword}
        confirmLoading={saving}
      >
        <Input.Password
          placeholder="New password"
          value={resetForm.password}
          onChange={(e) => setResetForm({ ...resetForm, password: e.target.value })}
        />
      </Modal>

      <Modal
        title={
          payTrips.length > 1
            ? `Update payment · ${payTrips.length} invoices`
            : `Update payment · Trip #${payTrips[0]?.tripNo || ""}`
        }
        open={payOpen}
        onCancel={() => {
          setPayOpen(false);
          setPayTrips([]);
        }}
        onOk={markPaid}
        confirmLoading={paying}
        okText="Mark paid"
      >
        <p style={{ marginBottom: 12 }}>
          Amount:{" "}
          <strong>
            $
            {payTrips
              .reduce((sum, t) => sum + Number(t?.grandTotal || 0), 0)
              .toFixed(2)}
          </strong>
        </p>
        <Select
          style={{ width: "100%" }}
          value={payMethod}
          onChange={setPayMethod}
          options={[
            { value: "Cash/Check", label: "Cash / Check" },
            { value: "Card/Online", label: "Card / Online" },
          ]}
        />
      </Modal>
    </div>
  );
}

export default PartnerViewPage;
