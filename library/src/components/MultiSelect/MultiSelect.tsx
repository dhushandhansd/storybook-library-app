import { useState, ChangeEvent, KeyboardEvent, useEffect } from "react";
import Tag from "../Tag/Tag";
import styles from "./styles/MultiSelect.module.scss";

interface MultiSelectProps {
  options: string[];
  placeholder?: string;
  onChange?: (tags: string[]) => void;
}

const MultiSelect = ({ options, placeholder = "Add tags...", onChange}: MultiSelectProps) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (onChange) {
      onChange(selectedTags);
    }
  }, [selectedTags, onChange]);

  const filteredOptions = options.filter(
    (opt) => 
      opt.toLowerCase().includes(inputValue.toLowerCase()) && 
      !selectedTags.includes(opt)
  );

  const handleSelect = (tag: string) => {
    setSelectedTags([...selectedTags, tag]);
    setInputValue("");
    setShowDropdown(false);
  };

  const removeTag = (tagToRemove: string) => {
    setSelectedTags(selectedTags.filter((tag) => tag !== tagToRemove));
  };


  return (
    <div className={styles.wrapper}>
      <div className={styles.inputArea}>
        {selectedTags.map((tag) => (
          <div key={tag} className={styles.tagPill} onClick={() => removeTag(tag)}>
            <Tag label={tag}/>
          </div>
        ))}

        <input
          type="text"
          value={inputValue}
          placeholder={selectedTags.length === 0 ? placeholder : ""}
          className={styles.nativeInput}
          onFocus={() => setShowDropdown(true)}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowDropdown(true);
          }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        />
      </div>

      {showDropdown && (
        <ul className={styles.dropdown}>
          {filteredOptions.map((item) => (
            <li key={item} onClick={() => handleSelect(item)}>
              {item}
            </li>
          ))}

          {inputValue && !options.some(item => item.toLowerCase() === inputValue.toLowerCase()) && (
            <li onClick={() => handleSelect(inputValue)}>
              <span>{inputValue}</span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
};
export default MultiSelect