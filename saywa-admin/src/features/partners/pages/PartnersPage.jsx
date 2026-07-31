import { Button, Input, Modal, Table, message, Select, Space } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../../services/apiClient";
import { PARTNERS_CREATE, PARTNERS_LIST } from "../../../Const/ApiConst";

function PartnersPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [partners, setPartners] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchKey, setSearchKey] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    billingEmail: "",
    paymentTerms: "Net 30",
    notes: "",
    portalUserName: "",
    portalUserEmail: "",
    portalPassword: "",
  });

  const loadPartners = async (pageNum = 1, search = searchKey) => {
    setLoading(true);
    try {
      const res = await apiClient.post(PARTNERS_LIST, {
        page: pageNum,
        per_page: 10,
        searchKey: search,
      });
      setPartners(res.data.data || []);
      setTotal(res.data.total || 0);
      setPage(pageNum);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load partners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPartners(1);
    // eslint-disable-next-line
  }, []);

  const openCreate = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      billingEmail: "",
      paymentTerms: "Net 30",
      notes: "",
      portalUserName: "",
      portalUserEmail: "",
      portalPassword: "",
    });
    setModalOpen(true);
  };

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.billingEmail) {
      message.warning("Name, email and billing email are required");
      return;
    }
    if (form.portalUserEmail && !form.portalPassword) {
      message.warning("Portal password is required when creating a portal user");
      return;
    }
    setSaving(true);
    try {
      await apiClient.post(PARTNERS_CREATE, form);
      message.success("Partner created");
      setModalOpen(false);
      loadPartners(1);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to create partner");
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Billing Email", dataIndex: "billingEmail" },
    { title: "Payment Terms", dataIndex: "paymentTerms" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <span style={{ color: status === "Active" ? "green" : "red" }}>{status}</span>
      ),
    },
    {
      title: "Action",
      render: (row) => (
        <Button type="primary" onClick={() => navigate(`/partners/${row._id}`)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Partners</h4>
        <Space>
          <Input.Search
            placeholder="Search partners"
            allowClear
            onSearch={(val) => {
              setSearchKey(val);
              loadPartners(1, val);
            }}
            style={{ width: 260 }}
          />
          <Button type="primary" onClick={openCreate}>
            Add Partner
          </Button>
        </Space>
      </div>

      <Table
        rowKey="_id"
        loading={loading}
        columns={columns}
        dataSource={partners}
        pagination={{
          current: page,
          total,
          pageSize: 10,
          onChange: (p) => loadPartners(p),
        }}
      />

      <Modal
        title="Create Partner"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleCreate}
        confirmLoading={saving}
        okText="Create"
        width={640}
      >
        <div className="d-flex flex-column gap-2">
          <Input
            placeholder="Partner name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            placeholder="Billing email *"
            value={form.billingEmail}
            onChange={(e) => setForm({ ...form, billingEmail: e.target.value })}
          />
          <Input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <Input
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
          <Select
            value={form.paymentTerms}
            onChange={(val) => setForm({ ...form, paymentTerms: val })}
            options={[
              { value: "Net 15", label: "Net 15" },
              { value: "Net 30", label: "Net 30" },
              { value: "Net 45", label: "Net 45" },
              { value: "Net 60", label: "Net 60" },
            ]}
          />
          <Input.TextArea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            rows={2}
          />
          <hr />
          <strong>Portal admin (optional)</strong>
          <Input
            placeholder="Portal user name"
            value={form.portalUserName}
            onChange={(e) => setForm({ ...form, portalUserName: e.target.value })}
          />
          <Input
            placeholder="Portal user email"
            value={form.portalUserEmail}
            onChange={(e) => setForm({ ...form, portalUserEmail: e.target.value })}
          />
          <Input.Password
            placeholder="Portal password"
            value={form.portalPassword}
            onChange={(e) => setForm({ ...form, portalPassword: e.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
}

export default PartnersPage;
