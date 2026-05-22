import {
  Eye12Regular,
  PersonRegular,
  Warning12Regular,
} from "@fluentui/react-icons";
import styles from "./styles/Input.module.scss";
import { ChangeEvent } from "react";

const InputField = ({
  placeholder,
  type = "text",
  value,
  varient,
  icon,
  isEditable = false,
  onChange
}: InputProps) => {
  const fieldIcons = {
    email: <PersonRegular />,
    password: <Eye12Regular />,
    error: <Warning12Regular color="red" />,
    loading: <span className={styles.loader}></span>,
  };

  const containerClasses = [
    styles.inputContainer,
    varient === "error" ? styles.error : ""
  ].filter(Boolean).join(" ");

  return (
    <div className={containerClasses}>
      {icon && fieldIcons[icon] && (
        <span className={styles.iconWrapper}>
          {fieldIcons[icon]}
        </span>
      )}

      <input
        className={styles.nativeInput}
        placeholder={placeholder}
        type={type}
        defaultValue={value}
        disabled={isEditable}
        onChange={onChange}
      />
    </div>
  );
};

interface InputProps {
  placeholder: string,
  type: 'text' | 'email' | 'password',
  value: string,
  varient: 'primary' | 'error' | 'secondary',
  icon?: 'email' | 'error' | 'loading',
  isEditable: false | true,
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default InputField;