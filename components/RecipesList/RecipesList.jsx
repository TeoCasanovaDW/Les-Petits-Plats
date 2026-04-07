import { useMemo, useState } from "react";

import FiltersBar from "@/components/FiltersBar/FiltersBar";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import recipes from "@/data/recipes.json";
import styles from "./RecipesList.module.css";

export default function RecipesList ({ mainSearch }) {
    
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [selectedUstensils, setSelectedUstensils] = useState([]);

  const filteredRecipes = useMemo(() => {
    const normalizedMainSearch = mainSearch.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const recipeName = recipe.name.toLowerCase();
      const recipeDescription = recipe.description.toLowerCase();

      const recipeIngredients = recipe.ingredients.map((item) =>
        item.ingredient.toLowerCase()
      );

      const recipeAppliance = recipe.appliance.toLowerCase();

      const recipeUstensils = recipe.ustensils.map((ustensil) =>
        ustensil.toLowerCase()
      );

      const matchMainSearch =
        normalizedMainSearch.length < 3 ||
        recipeName.includes(normalizedMainSearch) ||
        recipeDescription.includes(normalizedMainSearch) ||
        recipeIngredients.some((ingredient) =>
          ingredient.includes(normalizedMainSearch)
        );

      const matchIngredients = selectedIngredients.every((ingredient) =>
        recipeIngredients.includes(ingredient.toLowerCase())
      );

      const matchAppliances = selectedAppliances.every((appliance) =>
        recipeAppliance === appliance.toLowerCase()
      );

      const matchUstensils = selectedUstensils.every((ustensil) =>
        recipeUstensils.includes(ustensil.toLowerCase())
      );

      return (
        matchMainSearch &&
        matchIngredients &&
        matchAppliances &&
        matchUstensils
      );
    });
  }, [
    mainSearch,
    selectedIngredients,
    selectedAppliances,
    selectedUstensils,
  ]);

    return (

        <div className={styles.recipesList}>
            <FiltersBar
            recipes={filteredRecipes}
            selectedIngredients={selectedIngredients}
            setSelectedIngredients={setSelectedIngredients}
            selectedAppliances={selectedAppliances}
            setSelectedAppliances={setSelectedAppliances}
            selectedUstensils={selectedUstensils}
            setSelectedUstensils={setSelectedUstensils}
            recipesCount={filteredRecipes.length}
            />

            <div className={styles.recipesCardsContainer}>
                {filteredRecipes.length === 0 &&
                (mainSearch.trim().length >= 3 ||
                    selectedIngredients.length > 0 ||
                    selectedAppliances.length > 0 ||
                    selectedUstensils.length > 0) ? (
                    
                    <>
                        <p></p>
                        <p className={styles.noResults}>
                        Aucune recette ne contient "
                        {mainSearch || "ces critères"}", vous pouvez chercher
                        "tarte aux pommes", "poisson", etc.
                        </p>
                        <p></p>
                    </>
                ) : (
                    filteredRecipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                    />
                    ))
                )}
            </div>
        </div>

    )
}
