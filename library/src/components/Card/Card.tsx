import React from 'react';
import styles from './styles/Card.module.scss';

interface CardProps {
  label: string;
  description? : string;
  tags?: Array<string>;
  onClick?: () => void;
}

const Card = ({ label, description, tags, onClick }: CardProps) => {
  return (
    <div 
      className={styles.cardContainer} 
      onClick={onClick}
      role={onClick ? "button" : "article"}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.content}>
        <h3 className={styles.label}>{label}</h3>
        <h5 className={styles.description}>{description}</h5>
        <div className={styles.tagWrapper}>
          {tags && tags.map((tag, index) => (
            <span key={index} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;