/**
 * Example RHF + Zod form for newly touched screens only.
 * Existing Formik login remains the default route until swapped deliberately.
 */
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Button, Alert } from "antd";
import { partnerLoginSchema } from "../../lib/formSchemas";

export default function LoginFormRhf({ onSubmit, loading, error }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(partnerLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  const email = watch("email");
  const password = watch("password");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {error ? <Alert type="error" message={error} style={{ marginBottom: 12 }} /> : null}
      <Form.Item
        label="Email"
        validateStatus={errors.email ? "error" : ""}
        help={errors.email?.message}
      >
        <Input
          value={email}
          onChange={(e) => setValue("email", e.target.value, { shouldValidate: true })}
          autoComplete="username"
        />
        <input type="hidden" {...register("email")} />
      </Form.Item>
      <Form.Item
        label="Password"
        validateStatus={errors.password ? "error" : ""}
        help={errors.password?.message}
      >
        <Input.Password
          value={password}
          onChange={(e) => setValue("password", e.target.value, { shouldValidate: true })}
          autoComplete="current-password"
        />
        <input type="hidden" {...register("password")} />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={loading} block>
        Sign in
      </Button>
    </form>
  );
}
