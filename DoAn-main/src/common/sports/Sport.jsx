import React from 'react';
import styles from './Sport.module.scss';

const Sport = ({ imageSrc, name }) => {
    return (
        <div className={styles.sportItem}>
            <a href="#">
                <img src={imageSrc} alt={name} className={styles.sportImage} />
                <p className={styles.sportName}>{name}</p>
            </a>
        </div>
    );
};

export default Sport;
