import React from 'react';
import { useCart } from '../../context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import styles from './CartDrawer.module.css';

const CartDrawer = ({ onCheckout }) => {
  const { isCartOpen, setCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => setCartOpen(false)}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <ShoppingBag size={20} className={styles.headerIcon} />
            <h2 className={styles.title}>Your Cart</h2>
          </div>
          <button className={styles.closeBtn} onClick={() => setCartOpen(false)} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.body}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIconContainer}>
                <ShoppingBag size={48} className={styles.emptyIcon} />
              </div>
              <h3>Your cart is empty</h3>
              <p>Add some freshly baked 100% eggless delights to get started!</p>
              <button 
                className={styles.shopBtn} 
                onClick={() => setCartOpen(false)}
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className={styles.itemList}>
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className={styles.item}>
                  <img src={item.image} alt={item.name} className={styles.itemImg} />
                  <div className={styles.itemDetails}>
                    <h4 className={styles.itemName}>{item.name}</h4>
                    <span className={styles.itemSize}>{item.size}</span>
                    <div className={styles.itemControls}>
                      <div className={styles.qtyContainer}>
                        <button 
                          className={styles.qtyBtn}
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className={styles.qtyValue}>{item.quantity}</span>
                        <button 
                          className={styles.qtyBtn}
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button 
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className={styles.itemPrice}>
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Subtotal</span>
              <span className={styles.subtotalAmt}>₹{cartTotal}</span>
            </div>
            <p className={styles.footerNotice}>Taxes and delivery charges calculated at checkout.</p>
            <button 
              className={styles.checkoutBtn}
              onClick={() => {
                setCartOpen(false);
                onCheckout();
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
