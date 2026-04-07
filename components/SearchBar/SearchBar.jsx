"use client"

import styles from "./SearchBar.module.css";
import Image from "next/image";

export default function SearchBar ({
  searchValue,
  onSearchChange,
  onSearchSubmit,
}) {
    return (
        <form className={styles.searchForm} onSubmit={onSearchSubmit}>
            <input
                type="text"
                name="search"
                id="search"
                placeholder="Rechercher une recette, un ingrédient, ..."
                className={styles.searchInput}
                value={searchValue}
                onChange={onSearchChange}
            />

            <button type="submit" className={styles.searchButton} aria-label="Rechercher">
                <Image
                src="/images/search_icon.png"
                alt=""
                width={27}
                height={28}
                className={styles.searchIcon}
                priority
                />
            </button>
        </form>
    )
}