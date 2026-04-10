"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { validateLoginForm } from "../validation/loginValidation";
import { useLogin } from "../hooks/useLogin";
import type { ValidationResult } from "../types/auth";
import SecurityBadge from "@/src/shared/components/SecurityBadge";
import styles from "./LoginForm.module.css";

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
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          電子郵件地址
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
          autoComplete="email"
        />
        {validation.errors.email && (
          <span className={styles.fieldError}>
            {validation.errors.email}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="password" className={styles.label}>
          帳戶密碼
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          autoComplete="current-password"
        />
        {validation.errors.password && (
          <span className={styles.fieldError}>
            {validation.errors.password}
          </span>
        )}
      </div>

      {error && <div className={styles.apiError}>{error}</div>}

      <button
        type="submit"
        disabled={isLoading}
        className={styles.submitButton}
      >
        {isLoading ? "驗證中，請稍候..." : "安全登入"}
      </button>

      <SecurityBadge />
    </form>
  );
}
