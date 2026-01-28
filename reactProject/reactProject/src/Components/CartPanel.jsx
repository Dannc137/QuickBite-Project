import { useEffect } from 'react';
import styles from './CartPanel.module.css';
import { useCart } from '../Context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import { IoClose } from "react-icons/io5";
import { IoCartOutline } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { useAuth } from '../Context/AuthContext';


export default function CartPanel({ isOpen, onClose }) {
    
  const { cartItems, itemCount, totalPrice, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  
  // Don't render if not open
  if (!isOpen) return null;

  const handleIncrease = (itemId, currentQuantity) => {
    updateQuantity(itemId, currentQuantity + 1);
  };

  const handleDecrease = (itemId, currentQuantity) => {
    updateQuantity(itemId, currentQuantity - 1);
  };

  const formatPrice = (price) => {
    return `₦${price.toLocaleString()}`;
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/menu');
  };

  const handleCheckout = () => {
    onClose();
    // console.log('Going to checkout page fn...');
    navigate('/checkout');
  };

  return (
    <>
      <div className={styles.panel} onClick={onClose} />
      
      <div className={styles.panelCon}>
        <div className={styles.header}>
          <p>Your Cart</p>
          <button className={styles.closeBtn} onClick={onClose}><IoClose /></button>
        </div>

        

        {/* Cart Items */}
    <div className={styles.itemsContainer}>
        {cartItems.length === 0 ? (
            <div className={styles.emptyCart}>
                <div className={styles.emptyIcon}><IoCartOutline /></div>
                <h3>Your Cart is Empty</h3>
                <p>Looks like you haven't added any items yet</p>
                <button className={styles.continueShoppingBtn} 
                        onClick={handleContinueShopping}> 
                        Browse Our Menu 
                </button>
            </div>
        ) : (
        <div className={styles.itemsList}>
            {cartItems.map(item => {
                const safePrice = typeof item.price === 'number' ? item.price : 0;
                const safeQuantity = item.quantity || 0;
                
                return (
                <div key={item.id} className={styles.cartItem}>
                    <img 
                    src={item.image} 
                    alt={item.name}
                    className={styles.itemImage}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                        e.target.onerror = null;
                    }}
                    />
                    
                    <div className={styles.itemDetails}>
                        <div className={styles.itemHeader}>
                            <h4 className={styles.itemName}>{item.name || 'Unknown Item'}</h4>
                            <button 
                            className={styles.deleteBtn}
                            onClick={() => removeFromCart(item.id)}
                            >
                            <FaRegTrashAlt />
                            </button>
                        </div>
                        
                        <div className={styles.quantityControls}>
                            <button 
                            className={styles.qtyBtn}
                            onClick={() => handleDecrease(item.id, safeQuantity)}
                            disabled={safeQuantity <= 1}
                            >
                            -
                            </button>
                            <span className={styles.quantity}>{safeQuantity}</span>
                            <button 
                            className={styles.qtyBtn}
                            onClick={() => handleIncrease(item.id, safeQuantity)}
                            >
                            +
                            </button>
                        </div>
                        
                        <div className={styles.priceInfo}>
                            <span className={styles.priceEach}>
                            {formatPrice(safePrice)} each
                            </span>
                            <span className={styles.itemTotal}>
                            {formatPrice(safePrice * safeQuantity)}
                            </span>
                        </div>
                    </div>
                </div>
                );
            })}
        </div>
    )}
    </div>

        {cartItems.length > 0 && (
        <div className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.totalRow}>
                    <div className={styles.subTotal}>
                        <p>Subtotal - {itemCount} item{itemCount !== 1 ? 's' : ''}</p>
                        <p>{formatPrice(totalPrice || 0)}</p> {/* Add safety */}
                    </div>
                    <div className={styles.taxes}>
                        <span>Delivery Fee & taxes calculated at checkout</span>
                    </div>
                </div>

                <button className={styles.checkoutBtn} onClick={handleCheckout}>Checkout Now <FaArrowRightLong className='arrowIcon'/></button>
            </div>      
        </div>
        )}
      </div>
    </>
  );
}