import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Item.module.scss';
import { IoBagAddOutline } from "react-icons/io5";
import { AiFillStar } from "react-icons/ai";

const Item = ({ imageSrc, price, description, ncc, rating, onAddToCart }) => {
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate("/detail");
    };

    return (
        <div className={styles.item} onClick={handleNavigate}>
            <div className={styles.linkWrapper}>
                <img src={imageSrc} alt="Product" className={styles.image} />
                <div className={styles.info}>
                    <div>
                        <span className={styles.price}>{price} VND</span>
                    </div>
                    <div className={styles.description}>
                        {description}
                    </div>
                    <div className={styles.ncc}>
                        {ncc}
                    </div>

                    <div className={styles.actions}>
                        <div className={styles.rating}>
                            <AiFillStar size={12} className={styles.starIcon} />
                            <span className={styles.ratingValue}>{rating}</span>
                        </div>
                        <button className={styles.addToCart} onClick={(e) => {
                            e.stopPropagation(); // Prevents navigation
                            onAddToCart();
                        }}>
                            <IoBagAddOutline size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Item;
