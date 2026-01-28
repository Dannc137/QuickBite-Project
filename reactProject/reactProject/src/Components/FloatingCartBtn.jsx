import styles from './floatingcartbtn.module.css';
import { IoCartOutline } from "react-icons/io5";
import { useCart } from '../Context/CartContext';

export default function FloatingCartBtn({ onClick }) {
  const { itemCount } = useCart();
  
  return (
    <button 
      className={styles.floatingCartBtn}
      onClick={onClick}
      aria-label={`Shopping cart with ${itemCount} items`}
    >
      <IoCartOutline className={styles.cartIcon} />
      
      {itemCount > 0 && (
        <span className={styles.badge}>
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  );
}