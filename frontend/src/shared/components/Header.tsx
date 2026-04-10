"use client";

import { useRouter } from "next/navigation";
import { apiRequest } from "@/src/shared/lib/apiClient";
import styles from "./Header.module.css";

/** 頁首元件屬性 */
interface HeaderProps {
  /** 完整模式顯示登出按鈕，極簡模式僅顯示品牌名稱 */
  variant?: "minimal" | "full";
}

/** 頁首元件：支援極簡模式（登入頁）與完整模式（個人資料頁） */
export default function Header({ variant = "minimal" }: HeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
    } catch {
      /* 即使登出 API 失敗，仍跳轉至登入頁 */
    }
    router.push("/login");
  };

  return (
    <header className={styles.header}>
      <span className={styles.brand}>富盛金融 Prospera Finance</span>
      {variant === "full" && (
        <button
          type="button"
          className={styles.logoutButton}
          onClick={handleLogout}
        >
          <span className={styles.logoutIcon} aria-hidden="true" />
          登出
        </button>
      )}
    </header>
  );
}
