"use client";

import { useAuth } from "../hooks/useAuth";
import styles from "./ProfileCard.module.css";

/** 將 ISO 8601 日期格式化為繁體中文友善格式 */
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

/** 個人資料卡片元件，顯示使用者帳戶資訊 */
export default function ProfileCard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p className={styles.loading}>系統載入中，請稍候...</p>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className={styles.card}>
      <div className={styles.field}>
        <span className={styles.label}>電子郵件地址</span>
        <span className={styles.value}>{user.email}</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.field}>
        <span className={styles.label}>帳戶建立日期</span>
        <span className={styles.value}>{formatDate(user.createdAt)}</span>
      </div>
    </div>
  );
}
