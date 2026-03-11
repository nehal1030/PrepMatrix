import styles from "./Notification.module.css";

export default function Notification({ message }) {
  if (!message) return null;

  return (
    <div className={styles.notification}>
      {message}
    </div>
  );
}