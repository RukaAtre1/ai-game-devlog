import type { Metadata } from "next";
import styles from "./review.module.css";

export const metadata: Metadata = {
  title: "设定",
  robots: { index: false, follow: false },
};

export default function DesignReviewPage() {
  return (
    <section className={`page ${styles.page}`}>
      <h1>设定</h1>
      <iframe className={styles.frame} title="整季剧情与美术设定" src="/spec-content/index.html" />
    </section>
  );
}
