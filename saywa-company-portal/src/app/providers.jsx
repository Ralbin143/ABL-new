import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider, theme } from "antd";
import ErrorBoundary from "../components/ErrorBoundary";

const antdTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: "#B8862F",
    colorInfo: "#B8862F",
    colorSuccess: "#2f9e6b",
    colorWarning: "#c4922a",
    colorError: "#c4453a",
    colorBgBase: "#f7f7f7",
    colorBgContainer: "#ffffff",
    colorBgElevated: "#ffffff",
    colorBorder: "rgba(0, 0, 0, 0.12)",
    colorText: "#111111",
    colorTextSecondary: "#5c5c5c",
    borderRadius: 8,
    fontFamily: "'Montserrat', system-ui, sans-serif",
    controlOutline: "rgba(184, 134, 47, 0.35)",
  },
  components: {
    Button: {
      primaryColor: "#0c0c0c",
      primaryShadow: "0 8px 20px rgba(184, 134, 47, 0.28)",
      defaultBorderColor: "rgba(0, 0, 0, 0.12)",
      fontWeight: 600,
    },
    Table: {
      headerBg: "#fafafa",
      headerColor: "#111111",
      rowHoverBg: "rgba(229, 187, 115, 0.1)",
      borderColor: "rgba(0, 0, 0, 0.08)",
    },
    Card: {
      colorBgContainer: "#ffffff",
    },
    Modal: {
      contentBg: "#ffffff",
      headerBg: "#ffffff",
    },
    Select: {
      optionSelectedBg: "rgba(229, 187, 115, 0.18)",
    },
    Tag: {
      defaultBg: "rgba(229, 187, 115, 0.14)",
      defaultColor: "#7a5a1e",
    },
    Tabs: {
      inkBarColor: "#B8862F",
      itemSelectedColor: "#B8862F",
      itemHoverColor: "#966f2a",
    },
  },
};

function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default AppProviders;
