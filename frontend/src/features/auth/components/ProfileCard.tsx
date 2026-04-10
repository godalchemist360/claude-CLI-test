"use client";

import { useAuth } from "../hooks/useAuth";

/** 將 ISO 8601 日期格式化為繁體中文友善格式 */
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

/** 個人資料卡片元件，顯示使用者 email 與帳號建立時間 */
export default function ProfileCard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p style={loadingStyle}>載入中...</p>;
  }

  if (!user) {
    return null;
  }

  return (
    <div style={cardStyle}>
      <div style={fieldStyle}>
        <span style={labelStyle}>電子郵件</span>
        <span style={valueStyle}>{user.email}</span>
      </div>
      <div style={dividerStyle} />
      <div style={fieldStyle}>
        <span style={labelStyle}>帳號建立時間</span>
        <span style={valueStyle}>{formatDate(user.createdAt)}</span>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  maxWidth: "400px",
  margin: "0 auto",
  padding: "32px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  backgroundColor: "#fff",
};

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "14px",
  color: "#6b7280",
};

const valueStyle: React.CSSProperties = {
  fontSize: "16px",
  color: "#111827",
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  backgroundColor: "#e5e7eb",
  margin: "16px 0",
};

const loadingStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#6b7280",
};
