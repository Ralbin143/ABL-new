import React, { useMemo, useState } from "react";
import { Modal, Radio, Space, message } from "antd";
import { apiClient } from "../../../services/apiClient";
import {
  COMPANY_BILLING_CHECKOUT,
  COMPANY_BILLING_MARK_PAID,
} from "../../../const/ApiConst";

function paymentErrorMessage(err) {
  const status = err?.response?.status;
  const data = err?.response?.data;

  if (typeof data === "string") {
    if (status === 401 || status === 404 || data.includes("Unauthorized")) {
      return "Payment API route not found on this server. Point the portal at an API that has the latest billing payment routes, or redeploy the API.";
    }
    return data.slice(0, 160) || "Payment failed";
  }

  return (
    data?.message ||
    data?.error ||
    err?.message ||
    "Payment failed"
  );
}

/**
 * Modal to settle one or more Invoice trips via Cash/Check or Card/Online (Stripe).
 * Pass `trips` (array) and/or legacy `trip` (single).
 */
function PayInvoiceModal({ open, trip, trips, onClose, onPaid }) {
  const [method, setMethod] = useState("Cash/Check");
  const [submitting, setSubmitting] = useState(false);

  const selectedTrips = useMemo(() => {
    if (Array.isArray(trips) && trips.length) return trips;
    if (trip) return [trip];
    return [];
  }, [trip, trips]);

  const count = selectedTrips.length;
  const amount = selectedTrips
    .reduce((sum, t) => sum + Number(t?.grandTotal || 0), 0)
    .toFixed(2);
  const title =
    count > 1
      ? `Pay ${count} invoices`
      : `Pay invoice · Trip #${selectedTrips[0]?.tripNo || selectedTrips[0]?._id || ""}`;

  const handleOk = async () => {
    if (!count) return;
    const tripIds = selectedTrips.map((t) => t._id).filter(Boolean);
    setSubmitting(true);
    try {
      if (method === "Cash/Check") {
        await apiClient.post(COMPANY_BILLING_MARK_PAID, {
          tripIds,
          paymentMethod: "Cash/Check",
        });
        message.success(
          count > 1
            ? `${count} invoices marked paid (Cash/Check)`
            : `Trip #${selectedTrips[0]?.tripNo || ""} marked paid (Cash/Check)`
        );
        onPaid?.();
        onClose?.();
      } else {
        const res = await apiClient.post(COMPANY_BILLING_CHECKOUT, { tripIds });
        const url = res.data?.url;
        if (!url) {
          message.error("Checkout URL missing from server response");
          return;
        }
        window.location.href = url;
      }
    } catch (err) {
      message.error(paymentErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText={method === "Card/Online" ? "Continue to payment" : "Mark paid"}
      confirmLoading={submitting}
      destroyOnClose
      afterClose={() => setMethod("Cash/Check")}
    >
      <p style={{ marginBottom: 16 }}>
        {count > 1 ? (
          <>
            {count} trips · Total due: <strong>${amount}</strong>
          </>
        ) : (
          <>
            Amount due: <strong>${amount}</strong>
          </>
        )}
      </p>
      <Radio.Group
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        style={{ width: "100%" }}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Radio value="Cash/Check">Cash / Check</Radio>
          <Radio value="Card/Online">Card / Online payment</Radio>
        </Space>
      </Radio.Group>
      {method === "Card/Online" ? (
        <p style={{ marginTop: 12, color: "var(--text-muted)", fontSize: 13 }}>
          You will be redirected to a secure Stripe checkout for the full amount.
        </p>
      ) : (
        <p style={{ marginTop: 12, color: "var(--text-muted)", fontSize: 13 }}>
          Records {count > 1 ? "these invoices" : "this invoice"} as paid by cash or check.
        </p>
      )}
    </Modal>
  );
}

export default PayInvoiceModal;
