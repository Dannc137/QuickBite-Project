import styles from './menu.module.css'
import foodData from '../Data/data.js'
import { useState, useEffect } from 'react';
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from '../Context/CartContext.jsx'; 

export default function MenuPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredFoods, setFilteredFoods] = useState(foodData);
    const { addToCart } = useCart(); 
  

    const categories = ['All', ...new Set(foodData.map(item => item.category))];
  
    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredFoods(foodData);
        } else {
            setFilteredFoods(foodData.filter(item => item.category === selectedCategory));
        }
    }, [selectedCategory, foodData]);

    const handleAddToCart = (food) => {
        addToCart(food);
        // alert(`${food.name} added to cart!`);
    };


    return(
        <div className={styles.menu}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <div className={styles.headerContent}>
                        <div className={styles.title}>
                            <h1>Our Menu</h1>
                            <p>Fresh, delicious fast food made to order. All items available for dine-in, takeout, or delivery</p>
                        </div>
                    </div>
                </div>
            
                <div className={styles.categoryFilter}>
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`${styles.categoryBtn} ${
                                selectedCategory === category ? styles.active : ''
                            }`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <section className={styles.gridBox}>
                    <div className={styles.foodGrid}>
                        {filteredFoods.map(food => (
                            <div key={food.id} className={styles.foodCard}>
                                <img
                                    className={styles.cardImg}
                                    src={food.image}
                                    alt={food.name}
                                    />
                                <div className={styles.cardDescription}>
                                    <div className={styles.cardHeader}>
                                        <h4>{food.name}</h4>
                                        <span className={styles.price}>₦{food.price}</span>
                                    </div>
                                    <p>{food.description}</p>
                                    <button 
                                        className={styles.cartAdd}
                                        onClick={() => handleAddToCart(food)}
                                    >
                                        <FiShoppingCart className={styles.cardIcon}/> Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}