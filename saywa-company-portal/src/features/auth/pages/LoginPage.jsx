import React, { useState } from "react";
import { Alert, Button, Form, Input, message } from "antd";
import { apiClient } from "../../../services/apiClient";
import { COMPANY_LOGIN } from "../../../const/ApiConst";

function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onFinish = async (values) => {
    setLoading(true);
    setError("");
    try {
      const res = await apiClient.post(COMPANY_LOGIN, {
        email: values.email,
        password: values.password,
      });
      sessionStorage.setItem("company_token", res.data.token);
      sessionStorage.setItem("company_name", res.data.data.companyName);
      sessionStorage.setItem("company_user_name", res.data.data.name);
      sessionStorage.setItem("company_id", res.data.data.companyId);
      sessionStorage.setItem("company_terms", res.data.data.paymentTerms || "Net 30");
      message.success("Login successful");
      window.location.href = "/";
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <img src="/logo.png" alt="All Black Limo" />
        <span className="login-eyebrow">All Black Limo</span>
        <h2 className="login-brand-title">Partner Portal</h2>
        <p className="subtitle">
          Corporate accounts · employees · rides · invoice billing
        </p>
        {error ? (
          <Alert type="error" message={error} style={{ marginBottom: 16 }} showIcon />
        ) : null}
        <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input size="large" placeholder="you@company.com" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Password is required" }]}
          >
            <Input.Password size="large" placeholder="Password" />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={loading}
            className="abl-btn"
            style={{ height: 46, marginTop: 8 }}
          >
            Sign in
          </Button>
        </Form>
        <p className="login-footer-note">
          Need help?{" "}
          <a href="mailto:reservations@allblacklimoseattle.com">
            reservations@allblacklimoseattle.com
          </a>
          {" · "}
          <a href="tel:2066728281">206-672-8281</a>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
