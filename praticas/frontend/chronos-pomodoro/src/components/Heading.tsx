import styles from './Heading.module.css';

export function Heading() {
  return (
    <h1 className={`${styles.heading} ${styles.cyanText}`}>
     Hello world!
    </h1>
  );
}