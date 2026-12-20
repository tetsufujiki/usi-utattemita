import styles from "./vinyl-record.module.css";

export function VinylRecord({ className }: { className: string }) {
  return (
    <span className={`${styles.disc} ${className}`} aria-hidden="true">
      <span className={styles.label} />
    </span>
  );
}
