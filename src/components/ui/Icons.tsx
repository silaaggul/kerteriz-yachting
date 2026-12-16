import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3.5 10H16.5M16.5 10L11.25 4.75M16.5 10L11.25 15.25"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
    />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5.5 14.5L14.5 5.5M14.5 5.5H6.75M14.5 5.5V13.25"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
    />
  </svg>
);

export const CompassIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.25" />
    <path
      d="M15.8 8.2L13.5 13.5L8.2 15.8L10.5 10.5L15.8 8.2Z"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.35" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 17, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 21C16 16.4 18.5 13.1 18.5 9.5C18.5 5.91 15.59 3 12 3C8.41 3 5.5 5.91 5.5 9.5C5.5 13.1 8 16.4 12 21Z"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ size = 17, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5.5 4.5H9L10.8 9L8.5 10.7C9.7 13.1 10.9 14.3 13.3 15.5L15 13.2L19.5 15V18.5C19.5 19.6 18.6 20.5 17.5 20.5C10.3 20 4 13.7 3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
    />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({ size = 17, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect x="3.25" y="5.25" width="17.5" height="13.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M3.75 6L12 12.5L20.25 6" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 10.5L8 14.5L16 6" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.35" />
    <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" />
  </svg>
);

export const ShoppingBagIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 6.5H16L15.2 17H4.8L4 6.5Z" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M7.25 6.5V5.25C7.25 3.73 8.48 2.5 10 2.5C11.52 2.5 12.75 3.73 12.75 5.25V6.5"
      stroke="currentColor"
      strokeWidth="1.3"
    />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16.5 10H3.5M3.5 10L8.75 4.75M3.5 10L8.75 15.25"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
    />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.35" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 8H13" stroke="currentColor" strokeWidth="1.35" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M3.5 5.5H16.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M7.5 5.5V3.75H12.5V5.5" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M5.25 5.5L6 16.5H14L14.75 5.5"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path d="M8.5 8.5V13.75M11.5 8.5V13.75" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);
