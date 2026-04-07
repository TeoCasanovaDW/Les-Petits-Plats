import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";
import recipesData from "@/data/recipes.json";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function RecipeDetail({ params }) {
  const { slug } = await params;

  const recipe = recipesData.find((recipe) => recipe.slug === slug);

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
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
        </div>
      </header>

      <main className={styles.main}>
        <article className={styles.recipeDetail}>
          <div className={styles.imageColumn}>
            <div className={styles.imageWrapper}>
              <Image
                src={`/images/recipes/${recipe.image}`}
                alt={recipe.name}
                fill
                className={styles.recipeImage}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          <div className={styles.contentColumn}>
            <h1 className={styles.title}>{recipe.name}</h1>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Temps de préparation</h2>
              <div className={styles.timeBadge}>{recipe.time}min</div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Ingrédients</h2>

              <div className={styles.ingredientsGrid}>
                {recipe.ingredients.map((ingredient, index) => (
                  <div
                    key={`${ingredient.ingredient}-${index}`}
                    className={styles.ingredientItem}
                  >
                    <div className={styles.ingredientName}>
                      {ingredient.ingredient}
                    </div>
                    <div className={styles.ingredientQuantity}>
                      {ingredient.quantity ?? ""}
                      {ingredient.unit ? ` ${ingredient.unit}` : ""}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Ustensiles nécessaires</h2>

              <div className={styles.simpleList}>
                {recipe.ustensils.map((ustensil, index) => (
                  <div key={`${ustensil}-${index}`} className={styles.simpleItem}>
                    <div className={styles.ingredientName}>{ustensil}</div>
                    <div className={styles.ingredientQuantity}>1</div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Appareils nécessaires</h2>

              <div className={styles.simpleList}>
                <div className={styles.simpleItem}>
                  <div className={styles.ingredientName}>{recipe.appliance}</div>
                  <div className={styles.ingredientQuantity}>1</div>
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Recette</h2>
              <div className={styles.description}>
                {recipe.description.split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return recipesData.map((recipe) => ({
    slug: recipe.slug,
  }));
}