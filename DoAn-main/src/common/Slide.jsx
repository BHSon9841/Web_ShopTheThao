import React, { useState } from 'react';
import styles from './Slide.module.scss';
// import image1 from '../file/image/images.jpg';
// import image2 from '../file/image/images1.jpg';
// import image3 from '../file/image/tải xuống.jpg';
// import image4 from '../file/image/tải xuống.png';
// Import hình ảnh

const Slide = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = [
        'https://contents.mediadecathlon.com/s1151563/k$0d9…usalethang10-mob_Sieusalethang10-home-mob-vn.webp', // Sử dụng biến đã import
        'https://contents.mediadecathlon.com/s1130381/k$d86…uam-muadong-aug_winter-collection-aug-mob-vi.webp',
        'https://contents.mediadecathlon.com/s1157532/k$305e1195a312e188499fe929bd83758a/hike-mob-1.webp',
        'https://contents.mediadecathlon.com/s1102088/k$c7e…9ccd4b0754d4692ac/1000x826/fitness-hb-mob-vi.webp'
    ];

    const goToPrevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    const goToNextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    return (
        <div className={styles['slide-container']}>
            <div
                className={styles['slide-wrapper']}
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((image, index) => (
                    <div className={styles['slide']} key={index}>
                        <img src={image} alt={`Slide ${index + 1}`} />
                    </div>
                ))}
            </div>
            <button className={`${styles['nav-button']} ${styles['prev']}`} onClick={goToPrevSlide}>
                &#10094;
            </button>
            <button className={`${styles['nav-button']} ${styles['next']}`} onClick={goToNextSlide}>
                &#10095;
            </button>
        </div>
    );
};

export default Slide;
