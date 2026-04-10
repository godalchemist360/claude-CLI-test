import styles from "./Footer.module.css";

/** 共用頁尾元件：顯示版權聲明 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copyright}>
        &copy; 2026 富盛金融 Prospera Finance
      </span>
    </footer>
  );
}
