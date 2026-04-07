import styles from "./Banner.module.css";
import Image from "next/image";
import SearchBar from "@/components/SearchBar/SearchBar";

export default function Banner ({
  searchValue,
  onSearchChange,
  onSearchSubmit
}) {

    return (
    <div className={styles.banner}>
        <Image
          src="/images/logo.png"
          alt="Les petits plats"
          width={207}
          height={25}
          className={styles.bannerLogo}
          priority
        />

        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>
            DÉCOUVREZ NOS RECETTES DU QUOTIDIEN,SIMPLES ET DÉLICIEUSES
          </h1>

          <SearchBar
            searchValue={searchValue}
            onSearchChange={onSearchChange}
            onSearchSubmit={onSearchSubmit}
          />
        </div>
      </div>
    )
}