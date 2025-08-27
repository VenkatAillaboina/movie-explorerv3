import Link from "next/link";
import styles from "@/styles/NotFound.module.css";

const NotFoundPage = () => (
  <div className={styles.notFoundContainer}>
    <img alt="404" src="/404.svg" />
    <h1 className={styles.notFoundTitle}>404 - Page Not Found</h1>
    <p className={styles.notFoundText}>
      Oops! The page you’re looking for doesn’t exist.
    </p>
    <Link href="/" className={styles.homeLink}>
      Go Back Home
    </Link>
  </div>
);

export default NotFoundPage;