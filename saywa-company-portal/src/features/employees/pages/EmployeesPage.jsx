import React, { useEffect, useState } from "react";
import { Button, Form, Input, Modal, Select, Space, Table, Tag, message } from "antd";
import { apiClient } from "../../../services/apiClient";
import {
  COMPANY_EMPLOYEES_CREATE,
  COMPANY_EMPLOYEES_LIST,
  COMPANY_EMPLOYEES_UPDATE,
} from "../../../const/ApiConst";
import { PageHeader } from "../../../components/ui";

function EmployeesPage() {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();
  const [searchKey, setSearchKey] = useState("");

  const loadEmployees = async (search = searchKey) => {
    setLoading(true);
    try {
      const res = await apiClient.post(COMPANY_EMPLOYEES_LIST, {
        searchKey: search,
        page: 1,
        per_page: 100,
      });
      setEmployees(res.data.data || []);
    } catch (err) {
      message.error(err?.response?.data?.message || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
    // eslint-disable-next-line
  }, []);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({ status: "Active" });
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    form.setFieldsValue({
      name: row.name,
      email: row.email,
      phone: row.phone,
      employeeCode: row.employeeCode,
      department: row.department,
      status: row.status,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      if (editing) {
        await apiClient.post(COMPANY_EMPLOYEES_UPDATE, { id: editing._id, ...values });
        message.success("Employee updated");
      } else {
        const res = await apiClient.post(COMPANY_EMPLOYEES_CREATE, values);
        if (res.data.temporaryPassword) {
          Modal.success({
            title: "Employee + booking account created",
            content: (
              <div>
                <p>
                  A customer account was created so this employee can use the booking website.
                </p>
                <p>
                  <strong>Email:</strong> {values.email}
                  <br />
                  <strong>Temporary password:</strong> {res.data.temporaryPassword}
                </p>
                <p>Credentials were also emailed when mail is configured.</p>
              </div>
            ),
          });
        } else if (res.data.customerCreated === false) {
          message.success("Employee added and linked to existing customer account");
        } else {
          message.success("Employee added with booking account");
        }
      }
      setModalOpen(false);
      loadEmployees();
    } catch (err) {
      if (err?.errorFields) return;
      message.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phone" },
    { title: "Code", dataIndex: "employeeCode" },
    { title: "Department", dataIndex: "department" },
    {
      title: "Booking account",
      render: (row) =>
        row.customerId ? (
          <Tag color="gold">Customer linked</Tag>
        ) : (
          <Tag>Not linked</Tag>
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => <Tag color={s === "Active" ? "green" : "red"}>{s}</Tag>,
    },
    {
      title: "Action",
      render: (row) => (
        <Button size="small" onClick={() => openEdit(row)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="page-card">
      <PageHeader
        title="Employees"
        subtitle="New employees are registered as customers and can book on the public site."
        extra={
          <Space>
            <Input.Search
              placeholder="Search"
              allowClear
              onSearch={(val) => {
                setSearchKey(val);
                loadEmployees(val);
              }}
              style={{ width: 220 }}
            />
            <Button type="primary" className="abl-btn" onClick={openCreate}>
              Add Employee
            </Button>
          </Space>
        }
      />

      <Table rowKey="_id" loading={loading} columns={columns} dataSource={employees} />

      <Modal
        title={editing ? "Edit Employee" : "Add Employee"}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSave}
        confirmLoading={saving}
        okText={editing ? "Save" : "Create account"}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true, message: "Name is required" }]}>
            <Input placeholder="Full name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required for booking login" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="employee@company.com" disabled={!!editing?.customerId} />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input placeholder="Contact number" />
          </Form.Item>
          {!editing ? (
            <Form.Item
              name="password"
              label="Booking password (optional)"
              extra="Leave blank to auto-generate. They can sign in on the booking website with this email/password."
            >
              <Input.Password placeholder="Min 8 characters" />
            </Form.Item>
          ) : null}
          <Form.Item name="employeeCode" label="Employee Code">
            <Input />
          </Form.Item>
          <Form.Item name="department" label="Department">
            <Input />
          </Form.Item>
          {editing ? (
            <Form.Item name="status" label="Status">
              <Select
                options={[
                  { value: "Active", label: "Active" },
                  { value: "Inactive", label: "Inactive" },
                ]}
              />
            </Form.Item>
          ) : null}
        </Form>
      </Modal>
    </div>
  );
}

export default EmployeesPage;
