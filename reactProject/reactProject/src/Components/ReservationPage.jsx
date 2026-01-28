import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './reservation.module.css'
import { useReservations } from '../Context/ReservationContext';
import { sendReservationEmail } from '../Utils/email.js';
import { MdOutlineDateRange } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import toast from 'react-hot-toast';

export default function ReservationPage() {
  const { addReservation } = useReservations();
  const navigate = useNavigate();

 const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
  requests: ''
});

const [loading, setLoading] = useState(false);
const [submitError, setSubmitError] = useState('');

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitError('');
  setLoading(true);
  toast.loading('Processing your reservation...');

  try {
    const savedReservation = addReservation(formData);
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '',
      requests: ''
    });
    
    await sendReservationEmail(formData);
    

    toast.dismiss();
    toast.success('Reservation confirmed! Check your email for confirmation.')

    navigate('/reserves');
    
  } catch (error) {
    toast.error('Failed to make reservation. Please try again.');
    setSubmitError(error.message || 'Failed to send email');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className={styles.reservation}>
      <div className={styles.reservationContent}>
        <div className={styles.header}>
          <h1>Make a Reservation</h1>
          <p>Book your table online quickly and easily. We look forward to serving you!</p>
        </div>
        
        <div className={styles.bothSides}>
          <form onSubmit={handleSubmit}>
            <div className={styles.parts}>
              <label htmlFor="name">Full Name *</label>
              <input 
                type="text" 
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.parts}>
              <label htmlFor="email">Email Address *</label>
              <input 
                type="email" 
                id="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.parts}>
              <label htmlFor="phone">Phone Number *</label>
              <input 
                type="tel" 
                id="phone"
                name="phone"
                placeholder="07061777823"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.dtContainer}>
              <div className={styles.date}>
                <label htmlFor="date">Date *</label>
                <input 
                  type="date" 
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className={styles.time}>
                <label htmlFor="time">Time *</label>
                <select 
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled hidden>Select time</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                </select>
              </div>
            </div>
            
            <div className={styles.parts}>
              <label htmlFor="guests">Number of Guests *</label>
              <select 
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                required
              >
                <option value="" disabled hidden>Select number of guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
                <option value="8">8+ Guests</option>
              </select>
            </div>
            
            <div className={styles.parts}>
              <label htmlFor="requests">Special Requests</label>
              <textarea 
                id="requests"
                name="requests"
                placeholder="Allergies, dietary restrictions, or special occasions..."
                value={formData.requests}
                onChange={handleChange}
                rows="4"
              />
            </div>
            
            <button type="submit" className={styles.submitBtn}>
              Confirm Reservation
            </button>
          </form>
          
          <div className={styles.rightSide}>
            <div className={styles.rightContainer}>
              <div className={styles.con}>
                <div className={styles.iconSide}><MdOutlineDateRange /></div>
                <div className={styles.conDeets}>               
                  <h3>Reservation Details</h3>
                  <p>We'll send a confirmation email to the address you provide.</p>
                  <p>For same-day reservations, please call: <strong>07061777823</strong></p>
                  <p>For groups larger than 8, contact us directly.</p>
                </div>
              </div>
              <div className={styles.con}>
                <div className={styles.iconSide}><MdOutlineDateRange /></div>
                <div className={styles.conDeets}>               
                  <h3>Reservation Policy</h3>
                  <p>We hold reservations for 15 minutes past the booking time. Please call us if you're running late.</p>
                </div>
              </div>
              <div className={styles.con}>
                <div className={styles.iconSide}><FaRegClock /></div>
                <div className={styles.conDeets}>               
                  <h3>Opening Hours</h3>
                  <p>Monday - Thursday: 10am - 11pm</p>
                  <p>Friday - Saturday: 10am - 12am</p>
                  <p>Sunday: 10am - 10pm</p>
                </div>
              </div>
              <div className={styles.con}>
                <div className={styles.iconSide}><GoPeople /></div>
                <div className={styles.conDeets}>               
                  <h3>Large Parties</h3>
                  <p>For parties of 10 or more guests, please call us directly at (+234) 8126835475 to make arrangements.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}