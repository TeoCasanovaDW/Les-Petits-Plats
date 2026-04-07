import Link from "next/link";
import Image from "next/image";
import styles from "./RecipeCard.module.css";

export default function RecipeCard ({ recipe }) {
    return (
        <Link
            href={`/recette/${recipe.slug}`}
            className={styles.recipesCard}>
            <div className={styles.topPart}>
            <Image
                src={`/images/recipes/${recipe.image}`}
                alt={recipe.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.recipeImage}
            />
            <p className={styles.timeLabel}>{recipe.time} min</p>
            </div>

            <div className={styles.cardInfos}>
            <h2>{recipe.name}</h2>
            <h3>Recette</h3>
            <div className={styles.recipe}>{recipe.description}</div>

            <h3>Ingrédients</h3>
            <div className={styles.ingredientsList}>
                {recipe.ingredients.map((ingredient, index) => (
                <div
                    key={`${ingredient.ingredient}-${index}`}
                    className={styles.ingredient}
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
            </div>
        </Link>
    )
}