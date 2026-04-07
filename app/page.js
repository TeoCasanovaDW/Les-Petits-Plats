"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Banner from "@/components/Banner/Banner";
import RecipesList from "@/components/RecipesList/RecipesList";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  const [mainSearch, setMainSearch] = useState("");

  function handleMainSearchChange(event) {
    setMainSearch(event.target.value);
  }

  function handleMainSearchSubmit(event) {
    event.preventDefault();
  }


  return (
    <>
      <Banner
        searchValue={mainSearch}
        onSearchChange={handleMainSearchChange}
        onSearchSubmit={handleMainSearchSubmit}
      />

      <RecipesList 
        mainSearch={mainSearch}
      />

      <Footer />
    </>
  );
}