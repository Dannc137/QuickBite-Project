import { useState } from 'react';
import { useCart } from '../Context/CartContext.jsx';
import { useOrders } from '../Context/OrderContext';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { IoClose } from "react-icons/io5";
import { IoCartOutline } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaCreditCard } from "react-icons/fa";
import { CiBank } from "react-icons/ci";
import { FaMoneyBill } from "react-icons/fa";
import styles from './Checkoutpage.module.css';
import toast from 'react-hot-toast';
import { FaCopy } from "react-icons/fa";
import { sendOrderConfirmationEmail  } from '../Utils/email.js';



export default function Checkoutpage() {
  const { cartItems, itemCount, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addOrder } = useOrders();

  if (!user) {
  navigate('/login');
  return null;
  }

  const shippingCost = 10;
  const finalTotal = totalPrice + shippingCost;
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'card', 
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    transferReference: ''
  });

  const clearFormData = () => setFormData({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'card', 
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    transferReference: ''
  });
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Formated card number     
    if (name === 'cardNumber') {
    const cleaned = value.replace(/\D/g, ''); // Remove non-digits
    const formatted = cleaned.replace(/(\d{4})/g, '$1 ').trim();
    setFormData(prev => ({ ...prev, [name]: formatted.slice(0, 19) }));
    return;
    }

    // Format expiry date (MM/YY)
    if (name === 'expiryDate') {
    const cleaned = value.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 2) {
        formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    setFormData(prev => ({ ...prev, [name]: formatted.slice(0, 5) }));
    return;
    }

    // Format CVV
    if (name === 'cvv') {
    const cleaned = value.replace(/\D/g, '');
    setFormData(prev => ({ ...prev, [name]: cleaned.slice(0, 3) }));
    return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
   // Generate ID
  const generateOrderId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `QUICKBITE-${timestamp}-${random}`;
  };
  
  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!',
        { 
              duration: 1000,
        }
    );
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const orderId = generateOrderId();
  
  // Prepare order data
    const orderData = {
      orderId,
      customer: {
        ...formData,
        email: user.email,
        name: user.name
      },
      userId: user.id, 
      items: cartItems,
      total: finalTotal,
      shipping: shippingCost,        
      subtotal: totalPrice,          
      paymentMethod: formData.paymentMethod,
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString()
    };

    const loadingToast = toast.loading('Placing your order...');
  
    let emailSuccess = false
  
  // Send email
    try {
      loadingToast;

      clearFormData();
      await sendOrderConfirmationEmail(orderData);
      
      emailSuccess = true
      addOrder(orderData);

      switch(formData.paymentMethod) {
        case 'card':
          
          setTimeout(() => {
            toast.dismiss();
            toast.success(
              <div className={styles.toastContent}>
                <h4>Payment Successful!</h4>
                <p>Order #{orderId} confirmed</p>
                <div className={styles.orderIdRow}>
                  <code>{orderId}</code>
                  <button 
                    onClick={() => copyToClipboard(orderId)}
                    className={styles.copyBtn}
                  >
                    <FaCopy />
                  </button>
                </div>
                <p className={styles.toastNote}>Check your email for details.</p>
              </div>,
              { 
                duration: 8000,
              }
            );
          }, 2000);
          break;
          
        case 'transfer':
          toast(
            <div className={styles.toastContent}>
              <h4>📤 Order Received!</h4>
              <p>Your order #{orderId} is pending payment.</p>
              <div className={styles.orderIdRow}>
                <code>{orderId}</code>
                <button 
                  onClick={() => copyToClipboard(orderId)}
                  className={styles.copyBtn}
                >
                  <FaCopy />
                </button>
              </div>
              <p className={styles.toastNote}>
                <strong>Next steps:</strong><br/>
                1. Transfer <strong>₦{finalTotal.toLocaleString()}</strong> to our bank account<br/>
                2. We'll email you when payment is confirmed
              </p>
            </div>,
            { 
              duration: 5000,
              icon: '📤'
            }
          );
          break;
          
        case 'cash':
          toast.success(
            <div className={styles.toastContent}>
              <h4>✅ Order Confirmed!</h4>
              <p>Order #{orderId} is being prepared.</p>
              <div className={styles.orderIdRow}>
                <code>{orderId}</code>
                <button 
                  onClick={() => copyToClipboard(orderId)}
                  className={styles.copyBtn}
                >
                  <FaCopy />
                </button>
              </div>
              <p className={styles.toastNote}>
                Pay <strong>₦{finalTotal.toLocaleString()}</strong> in cash on delivery.
              </p>
            </div>,
            { 
              duration: 8000,
            }
          );
          break;
      }

      navigate('/orders');
      toast.dismiss(loadingToast);
      console.log('Order saved:', orderData);   

    } catch (error) {
      toast.dismiss(loadingToast);
      
      if (error.message.includes('EMAIL_TIMEOUT') || 
          error.message.includes('timeout') ||
          error.message.includes('taking too long')) {
        
        toast.error(
          <div className={styles.toastContent}>
            <h4>⏳ Email Timeout</h4>
            <p>Email service is taking longer than expected.</p>
            <div className={styles.orderIdRow}>
              <code>{orderId}</code>
              <button 
                onClick={() => copyToClipboard(orderId)}
                className={styles.copyBtn}
              >
                <FaCopy />
              </button>
            </div>
            <p className={styles.toastNote}>
              <strong>Your order #{orderId} has been received!</strong><br/>
              Confirmation email may be delayed.
            </p>
          </div>,
          { 
            duration: 5000,
          }
        );
        
      } else if (error.message.includes('network') || 
                error.message.includes('Network Error')) {
        
        toast.error(
          <div className={styles.toastContent}>
            <h4>🌐 Network Issue</h4>
            <p>Please check your internet connection.</p>
            <div className={styles.orderIdRow}>
              <code>{orderId}</code>
              <button 
                onClick={() => copyToClipboard(orderId)}
                className={styles.copyBtn}
              >
                <FaCopy />
              </button>
            </div>
            <p className={styles.toastNote}>
              Your order #{orderId} has been saved locally.<br/>
              Try again when connection is stable.
            </p>
          </div>,
          { 
            duration: 5000,
          }
        );
  
      } else {
        
        toast.error(
          <div className={styles.toastContent}>
            <h4>⚠️ Order Issue</h4>
            <p>We couldn't send confirmation email.</p>
            <div className={styles.orderIdRow}>
              <code>{orderId}</code>
              <button 
                onClick={() => copyToClipboard(orderId)}
                className={styles.copyBtn}
              >
                <FaCopy />
              </button>
            </div>
            <p className={styles.toastNote}>
              Your order #{orderId} has been received!<br/>
              Please save your order number.
            </p>
          </div>,
          { 
            duration: 5000,
          }
        );
      }

      addOrder(orderData);
      navigate('/orders');   
      console.error('Order error:', error);
    }

      setTimeout(() => {
        clearCart();
        // console.log('Order completed, form and cart cleared');
    }, 8000);
  

  };
  
  const handleContinueShopping = () => {
    navigate('/menu');
  };
  
    return (
        <div className={styles.checkoutPage}>
                
            <div className={styles.checkoutContent}>
                {cartItems.length === 0 ? (
                    <div className={styles.empty}>
                        <div className={styles.emptyCart}>
                            <IoCartOutline className={styles.cartIcon}/>
                            <h2>Your Cart is Empty</h2>
                            <p>Add some delicious items to your cart to get started!</p>
                            <button 
                            className={styles.browseBtn}
                            onClick={handleContinueShopping}
                            >
                            Browse Menu
                            </button>
                        </div>
                    </div>
            ) : (
            <div className={styles.bothSides}>
                <div className={styles.sideCon}>
                    <div className={styles.leftSide}>
                          
                        <form onSubmit={handleSubmit} className={styles.orderForm}>
                            
                            <h2 className={styles.formTitle}>Delivery Details</h2>
                        
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="John Doe"
                                />
                                </div>
                                
                                <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="you@example.com"
                                />
                                </div>
                            </div>
                        
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="07061777823"
                                />
                                </div>
                                
                                <div className={styles.formGroup}>
                                <label htmlFor="city">City</label>
                                <input
                                    type="text"
                                    id="city"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="FCT"
                                />
                                </div>
                            </div>
                        
                            <div className={styles.formGroup}>
                                <label htmlFor="address">Delivery Address</label>
                                <textarea
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                required
                                rows="3"
                                placeholder="Street address, apartment, floor, etc."
                                />
                            </div>
                        
                            <div className={styles.formGroup}>
                                <h3 className={styles.paymentTitle}>Payment Method</h3>
                                <div className={styles.paymentOptions}>
                                <label className={styles.paymentOption}>
                                    <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    checked={formData.paymentMethod === 'card'}
                                    onChange={handleInputChange}
                                    />
                                    <span> <FaCreditCard className={styles.radioIcon}/> Card</span>
                                </label>
                                
                                <label className={styles.paymentOption}>
                                    <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="transfer"
                                    checked={formData.paymentMethod === 'transfer'}
                                    onChange={handleInputChange}
                                    />
                                    <span> <CiBank className={styles.radioIcon}/> Bank Transfer</span>
                                </label>
                                
                                <label className={styles.paymentOption}>
                                    <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cash"
                                    checked={formData.paymentMethod === 'cash'}
                                    onChange={handleInputChange}
                                    />
                                    <span> <FaMoneyBill className={styles.radioIcon}/> Cash on Delivery</span>
                                </label>
                                </div>
                            </div>

                            {/* Card Msg */}
                            {formData.paymentMethod === 'card' && (
                            <div className={styles.cardDetails}>
                                <h4 className={styles.cardTitle}>Card Information</h4>
                                
                                <div className={styles.formGroup}>
                                <label htmlFor="cardName">Name on Card</label>
                                <input
                                    type="text"
                                    id="cardName"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleInputChange}
                                    required={formData.paymentMethod === 'card'}
                                    placeholder="John Doe"
                                />
                                </div>
                                
                                <div className={styles.formGroup}>
                                <label htmlFor="cardNumber">Card Number</label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    required={formData.paymentMethod === 'card'}
                                    placeholder="1234 5678 9012 3456"
                                    maxLength="19"
                                />
                                </div>
                                
                                <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="expiryDate">Expiry Date</label>
                                    <input
                                    type="text"
                                    id="expiryDate"
                                    name="expiryDate"
                                    value={formData.expiryDate}
                                    onChange={handleInputChange}
                                    required={formData.paymentMethod === 'card'}
                                    placeholder="MM/YY"
                                    maxLength="5"
                                    />
                                </div>
                                
                                <div className={styles.formGroup}>
                                    <label htmlFor="cvv">CVV</label>
                                    <input
                                    type="text"
                                    id="cvv"
                                    name="cvv"
                                    value={formData.cvv}
                                    onChange={handleInputChange}
                                    required={formData.paymentMethod === 'card'}
                                    placeholder="123"
                                    maxLength="4"
                                    />
                                </div>
                                </div>
                            </div>
                            )}

                            {/* Transfer Msg */}
                            {formData.paymentMethod === 'transfer' && (
                              <div className={styles.transferDetails}>
                                <h4 className={styles.transferTitle}>Bank Transfer Instructions</h4>
                                
                                <div className={styles.bankInfo}>
                                  <div className={styles.bankInfoItem}>
                                    <span className={styles.bankLabel}>Bank Name:</span>
                                    <span className={styles.bankValue}>First Bank Nigeria</span>
                                  </div>
                                  <div className={styles.bankInfoItem}>
                                    <span className={styles.bankLabel}>Account Name:</span>
                                    <span className={styles.bankValue}>QuickBite Restaurant</span>
                                  </div>
                                  <div className={styles.bankInfoItem}>
                                    <span className={styles.bankLabel}>Account Number:</span>
                                    <span className={styles.bankValue}>1234567890</span>
                                  </div>
                                  <div className={styles.bankInfoItem}>
                                    <span className={styles.bankLabel}>Amount to Pay:</span>
                                    <span className={styles.bankValue}>₦{finalTotal.toLocaleString()}</span>
                                  </div>
                                </div>
                                
                                <div className={styles.transferNote}>
                                  <p><strong>Important:</strong> After making the transfer, please:</p>
                                  <ol className={styles.instructionsList}>
                                    <li>Take a screenshot of your transfer receipt</li>
                                    <li>Save your transaction reference number</li>
                                    <li>We'll verify your payment within 10-20 minutes</li>
                                    <li>Your order will be processed once payment is confirmed</li>
                                  </ol>
                                </div>
                                
                                <div className={styles.formGroup}>
                                  <label htmlFor="transferReference">
                                    Transaction Reference (Optional)
                                    <span className={styles.optionalText}> - For faster verification</span>
                                  </label>
                                  <input
                                    type="text"
                                    id="transferReference"
                                    name="transferReference"
                                    value={formData.transferReference}
                                    onChange={handleInputChange}
                                    placeholder="e.g., NIP123456789"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Cash on Delivery Msg */}
                            {formData.paymentMethod === 'cash' && (
                              <div className={styles.cashMessage}>
                                <p><strong>Pay when your order arrives!</strong></p>
                                <p>Our delivery agent will collect ₦{finalTotal.toLocaleString()} in cash when they deliver your food.</p>
                                <p className={styles.cashNote}>Please have exact change ready if possible.</p>
                              </div>
                            )}

                            <div className={styles.formBtns}>
                                <button
                                onClick={handleContinueShopping}
                                className={styles.backMenu}
                                >
                                    <FaArrowLeftLong className={styles.arrowBtn}/>
                                    Back to Menu
                                </button>

                                <button 
                                    type="submit" 
                                    className={styles.submitOrderBtn}
                                    disabled={cartItems.length === 0}
                                >
                                    <FaCartShopping />
                                    Place Order 
                                </button>
                            </div>                       
                        
                        </form>
  
                    </div>

                    <div className={styles.rightSide}>
                        <div className={styles.rightCon}>                         
                            <div className={styles.title}>
                                <h2>Order Summary</h2>
                            </div>

                            <div className={styles.itemsList}>
                                {
                                cartItems.map(item => (
                                <div key={item.id} className={styles.checkoutItem}>
                                    <img 
                                    src={item.image} 
                                    alt={item.name}
                                    className={styles.itemImage}
                                    />
                                    
                                    <div className={styles.itemDetails}>
                                    <div className={styles.itemHeader}>
                                        <h4 className={styles.itemName}>{item.name}</h4>
                                        <button 
                                        className={styles.deleteBtn}
                                        onClick={() => removeFromCart(item.id)}
                                        >
                                        <FaRegTrashAlt />
                                        </button>
                                    </div>
                                    
                                    <div className={styles.quantityControls}>
                                        <div className={styles.qtyStuff}>
                                            <button 
                                            className={styles.qtyBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                            >
                                            −
                                            </button>
                                            <span className={styles.quantity}>{item.quantity}</span>
                                            <button 
                                            className={styles.qtyBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                            +
                                            </button>
                                        </div>

                                        <div className={styles.priceInfo}>
                                            <span className={styles.itemTotal}>
                                            ₦{(item.price * item.quantity).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    </div>
                                </div>
                                ))}                     
                            </div>

                            <div className={styles.orderTotals}>
                                <div className={`${styles.totalLine} ${styles.subtotal}`}>
                                    <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                                    <span>₦{totalPrice.toLocaleString()}</span>
                                </div>
                                
                                <div className={`${styles.totalLine} ${styles.delivery}`}>
                                    <span>Delivery Fee</span>
                                    <span>₦{shippingCost.toLocaleString()}</span>
                                </div>   
                                <div className={`${styles.totalLine} ${styles.grandTotal}`}>
                                    <span>Total</span>
                                    <span>₦{finalTotal.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            )}
            </div>
        </div>
    )
}