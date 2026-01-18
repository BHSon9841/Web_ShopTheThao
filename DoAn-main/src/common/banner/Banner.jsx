import React from 'react';
import styles from './Banner.module.scss'; // Import file CSS module cho Banner

const Banner = ({ imageSrc, altText, bannerText }) => {
    return (
        <div className={styles.bannerContainer}>
            <img src={imageSrc} alt={altText} className={styles.bannerImage} />
            {bannerText && <div className={styles.bannerText}>{bannerText}</div>}
        </div>
    );
};

export default Banner;
