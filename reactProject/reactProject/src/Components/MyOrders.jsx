import React, { useState, useEffect, useRef } from 'react';
import { useOrders } from '../Context/OrderContext';
import { useCart } from '../Context/CartContext';
import { FaClock, FaCheckCircle, FaTruck, FaTimesCircle, FaReceipt, FaUser, FaMapMarkerAlt, FaPhone, FaEnvelope, FaMoneyBill, FaCreditCard } from 'react-icons/fa';
import { CiBank } from "react-icons/ci";
import styles from './myorders.module.css';
import toast from 'react-hot-toast';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MdOutlineRestaurantMenu } from "react-icons/md";



export default function MyOrders() {

  const { user } = useAuth();

  const { orders, cancelOrder, updateOrderStatus } = useOrders();
  const {addToCart} = useCart();
  const [activeFilter, setActiveFilter] = useState('all');
  const [trackingOrders, setTrackingOrders] = useState([]); 
  const timeoutsRef = useRef({});
  const navigate = useNavigate();

     
   useEffect(() => {
  if (!user) {
    navigate('/login');
  }
  }, [user, navigate]); 

  if (!user) return null;

  const filteredOrders = orders.filter(order => {
    // Show only orders for the logged-in user
    if (order.userId !== user?.id) return false;

    if (activeFilter === 'all') return true;
    return order.status === activeFilter;
  });

  const userOrders = orders.filter(order => order.userId === user?.id);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format time remaining
  const getTimeRemaining = (deliveryTime, orderStatus) => {

    if (orderStatus === 'delivered') {
    return 'Delivered';
  }

  if (orderStatus === 'cancelled') {
    return 'Cancelled';
  }

    const now = new Date();
    const delivery = new Date(deliveryTime);
    const diffMs = delivery - now;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins <= 0) return 'Delayed';
    if (diffMins < 60) return `${diffMins} min`;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}h ${mins}m`;
  };

  // Get payment status text and class
const getPaymentStatus = (order) => {

  if (order.status === 'cancelled'){
    return { text: 'Cancelled', className: styles.cancelled };
  }
  
  if (order.paymentMethod === 'cash') {
    
    if (order.status === 'delivered' || order.paymentStatus === 'paid') {
      return { text: 'Paid', className: styles.paid };
    }
    return { text: 'To be paid', className: styles.cashPending };
  }
  
  // Card and transfer are always paid immediately
  return { text: 'Paid', className: styles.paid };
};

  // Get status icon and color
  const getStatusInfo = (status) => {
    switch (status) {
      case 'confirmed':
        return { icon: <FaCheckCircle />, color: '#10b981', label: 'Confirmed' };
      case 'preparing':
        return { icon: <FaClock />, color: '#f59e0b', label: 'Preparing' };
      case 'on-the-way':
        return { icon: <FaTruck />, color: '#3b82f6', label: 'On the way' };
      case 'delivered':
        return { icon: <FaCheckCircle />, color: '#10b981', label: 'Delivered' };
      case 'cancelled':
        return { icon: <FaTimesCircle />, color: '#ef4444', label: 'Cancelled' };
      default:
        return { icon: <FaClock />, color: '#6b7280', label: 'Pending' };
    }
  };

  // Get payment method icon
  const getPaymentIcon = (method) => {
    switch (method) {
      case 'card': return <FaCreditCard />;
      case 'transfer': return <CiBank />;
      case 'cash': return <FaMoneyBill />;
      default: return <FaMoneyBill />;
    }
  };

    // Handle Cancel Order
  const handleCancelOrder = (orderId) => {
      if(window.confirm('Are you sure you want to cancel this order?')){ 
        cancelOrder(orderId);

        // Stop any tracking timers if order is being tracked
        if (timeoutsRef.current[orderId]) {
          timeoutsRef.current[orderId].forEach(t => clearTimeout(t));
          delete timeoutsRef.current[orderId];
      }

      setTrackingOrders(prev => prev.filter(id => id !== orderId));
      toast.success('Order cancelled successfully!');
  };
};


  // Handle Track Order
 const handleTrackOrder = (orderId) => {
    const order = orders.find(o => o.orderId === orderId);
    if (!order || order.status !== 'pending') return;

    setTrackingOrders(prev => [...prev, orderId]);
    toast.dismiss();
    toast.success(`Tracking order #${orderId}...`);

    const timers = [];

    const statuses = ['preparing', 'on-the-way', 'delivered'];
    const delays = [5000, 10000, 15000]; // 5s, 10s, 15s

    statuses.forEach((status, index) => {
      const timer = setTimeout(() => {
        const currentOrder = orders.find(o => o.orderId === orderId);
        if (!currentOrder || currentOrder.status === 'cancelled') return;

        updateOrderStatus(orderId, status);
        toast.dismiss();

        if (status === 'preparing') toast.success(`Order #${orderId} is now being prepared!`);
        if (status === 'on-the-way') toast.success(`Order #${orderId} is on the way!`);
        if (status === 'delivered') {
          toast.success(`Order #${orderId} has been delivered!`);
          setTrackingOrders(prev => prev.filter(id => id !== orderId));
          delete timeoutsRef.current[orderId]; // cleanup
        }
      }, delays[index]);

      timers.push(timer);
    });

    // Save timers so they can be cleared if order is cancelled
    timeoutsRef.current[orderId] = timers;
  };



  // Handle Reorder
  const handleReorder = (order) => {
    // Add all items from the order to cart
    order.items.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        addToCart(item);
      }
    });
    
    navigate('/checkout')
  };

  return (
    <div className={styles.myOrdersPage}>
      <div className={styles.container}>

        {userOrders.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyCon}>
              <div className={styles.emptyIcon}>
                <FaReceipt />
              </div>
              <h2>No Orders Yet</h2>
              <p>You haven't placed any orders. Start by exploring our menu!</p>
              <a href="/menu" className={styles.browseButton}>
                Browse Menu
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.contentCon}>
              <div className={styles.header}>
                <h1>My Orders</h1>
                <p className={styles.subtitle}>
                  Track and manage your food orders
                </p>
              </div>
              {/* Filter Tabs */}
              <div className={styles.filterTabs}>
                <button
                  className={`${styles.filterTab} ${activeFilter === 'all' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All Orders
                </button>
                <button
                  className={`${styles.filterTab} ${activeFilter === 'pending' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('pending')}
                >
                  Pending
                </button>
                <button
                  className={`${styles.filterTab} ${activeFilter === 'delivered' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('delivered')}
                >
                  Delivered
                </button>
                <button
                  className={`${styles.filterTab} ${activeFilter === 'cancelled' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('cancelled')}
                >
                  Cancelled
                </button>
              </div>

              {filteredOrders.length === 0 ? (
                            <div className={styles.filterEmpty}>
                              <MdOutlineRestaurantMenu className={styles.emptyIcon} />
                              <p>
                                No {activeFilter === 'all' ? '' : activeFilter} orders found.
                              </p>
                            </div>
                            ) : (
                            <>

              {/* Orders List */}
              <div className={styles.ordersList}>
                {filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  
                  return (
                    <div key={order.orderId} className={styles.orderCard}>

                      <div className={styles.orderDeets}>

                        {/* Order Header */}
                        <div className={styles.orderHeader}>
                          <div className={styles.orderInfo}>
                            <h3 className={styles.orderId}>
                              <FaReceipt className={styles.orderIcon} />
                              Order #{order.orderId}
                            </h3>
                            <span className={styles.orderDate}>
                              {formatDate(order.createdAt)}
                            </span>
                          </div>
                          <div className={styles.orderStatus} style={{ color: statusInfo.color }}>
                            {statusInfo.icon}
                            <span>{statusInfo.label}</span>
                          </div>
                        </div>

                        {/* Order Details */}
                        <div className={styles.orderDetails}>
                          <div className={styles.details}>

                            <div className={styles.detailSection}>
                              <h4 className={styles.sectionTitle}>
                                <FaUser className={styles.sectionIcon} />
                                Customer Details
                              </h4>
                              <div className={styles.detailGrid}>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Name:</span>
                                  <span className={styles.detailValue}>{order.customer.name}</span>
                                </div>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Phone:</span>
                                  <span className={styles.detailValue}>{order.customer.phone}</span>
                                </div>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Email:</span>
                                  <span className={styles.detailValue}>{order.customer.email}</span>
                                </div>
                              </div>
                            </div>

                            <div className={styles.detailSection}>
                              <h4 className={styles.sectionTitle}>
                                <FaMapMarkerAlt className={styles.sectionIcon} />
                                Delivery Address
                              </h4>
                              <p className={styles.address}>{order.customer.address}, {order.customer.city}</p>
                            </div>

                            <div className={styles.detailSection}>
                              <h4 className={styles.sectionTitle}>
                                {getPaymentIcon(order.paymentMethod)}
                                Payment Information
                              </h4>
                              <div className={styles.detailGrid}>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Method:</span>
                                  <span className={styles.detailValue}>
                                    {order.paymentMethod === 'card' && 'Credit Card'}
                                    {order.paymentMethod === 'transfer' && 'Bank Transfer'}
                                    {order.paymentMethod === 'cash' && 'Cash on Delivery'}
                                  </span>
                                </div>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Amount:</span>
                                  <span className={styles.detailValue}>₦{order.total.toLocaleString()}</span>
                                </div>
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>Status:</span>
                                  <span className={getPaymentStatus(order).className}>
                                    {getPaymentStatus(order).text}
                                  </span>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>

                        {/* Order Items */}
                        <div className={styles.orderItems}>
                          <h4 className={styles.itemsTitle}>Order Items ({order.items.length})</h4>
                          <div className={styles.itemsList}>
                            {order.items.map((item, index) => (
                              <div key={index} className={styles.orderItem}>
                                <img 
                                  src={item.image} 
                                  alt={item.name}
                                  className={styles.itemImage}
                                />
                                <div className={styles.itemInfo}>
                                  <h5 className={styles.itemName}>{item.name}</h5>
                                  <div className={styles.itemDetails}>
                                    <span className={styles.itemQuantity}>Qty: {item.quantity}</span>
                                    <span className={styles.itemPrice}>₦{(item.price * item.quantity).toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Order Summary */}
                        <div className={styles.orderSummary}>
                          <div className={styles.summaryRow}>
                            <span>Subtotal:</span>
                            <span>₦{(order.subtotal || 0).toLocaleString()}</span>  
                          </div>
                          <div className={styles.summaryRow}>
                            <span>Delivery Fee:</span>
                            <span>₦{(order.shipping || 0).toLocaleString()}</span>  
                          </div>
                          <div className={styles.summaryRow}>
                            <span>Estimated Delivery:</span>
                            <span className={styles.deliveryTime}>
                              {getTimeRemaining(order.estimatedDelivery, order.status)}
                            </span>
                          </div>
                          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                            <span>Total:</span>
                            <span>₦{order.total.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Order Actions */}
                        {order.status !== 'cancelled'  && (
                        <div className={styles.orderActions}>
                          {order.status === 'pending' && !trackingOrders.includes(order.orderId) &&
                            (<button className={styles.actionButton}
                          onClick={() => handleTrackOrder(order.orderId)}>
                            Track Order
                          </button>
                        )}
                          {(order.status === 'pending' || order.status === 'on-the-way' || order.status === 'preparing') && (
                            <button 
                            onClick={() => handleCancelOrder(order.orderId)}
                            className={`${styles.actionButton} ${styles.cancel}`}>
                              Cancel Order
                            </button>
                          )}
                          {order.status === 'delivered' && (
                            <button 
                            onClick={() => handleReorder(order)}
                            className={`${styles.actionButton} ${styles.reorder}`}>
                              Reorder
                            </button>
                          )}
                        </div>
                          )}
                        
                      </div>

                    </div>
                  );
                })}
              </div>
              </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}