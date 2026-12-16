import React from 'react';
import { useCart } from '../../context/CartContext';
import { CheckIcon, CloseIcon } from '../ui/Icons';
import './CartToast.css';

const formatCurrency = (amount: number): string =>
  `₺${amount.toLocaleString('tr-TR')}`;

export const CartToast: React.FC = () => {
  const { lastAdded, totalItems, subtotal, dismissNotification } = useCart();

  if (!lastAdded) return null;

  return (
    <div className="cart-toast" role="status" aria-live="polite">
      <div className="cart-toast__icon">
        <CheckIcon size={16} />
      </div>
      <div className="cart-toast__body">
        <span className="cart-toast__kicker">SEPETE EKLENDİ · {lastAdded.quantity} ADET</span>
        <strong className="cart-toast__title">{lastAdded.productName}</strong>
        <span className="cart-toast__summary">
          Sepette toplam {totalItems} ürün · Ara toplam: {formatCurrency(subtotal)}
        </span>
      </div>
      <button
        type="button"
        className="cart-toast__close"
        onClick={dismissNotification}
        aria-label="Bildirimi kapat"
      >
        <CloseIcon size={15} />
      </button>
    </div>
  );
};
