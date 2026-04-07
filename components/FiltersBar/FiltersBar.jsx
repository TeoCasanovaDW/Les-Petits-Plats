import { useMemo } from "react";
import FilterSelect from "../FilterSelect/FilterSelect";
import SelectedTag from "../SelectedTag/SelectedTag";
import styles from "../FiltersBar/FiltersBar.module.css";

export default function FiltersBar({
  recipes,
  selectedIngredients,
  setSelectedIngredients,
  selectedAppliances,
  setSelectedAppliances,
  selectedUstensils,
  setSelectedUstensils,
  recipesCount,
}) {
  
  function normalizeText(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function buildUniqueList(recipes, getValues) {
    const list = [];

    recipes.forEach((recipe) => {
      const values = getValues(recipe);

      values.forEach((value) => {
        const normalized = normalizeText(value);

        const alreadyExists = list.some(
          (item) => normalizeText(item) === normalized
        );

        if (!alreadyExists) {
          list.push(value);
        }
      });
    });

    return list.sort((a, b) =>
      a.localeCompare(b, "fr", { sensitivity: "base" })
    );
  }

  const ingredientsList = useMemo(() => {
    return buildUniqueList(recipes, (recipe) =>
      recipe.ingredients.map((ingredient) => ingredient.ingredient)
    );
  }, [recipes]);

  const appliancesList = useMemo(() => {
    return buildUniqueList(recipes, (recipe) => [recipe.appliance]);
  }, [recipes]);

  const ustensilsList = useMemo(() => {
    return buildUniqueList(recipes, (recipe) => recipe.ustensils);
  }, [recipes]);

  function addUniqueValue(value, list, setter) {
    const normalizedValue = normalizeText(value);

    const alreadyExists = list.some(
      (item) => normalizeText(item) === normalizedValue
    );

    if (alreadyExists) return;

    setter([...list, value]);
  }

  function removeValue(value, list, setter) {
    setter(list.filter((item) => item !== value));
  }

  return (
    <div className={styles.recipesLabelsBar}>
      <div className={styles.recipesLabels}>
        <FilterSelect
          label="Ingrédients"
          options={ingredientsList}
          selectedValues={selectedIngredients}
          onSelect={(value) =>
            addUniqueValue(value, selectedIngredients, setSelectedIngredients)
          }
        />

        <FilterSelect
          label="Appareils"
          options={appliancesList}
          selectedValues={selectedAppliances}
          onSelect={(value) =>
            addUniqueValue(value, selectedAppliances, setSelectedAppliances)
          }
        />

        <FilterSelect
          label="Ustensiles"
          options={ustensilsList}
          selectedValues={selectedUstensils}
          onSelect={(value) =>
            addUniqueValue(value, selectedUstensils, setSelectedUstensils)
          }
        />
      </div>

      <div className={styles.recipesNb}>
        {recipesCount > 1 ? `${recipesCount} recettes` : `${recipesCount} recette`}
      </div>

      <div className={styles.tagsRow}>
        {selectedIngredients.map((item) => (
          <SelectedTag
            key={`ingredient-${item}`}
            item={item}
            selectedItem={selectedIngredients}
            setSelectedItem={setSelectedIngredients}
            removeValue={removeValue}
          />
        ))}

        {selectedAppliances.map((item) => (
          <SelectedTag
            key={`appliance-${item}`}
            item={item}
            selectedItem={selectedAppliances}
            setSelectedItem={setSelectedAppliances}
            removeValue={removeValue}
          />
        ))}

        {selectedUstensils.map((item) => (
          <SelectedTag
            key={`ustensil-${item}`}
            item={item}
            selectedItem={selectedUstensils}
            setSelectedItem={setSelectedUstensils}
            removeValue={removeValue}
          />
        ))}
      </div>
    </div>
  );
}