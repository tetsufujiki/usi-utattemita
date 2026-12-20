import type { ReactNode } from "react";
import styles from "./track-heading.module.css";

type TrackHeadingProps = {
  id: string;
  number: string;
  title: ReactNode;
  subtitle: ReactNode;
  description?: string;
  variant: "feeling" | "session" | "sing" | "price" | "studio" | "faq";
};

export function TrackHeading({ id, number, title, subtitle, description, variant }: TrackHeadingProps) {
  return (
    <div className={`${styles.heading} ${styles[variant]}`}>
      <h2 id={id}>
        <span className={styles.track} lang="en">
          <span className={styles.number}>{number}</span>
          <span className={styles.slash}> / </span>
          <span className={styles.title}>{title}</span>
        </span>
        <span className={`${styles.subtitle} font-heading`}>{subtitle}</span>
      </h2>
      {description && <p className="text-base font-semibold leading-relaxed">{description}</p>}
    </div>
  );
}
