"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/src/features/auth/components/LoginForm";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import Header from "@/src/shared/components/Header";
import Footer from "@/src/shared/components/Footer";
import BrandPanel from "@/src/shared/components/BrandPanel";
import styles from "./page.module.css";

/** 登入頁面：左右分割佈局，已登入使用者自動跳轉至 /profile */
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
      <div className={styles.loading}>
        <p>系統載入中，請稍候...</p>
      </div>
    );
  }

  if (user) return null;

  return (
    <div className={styles.page}>
      <Header variant="minimal" />
      <main className={styles.main}>
        <BrandPanel />
        <section className={styles.formSection}>
          <div className={styles.formWrapper}>
            <h2 className={styles.title}>帳戶登入</h2>
            <LoginForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
