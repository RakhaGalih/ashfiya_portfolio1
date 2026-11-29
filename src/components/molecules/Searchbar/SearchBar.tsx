import styles from "./SearchBar.module.css";
import { Input } from "../../atoms/controls/Input/Input";
import { IconButton } from "../IconButton/IconButton";
import { useState } from "react";
import type { SearchBarProps } from "./SearchBar.types";

export const SearchBar = ({
  placeholder = "Search...",
  onSearch,
  onChange,
  fullWidth,
  defaultValue = "",
  inputSize,
}: SearchBarProps) => {
  const [value, setValue] = useState(defaultValue);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);
    if (onChange) {
      onChange(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ""}`}>
      <Input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`${styles.input} ${
          inputSize === "sm"
            ? styles.inputSm
            : inputSize === "lg"
            ? styles.inputLg
            : styles.inputMd
        }`}
        backgroundColor="white"
        inputSize={inputSize}
      />

      <IconButton
        icon="search"
        onClick={handleSearch}
        className={styles.searchButton}
        padding="sm"
        color="grey"
      />
    </div>
  );
};