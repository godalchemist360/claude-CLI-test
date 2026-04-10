"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { validateLoginForm } from "../validation/loginValidation";
import { useLogin } from "../hooks/useLogin";
import type { ValidationResult } from "../types/auth";

/** 登入表單元件 */
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validation, setValidation] = useState<ValidationResult>({
    isValid: true,
    errors: {},
  });
  const { isLoading, error, handleLogin } = useLogin();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const result = validateLoginForm({ email, password });
    setValidation(result);

    if (!result.isValid) return;

    await handleLogin({ email, password });
  };

  return (
    <form onSubmit={onSubmit} noValidate style={formStyle}>
      <div style={fieldStyle}>
        <label htmlFor="email">電子郵件</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          autoComplete="email"
        />
        {validation.errors.email && (
          <span style={errorStyle}>{validation.errors.email}</span>
        )}
      </div>

      <div style={fieldStyle}>
        <label htmlFor="password">密碼</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          autoComplete="current-password"
        />
        {validation.errors.password && (
          <span style={errorStyle}>{validation.errors.password}</span>
        )}
      </div>

      {error && <div style={apiErrorStyle}>{error}</div>}

      <button type="submit" disabled={isLoading} style={buttonStyle}>
        {isLoading ? "登入中..." : "登入"}
      </button>
    </form>
  );
}

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  maxWidth: "400px",
  margin: "0 auto",
  padding: "32px",
};

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const inputStyle: React.CSSProperties = {
  padding: "8px 12px",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "16px",
};

const errorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "14px",
};

const apiErrorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "14px",
  padding: "8px",
  backgroundColor: "#fef2f2",
  borderRadius: "4px",
};

const buttonStyle: React.CSSProperties = {
  padding: "10px 16px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  fontSize: "16px",
  cursor: "pointer",
};
