import styles from './links.module.css'
import { NavLink} from 'react-router-dom'
import { MdRestaurant } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineDateRange } from "react-icons/md";
import { FiShoppingBag } from "react-icons/fi";


export default function Links(){
    return(
        <div className={styles.links}>
            <div className={styles.content}>
                <div className={styles.card}>
                    <div className={styles.iconCon}>
                        <MdRestaurant className= {styles.icon} />
                    </div>
                    <div className={styles.title}>
                        <p>View Our Menu</p>
                    </div>
                    <div className={styles.description}>
                        <p>Explore our mouthwatering selection of burgers, chicken, fries, and more</p>
                    </div>
                    <NavLink to='/menu' end className={styles.link}>See Menu <FaArrowRightLong /></NavLink>
                </div>
                <div className={styles.card}>
                    <div className={styles.iconCon}>
                        <MdOutlineDateRange className= {styles.icon} />
                    </div>
                    <div className={styles.title}>
                        <p>Reserve a Table</p>
                    </div>
                    <div className={styles.description}>
                        <p>Planning a party or group meal? Reserve your spot for dine-in</p>
                    </div>
                    <NavLink to='/reservations' end className={styles.link}>Make Reservation <FaArrowRightLong /></NavLink>
                </div>
                <div className={styles.card}>
                    <div className={styles.iconCon}>
                        <FiShoppingBag className= {styles.icon} />
                    </div>
                    <div className={styles.title}>
                        <p>Order Delivery</p>
                    </div>
                    <div className={styles.description}>
                        <p>Get your favorites delivered hot and fresh to your doorstep in 30 minutes or less</p>
                    </div>
                    <NavLink to='/menu' end className={styles.link}>Order Now  <FaArrowRightLong /></NavLink>
                </div>
            </div>
        </div>
    )
}