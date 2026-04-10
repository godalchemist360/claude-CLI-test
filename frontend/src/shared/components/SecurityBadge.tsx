import styles from "./SecurityBadge.module.css";

/** 安全信任標記：盾牌圖示 + 安全聲明文字 */
export default function SecurityBadge() {
  return (
    <div className={styles.badge}>
      <span className={styles.shield} aria-hidden="true" />
      <span className={styles.text}>您的連線受到加密保護</span>
    </div>
  );
}
