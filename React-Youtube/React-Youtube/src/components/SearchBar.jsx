import styles from "./MainHeader.module.css";
import { IoSearch } from "react-icons/io5";
import { useState } from "react";

function SearchBar({ onSearch }) {
  const [inputText, setInputText] = useState("");

  function handleSearchInput(event) {
    const lowerCaseInput = event.target.value.toLowerCase();
    setInputText(lowerCaseInput);
  }

  function handleButtonClick() {
    onSearch(inputText);
    console.log("Button clicked with input:", inputText);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      onSearch(inputText);
      console.log("Enter pressed with input:", inputText);
    }
  }

  return (
    <div className={styles.center}>
      <span className={styles.searchspan}>
        <input
          id="searchbar"
          type="text"
          placeholder="Search"
          className={styles.searchinput}
          onChange={handleSearchInput}
          onKeyDown={handleKeyDown}
          value={inputText}
        />
        <button className={styles.searchbutton} onClick={handleButtonClick}>
          <IoSearch size={20} color="white" />
        </button>
      </span>
    </div>
  );
}

export default SearchBar;
