import { Alert, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';

function ForgotPasswordForm({
  authFormTitle,
  resetPasswordEmail,
  setResetPasswordEmail,
  restEmailError,
  setRestEmailError,
  passwordResetSuccessmessage,
  setPasswordResetSuccessmessage,
  restPasswordLoading,
  restPasswordAction,
  sanitizeEmail,
  setAuthError,
  setContainerType,
  setSignUpContainer,
}) {
  const dispatch = useDispatch();

  return (
    <>
      <h4 className="text-center mb-4">
        <strong style={{ color: "#7d7d7dff" }}>{authFormTitle}</strong>
      </h4>
      <input
        type="email"
        placeholder="Email"
        className="emptyInput p-2"
        value={resetPasswordEmail}
        onChange={(e) => {
          setRestEmailError("");
          setResetPasswordEmail(sanitizeEmail(e.target.value));
        }}
      />
      <small className="text-danger">{restEmailError}</small>
      {passwordResetSuccessmessage ? (
        <Alert className="text-start">
          A reset link has been sent to your email. Check your inbox and
          your spam folder.
        </Alert>
      ) : (
        ""
      )}
      <Button
        loading={restPasswordLoading}
        variant="contained"
        className="mt-3"
        style={{ background: "black" }}
        onClick={() => !restPasswordLoading && restPasswordAction()}
      >
        {restPasswordLoading ? "Sending reset link" : "Reset Password"}
      </Button>
      <div
        style={{ fontSize: "13px", color: "#7d7d7dff" }}
        className="mt-2"
      >
        Already have an account?{" "}
        <span
          style={{ cursor: "pointer", fontSize: "13px", color: "#c19b65" }}
          onClick={() => {
            setAuthError("");
            dispatch(setAuthFormTitle("Sign In"));
            setContainerType("login");
            dispatch(setAuthModalContainerType("login"));
            setRestEmailError("");
            setPasswordResetSuccessmessage(false);
            setSignUpContainer(false);
          }}
        >
          Click Here{" "}
        </span>
        to Login
      </div>
    </>
  );
}

export default ForgotPasswordForm;
