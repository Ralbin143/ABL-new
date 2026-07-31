import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function LoginInput({ label, error, password, value, onChange, name, id }) {
  const [isVisible, setIsVisible] = useState(true);
  return (
    <div
      style={{
        background: "#303030ff",
        color: "#b5b5b5",
        padding: "10px",
        borderRadius: "10px",
        position: "relative",
      }}
    >
      <label>{label}</label>
      <input
        type={password && isVisible ? "password" : "text"}
        className="emptyInput loginInputPassword"
        value={value}
        onChange={onChange}
        name={name}
        id={id}
      />
      <div className=" text-danger error" style={{ fontSize: "12px" }}>
        {error}
      </div>
      {password && (
        <div
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            cursor: "pointer",
          }}
        >
          {isVisible ? (
            <FaEyeSlash onClick={() => setIsVisible(!isVisible)} />
          ) : (
            <FaEye onClick={() => setIsVisible(!isVisible)} />
          )}
        </div>
      )}
    </div>
  );
}

export default LoginInput;
