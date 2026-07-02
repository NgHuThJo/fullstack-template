import { useNavigate } from "@tanstack/react-router";
import styles from "./not-found.module.css";
import { Button } from "#frontend/shared/primitives/button";

export function NotFound() {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate({
      to: "/dashboard",
      replace: true,
    });
  };

  return (
    <div className={styles.layout}>
      <header className={styles["header"]}>
        <p>Something went wrong</p>
      </header>
      <div className={styles.body}>
        <p>
          The page you tried to visit does not exist. Please check the URL and
          retry.
        </p>
        <Button variant="cta-primary" onClick={handleRetry}>
          Back to dashboard
        </Button>
      </div>
    </div>
  );
}
