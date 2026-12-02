import type { Metadata } from "next";
import ReviewGate from "./review-gate";
import styles from "./review.module.css";

export const metadata: Metadata = {
  title: "设定",
  robots: { index: false, follow: false },
};

export default function DesignReviewPage() {
  return (
    <section className={`page ${styles.page}`}>
      <h1>设定</h1>
      <ReviewGate />
    </section>
  );
}
