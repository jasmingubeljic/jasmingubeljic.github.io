import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <div className={`${styles.greeting} glitch-wrapper`}>
        <h1 className={`${styles["greeting-heading"]} glitch`} data-glitch="Hi">
          Hi
        </h1>
      </div>
      <h2 className={styles["profession-heading"]}>
        I am Jasmin, a product engineer.
      </h2>

      <p className={styles["about-me"]}>From ideas to real-world solutions.</p>
    </>
  );
}
