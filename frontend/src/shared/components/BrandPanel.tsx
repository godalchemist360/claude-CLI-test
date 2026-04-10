import styles from "./BrandPanel.module.css";

/** 登入頁左側品牌視覺區：深藍漸層背景 + 品牌標誌 + 標語 */
export default function BrandPanel() {
  return (
    <div className={styles.panel}>
      <div className={styles.content}>
        <div className={styles.logo} aria-hidden="true" />
        <h1 className={styles.brandName}>
          富盛金融
          <span className={styles.brandNameEn}>Prospera Finance</span>
        </h1>
        <p className={styles.tagline}>值得信賴的數位金融服務</p>
      </div>
    </div>
  );
}
