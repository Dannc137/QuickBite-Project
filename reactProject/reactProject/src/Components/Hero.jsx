import styles from './hero.module.css'
import { NavLink} from 'react-router-dom'

export default function Hero(){

    return(
        <div className={styles.hero}>
            <div className={styles.heroContent}>
                <h1 className={styles.heroTitle}>
                    Welcome to QuickBite
                </h1>
                <p className={styles.heroDescription}>
                    Delicious burgers, crispy fries, and more - delivered fast or ready to pick up!
                </p>
                <div className={styles.heroButtons}>
                    <NavLink to='/menu' end className={styles.btnPrimary}>Order Now</NavLink>
                    <NavLink to='/menu' end className={styles.btnSecondary}>View Menu</NavLink>
                </div>
            </div>
        </div>
    )
}
