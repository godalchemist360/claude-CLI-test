"use client";

import ProfileCard from "@/src/features/auth/components/ProfileCard";
import Header from "@/src/shared/components/Header";
import Footer from "@/src/shared/components/Footer";
import styles from "./page.module.css";

/** 個人資料頁面：完整頁首（含登出）+ 帳戶資訊卡片 + 共用頁尾 */
export default function ProfilePage() {
  return (
    <div className={styles.page}>
      <Header variant="full" />
      <main className={styles.main}>
        <h1 className={styles.title}>帳戶資訊</h1>
        <ProfileCard />
      </main>
      <Footer />
    </div>
  );
}
