"use client";

import ProfileCard from "@/src/features/auth/components/ProfileCard";

/** 個人資料頁面：組合 ProfileCard 元件 */
export default function ProfilePage() {
  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>個人資料</h1>
      <ProfileCard />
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
