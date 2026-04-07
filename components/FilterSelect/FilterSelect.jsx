"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./FilterSelect.module.css";
import Image from "next/image";

export default function FilterSelect({
  label,
  options,
  selectedValues = [],
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlighted, setHighlighted] = useState(null);
  const wrapperRef = useRef(null);

  function normalizeText(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  const filteredOptions = useMemo(() => {
    const normalizedSearch = normalizeText(search);

    return options.filter((option) => {
      const normalizedOption = normalizeText(option);

      const isAlreadySelected = selectedValues.some(
        (selectedValue) => normalizeText(selectedValue) === normalizedOption
      );

      if (isAlreadySelected) return false;

      if (!normalizedSearch) return true;

      return normalizedOption.includes(normalizedSearch);
    });
  }, [options, search, selectedValues]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearch("");
        setHighlighted(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (filteredOptions.length > 0) {
      setHighlighted(filteredOptions[0]);
    } else {
      setHighlighted(null);
    }
  }, [search, filteredOptions]);

  function handleToggle() {
    setIsOpen((prev) => !prev);
    if (isOpen) {
      setSearch("");
      setHighlighted(null);
    }
  }

  function handleSelect(option) {
    onSelect(option);
    setSearch("");
    setIsOpen(false);
  }

  function handleClearSearch() {
    setSearch("");
  }

  function handleKeyDown(event) {
    if (!isOpen) return;

    const currentIndex = filteredOptions.findIndex(
      (option) => option === highlighted
    );

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex =
        currentIndex < filteredOptions.length - 1 ? currentIndex + 1 : 0;
      setHighlighted(filteredOptions[nextIndex]);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex =
        currentIndex > 0 ? currentIndex - 1 : filteredOptions.length - 1;
      setHighlighted(filteredOptions[prevIndex]);
    }

    if (event.key === "Enter" && highlighted) {
      event.preventDefault();
      handleSelect(highlighted);
    }

    if (event.key === "Escape") {
      setIsOpen(false);
      setSearch("");
      setHighlighted(null);
    }
  }

  return (
    <div className={styles.selectWrapper} ref={wrapperRef}>
      <button
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ""}`}
        onClick={handleToggle}
        aria-expanded={isOpen}
      >
        <span className={styles.triggerLabel}>{label}</span>
        <span className={styles.chevron}>
          {isOpen ?
          <Image
            src="/images/arrow_down_icon.png"
            alt="ouvrir"
            width={13}
            height={6}
          />
          :
          <Image
          src="/images/arrow_up_icon.png"
          alt="ouvrir"
            width={13}
            height={6}
          />
        }
          
        </span>
      </button>

      {isOpen && (
        <div className={styles.dropdown} onKeyDown={handleKeyDown}>
          <div className={styles.searchBox}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
              autoFocus
            />

            {search && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClearSearch}
                aria-label="Effacer"
              >
                <Image
                  src="/images/clear_search_icon.png"
                  alt="supprimer la recherche"
                  width={8} height={8}
                />
              </button>
            )}

            <span className={styles.searchIcon}>
                <Image
                  src="/images/tag_search_icon.png"
                  alt="rechercher le tag"
                  width={14} height={14}
                />
            </span>
          </div>

          <ul className={styles.optionsList}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const isActive = highlighted === option;
                const isSelected = selectedValues.includes(option);

                return (
                  <li key={option}>
                    <button
                      type="button"
                      className={`${styles.option} ${
                        isActive ? styles.optionActive : ""
                      } ${isSelected ? styles.optionSelected : ""}`}
                      onMouseEnter={() => setHighlighted(option)}
                      onClick={() => handleSelect(option)}
                    >
                      {option}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className={styles.empty}>Aucun résultat</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}