import styles from './footer.module.css';
import { FaFireFlameCurved } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer(){
    return(
        <div className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.elems}>
                    <div className={styles.box}>
                        <div className={styles.title}>
                            <h3><FaFireFlameCurved className={styles.icon}/> QuickBite </h3>
                        </div>
                        <div className={styles.bottom}>
                            <p>Fresh, fast, and delicious. Your favorite comfort food delivered quick!</p>
                            <div className={styles.links}>
                                <a href=""><FaXTwitter /></a>
                                <a href=""><FaInstagram /></a>
                                <a href="https://github.com/Dannc137"><FaGithub /></a>
                            </div>
                        </div>
                    </div>
                    <div className={styles.box}>
                        <div className={styles.title}>
                            <h3>Hours</h3>
                        </div>
                        <div className={styles.bottom}>
                            <p>Mon-Thu: 10am - 11pm</p>
                            <p>Fri-Sat: 10am - 12am</p>
                            <p>Sunday: 10am - 10pm</p>
                        </div>
                    </div>
                    <div className={styles.box}>
                        <div className={styles.title}>
                            <h3>Contact</h3>
                        </div>
                        <div className={styles.bottom}>
                            <p> <MdLocationPin /> 123 Tenski Street, Wuse, Abuja, Nigeria</p>
                            <p> <FaPhoneAlt />  Phone: (+234) 8126835475</p>
                            <p> <MdEmail />  Email: info@quickbite.com</p>
                        </div>
                    </div>
                </div>
                <hr />
                <div className={styles.copyright}>
                    <p>&copy; 2025 QuickBite. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}