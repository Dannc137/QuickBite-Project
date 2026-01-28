import styles from './navbar.module.css'
import logo from '../assets/QB LOGO white.png'
import { GoPerson } from "react-icons/go";
import { FaAngleDown } from "react-icons/fa6";
import { useState, useRef, useEffect, } from 'react'
import { NavLink } from "react-router-dom";
import { useAuth } from '../Context/AuthContext';
export default function NavBar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user } = useAuth();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleDropdownItemClick = () => {
    setDropdownOpen(false);
    setMenuOpen(false); // Also close mobile menu if open
  };

  return (
    <div className={styles.nav}>
      <div className={styles.navContent}>
        <div className={styles.left}>
          <NavLink to="/" end className={styles.logo}
            onClick={() => setMenuOpen(false)}
          >
            <img className={styles.logoImg} src={logo} alt="QUICKBITE" />
          </NavLink>
        </div>


        <div className={styles.right}>
          <div className={`${styles.navElems} ${menuOpen ? styles.open : ''}`}>
            <NavLink to="/" end onClick={() => setMenuOpen(false)}  
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Home</NavLink>
            <NavLink to="/menu" end onClick={() => setMenuOpen(false)}
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Menu</NavLink>
            <NavLink to="/reservations" end onClick={() => setMenuOpen(false)}
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Reservations</NavLink>

       {/* still applies to mobile but when thhe guy isn't logged in */}
            {menuOpen && !user && (
              <>
              <div className={styles.login}>
                <NavLink 
                  to="/login" 
                  end 
                  onClick={handleDropdownItemClick}
                  className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                >
                  Login
                </NavLink>
                <NavLink 
                  to="/reserves" 
                  end 
                  onClick={handleDropdownItemClick}
                  className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                >
                  My Reservations
                </NavLink>
                
                </div>
                </>
                )}
            
            {/* Add dropdown items to mobile menu */}
            {menuOpen && user && (
              <>
              <div className={styles.Account}>
                <span>Account</span>                
                <NavLink 
                  to="/orders" 
                  end 
                  onClick={handleDropdownItemClick}
                  className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                >
                  My Orders
                </NavLink>
                <NavLink 
                  to="/reserves" 
                  end 
                  onClick={handleDropdownItemClick}
                  className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                >
                  My Reservations
                </NavLink>
                <NavLink 
                  to="/account" 
                  end 
                  onClick={handleDropdownItemClick}
                  className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                >
                  My Account
                </NavLink>
              </div>
              </>
            )}
          </div>

          {/* User Dropdown - Desktop */}

          <div className={styles.userDropdown} ref={dropdownRef}>
            <button
                className={styles.userBtn}
                onClick={toggleDropdown}
              >
              <GoPerson className={styles.userIcon} /><FaAngleDown className={styles.downArrow}/> 
            </button>

              {/* what shows when user isn't signed in */}
             {dropdownOpen && !user && (
              <div className={styles.dropdownMenu}>
                <NavLink 
                  to="/reserves" 
                  end 
                  className={styles.dropdownItem}
                  onClick={handleDropdownItemClick}
                >
                  <span className={styles.dropdownText}>My Reservations</span>
                </NavLink>
                <NavLink 
                  to="/login" 
                  end 
                  className={styles.dropdownItem}
                >
                 Login
                </NavLink>
              </div>
            )}

            {/* what shows when user is signed in */}
            {dropdownOpen && user && (
              <div className={styles.dropdownMenu}>
                <NavLink 
                  to="/orders" 
                  end 
                  className={styles.dropdownItem}
                  onClick={handleDropdownItemClick}
                >
                  <span className={styles.dropdownText}>My Orders</span>
                </NavLink>               
                <NavLink 
                  to="/reserves" 
                  end 
                  className={styles.dropdownItem}
                  onClick={handleDropdownItemClick}
                >
                  <span className={styles.dropdownText}>My Reservations</span>
                </NavLink>
                <NavLink 
                  to="/account" 
                  end 
                  className={styles.dropdownItem}
                  onClick={handleDropdownItemClick}
                >
                  <span className={styles.dropdownText}>My Account</span>
                </NavLink>
              </div>
            )}
          </div>
          

          <NavLink to="/menu" end onClick={() => setMenuOpen(false)}
          className={styles.order}>Order Now</NavLink>


          {/* HAMBURGER */}
          <div
            className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>       
      </div>
    </div>
  )
}