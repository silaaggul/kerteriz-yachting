import React from 'react';
import './SectionHeader.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'split' | 'center';
  onDark?: boolean;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'split',
  onDark = false,
  action,
}) => {
  return (
    <header
      className={`section-header section-header--${align} ${
        onDark ? 'section-header--dark' : ''
      } reveal`}
    >
      <div className="section-header__main">
        <span className={`eyebrow ${onDark ? 'eyebrow--on-dark' : ''}`}>
          <span className="eyebrow__rule" />
          {eyebrow}
        </span>
        <h2 className="section-header__title serif-title">{title}</h2>
      </div>
      {(description || action) && (
        <div className="section-header__aside">
          {description && <p className="section-header__desc">{description}</p>}
          {action && <div className="section-header__action">{action}</div>}
        </div>
      )}
    </header>
  );
};
