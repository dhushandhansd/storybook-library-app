import React from 'react';
import styles from './styles/Tag.module.scss'

export interface TagProps {
  label: string;
}

const Tag = ({ label}: TagProps) => {
  return (
    <span className={`${styles.tag}`}>
      {label}
    </span>
  );
};

export default Tag;