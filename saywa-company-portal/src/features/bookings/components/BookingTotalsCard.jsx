import React from "react";
import { Card } from "antd";

function BookingTotalsCard({ liveTotals }) {
  return (
    <Card size="small" style={{ marginBottom: 16, background: "transparent" }}>
      <div>Subtotal: ${liveTotals.subTotal.toFixed(2)}</div>
      <div>Tax: ${liveTotals.tax.toFixed(2)}</div>
      <strong>Estimated total: ${liveTotals.totalAmount.toFixed(2)}</strong>
      <div style={{ color: "#666", marginTop: 6 }}>
        Charged to corporate invoice ({sessionStorage.getItem("company_terms") || "Net 30"})
      </div>
    </Card>
  );
}

export default BookingTotalsCard;
