"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/src/features/auth/components/LoginForm";
import { useAuth } from "@/src/features/auth/hooks/useAuth";

/** 登入頁面：已登入使用者自動跳轉至 /profile */
export default function LoginPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/profile");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div style={containerStyle}>
        <p>載入中...</p>
      </div>
    );
  }

  if (user) return null;

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>使用者登入</h1>
      <LoginForm />
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  padding: "20px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "24px",
  marginBottom: "24px",
};
