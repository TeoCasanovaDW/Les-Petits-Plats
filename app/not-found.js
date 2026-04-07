import Image from "next/image";
import Link from "next/link";
import styles from "./not-found.module.css";
import Footer from "@/components/Footer/Footer";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.logoLink}>
          <Image
            src="/images/logo.png"
            alt="Les Petits Plats"
            width={207}
            height={25}
            className={styles.logo}
            priority
          />
        </Link>
      </header>

      <main className={styles.main}>
        <div className={styles.content}>
          <h1 className={styles.title}>404 :(</h1>
          <p className={styles.text}>
            La page que vous demandez est introuvable.
          </p>
        </div>
      </main>

      <Footer />
      
    </div>
  );
}