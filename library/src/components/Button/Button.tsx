import React from "react";
import { CheckmarkRegular, HeartRegular } from "@fluentui/react-icons";
import { useState } from "react";
import styles from "./styles/Button.module.scss";

const Button = ({ label, varient, icon, onClick } : ButtonProps) => {
  const [labelState, setLabelState] = useState(label);
  const [varientState, setVarientState] = useState(varient);

  const combinedClasses = [styles.baseButton, styles[varientState]]
    .filter(Boolean)
    .join(" ");

  const fieldIcons = {
    loading: <span className={styles.loader}></span>,
    success: <CheckmarkRegular fontSize={18} className={styles.icon} />,
    heart: <HeartRegular fontSize={16} />,
  };

  const onClickHandler = (_e: React.MouseEvent<HTMLButtonElement>) => {
    if (varientState === "loading" || varientState === "success") {
      return;
    }

    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      type="button"
      onClick={onClickHandler}
      disabled={varientState === "loading" || varientState === "success"}
      className={combinedClasses}
      aria-label={labelState}
    >
      {varientState === "loading"
  ? fieldIcons.loading
  : varientState === "success"
    ? fieldIcons.success
    : (icon && fieldIcons[icon]) || null}
      {labelState}
    </button>
  );
};

interface ButtonProps {
  label: string,
  varient: 'primary' | 'secondary' | 'success' | 'loading',
  icon?: 'heart' | 'loading' | 'success' ,
  onClick?: () => void
}

export default Button;
