"use client";

import ProfileCard from "@/src/features/auth/components/ProfileCard";
import Header from "@/src/shared/components/Header";
import Footer from "@/src/shared/components/Footer";
import styles from "./page.module.css";

/** 個人資料頁面：品牌 banner + 卡片 overlap 佈局 */
export default function ProfilePage() {
  return (
    <div className={styles.page}>
      <Header variant="full" />
      <div className={styles.banner}>
        <h1 className={styles.bannerTitle}>帳戶資訊</h1>
        <p className={styles.bannerSubtitle}>
          歡迎回來，您可以在此查看帳戶詳細資訊
        </p>
      </div>
      <main className={styles.main}>
        <div className={styles.cardWrapper}>
          <ProfileCard />
        </div>
      </main>
      <Footer />
    </div>
  );
}
