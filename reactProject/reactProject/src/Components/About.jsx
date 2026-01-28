import styles from './about.module.css'  
import burger from '../assets/burger pic.jpg'

export default function About(){
    return(
        <div className={styles.about}>  
            <div className={styles.content}>  
                <div className={styles.writeup}>  
                    <h1>Fresh & Fast</h1>
                    
                    <p>At QuickBite, we believe fast food doesn't have to mean low quality. 
                        Every burger is made fresh to order with premium ingredients and our signature sauces.</p>
                    
                    <p>Our crispy fries are hand-cut daily, our chicken is never frozen, and our milkshakes are made with real ice cream.
                         We're committed to serving food that tastes amazing and arrives quickly.</p>
                    
                    <p>Whether you're dining in, picking up, or getting delivery, 
                        QuickBite delivers quality and speed every single time.</p>
                </div>
                <div className={styles.photo}>  
                    <img src={burger} alt="picture" />
                </div>
            </div>
        </div>
    )
}