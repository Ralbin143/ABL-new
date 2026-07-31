import { Result, Button } from "antd";
import Login from "../features/auth";

const AUTH_TOKEN_KEY = "wsstfaarvav";

/**
 * Gates authenticated shell behind sessionStorage token `wsstfaarvav`.
 * When missing, renders the Login page (same behavior as the previous App ternary).
 */
export default function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem(AUTH_TOKEN_KEY);

  if (token === null || token === "") {
    return <Login />;
  }

  return children;
}

/** Optional helper if a route needs an explicit "unauthorized" UI later. */
export function UnauthorizedFallback() {
  return (
    <Result
      status="403"
      title="Unauthorized"
      subTitle="Please sign in to continue."
      extra={
        <Button type="primary" onClick={() => window.location.reload()}>
          Go to login
        </Button>
      }
    />
  );
}
