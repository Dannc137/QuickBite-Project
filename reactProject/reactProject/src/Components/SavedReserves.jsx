// Pages/Reserves.jsx
import { useState } from 'react';
import { useReservations } from '../Context/ReservationContext';
import { FaCalendar, FaClock, FaUsers, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import styles from './reserves.module.css';
import toast from 'react-hot-toast';
import { useAuth } from '../Context/AuthContext';
import { MdOutlineRestaurantMenu } from "react-icons/md";


export default function SavedReserves() {
  const { reservations, cancelReservation } = useReservations();
  const [activeFilter, setActiveFilter] = useState('all');

  const { user } = useAuth();

  const userReservations = reservations.filter(res => {
    if (user) return res.userId === user.id;
    return res.userId === null; // guest reservations
  });

  const filteredReservations = userReservations.filter(res => {
    if (activeFilter === 'all') return true;
    return res.status === activeFilter;
  });


  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format time
  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Handle cancel
  const handleCancel = (reservationId, name) => {
    if (window.confirm(`Cancel ${name}'s reservation?`)) {
      cancelReservation(reservationId);
      toast.success('Reservation cancelled!');
    }
  };

  return (
    <div className={styles.reservesPage}>
      <div className={styles.container}>
        

        {userReservations.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyCon}>
              <FaCalendar className={styles.calIcon} />
              <h2>No Reservations Yet</h2>
              <p>You haven't made any reservations.</p>
              <a href="/reservations" className={styles.bookBtn}>
                Book a Table
              </a>
            </div>
          </div>
        ) : (
          <>
          <div className={styles.contentCon}>
            <div className={styles.header}>
              <h1>My Reservations</h1>
              <p>View and manage your table bookings</p>
            </div>
              {/* Filter Buttons */}
              <div className={styles.filters}>
                <button
                  className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All ({userReservations.length})
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === 'confirmed' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('confirmed')}
                >
                  Confirmed
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === 'cancelled' ? styles.active : ''}`}
                  onClick={() => setActiveFilter('cancelled')}
                >
                  Cancelled
                </button>
              </div>

              {filteredReservations.length === 0 ? (
              <div className={styles.filterEmpty}>
                <MdOutlineRestaurantMenu className={styles.emptyIcon} />
                <p>
                  No {activeFilter === 'all' ? '' : activeFilter} reservations found.
                </p>
              </div>
              ) : (
              <>

              {/* Reservation Cards */}

              <div className={styles.reservationsGrid}>               
                {filteredReservations.map((res) => (
                  <div key={res.reservationId} className={styles.reservationCard}>
                    <div className={styles.cardContent}>
                      <div className={styles.cardHeader}>
                        <div>
                          <h3>Reservation #{res.reservationId}</h3>
                          <p className={styles.bookedDate}>
                            Booked on {formatDate(res.createdAt)}
                          </p>
                        </div>
                        <div className={`${styles.status} ${res.status === 'confirmed' ? styles.confirmed : styles.cancelled}`}>
                          {res.status === 'confirmed' ? <FaCheckCircle /> : <FaTimesCircle />}
                          <span>{res.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}</span>
                        </div>
                      </div>

                      {/* Customer Info */}
                      <div className={styles.customerInfo}>
                        <h4>{res.name}</h4>
                        <p>{res.email}</p>
                        <p>{res.phone}</p>
                      </div>

                      {/* Booking Details */}
                      <div className={styles.bookingDetails}>
                        <div className={styles.detailItem}>
                          <FaCalendar />
                          <span>{formatDate(res.date)}</span>
                        </div>
                        <div className={styles.detailItem}>
                          <FaClock />
                          <span>{formatTime(res.time)}</span>
                        </div>
                        <div className={styles.detailItem}>
                          <FaUsers />
                          <span>{res.guests} {res.guests === '1' ? 'person' : 'people'}</span>
                        </div>
                      </div>

                      {/* Special Requests */}
                      {res.requests && (
                        <div className={styles.requests}>
                          <p><strong>Special Requests:</strong></p>
                          <p>{res.requests}</p>
                        </div>
                      )}

                      {/* Actions */}
                      {res.status === 'confirmed' && (
                        <div className={styles.actions}>
                          <button
                            onClick={() => handleCancel(res.reservationId, res.name)}
                            className={styles.cancelBtn}
                          >
                            Cancel Reservation
                          </button>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(res.reservationId);
                              toast.success('Reservation ID copied!');
                            }}
                            className={styles.copyBtn}
                          >
                            Copy ID
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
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