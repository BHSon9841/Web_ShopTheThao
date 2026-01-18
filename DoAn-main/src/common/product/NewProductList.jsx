import React, { useState } from 'react';
import Item from './Item'; // Import Item component
import styles from './ProductList.module.scss'; // Import CSS module
import { IoChevronForwardOutline, IoChevronBackOutline } from "react-icons/io5"; // Import icon

const NewProductList = ({ products = [] }) => { // Cung cấp giá trị mặc định cho products
    const [currentIndex, setCurrentIndex] = useState(0); // Vị trí sản phẩm hiện tại
    const itemsPerPage = 6; // Số lượng sản phẩm hiển thị mỗi lần

    const goToNext = () => {
        // Chỉ di chuyển tiếp nếu còn sản phẩm phía trước
        if (currentIndex < products.length - itemsPerPage) {
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }
    };

    const goToPrev = () => {
        // Chỉ di chuyển nếu không ở vị trí đầu tiên
        if (currentIndex > 0) {
            setCurrentIndex((prevIndex) => prevIndex - 1);
        }
    };

    // Lấy các sản phẩm cần hiển thị
    const visibleProducts = products.slice(currentIndex, currentIndex + itemsPerPage);

    return (
        <div className={styles.productListContainer}>
            <div className={styles.productList}>
                {visibleProducts.map((product) => (
                    <Item
                        key={product.id}
                        imageSrc={product.imageSrc}
                        price={product.price}
                        description={product.description}
                        rating={product.rating}
                        onAddToCart={() => console.log(`Thêm sản phẩm ${product.id} vào giỏ hàng`)}
                    />
                ))}
                {/* Nút điều hướng nằm giữa hình ảnh */}
                {currentIndex > 0 && (
                    <div className={styles.prevButton} onClick={goToPrev}>
                        <IoChevronBackOutline size={30} />
                    </div>
                )}
                {currentIndex < products.length - itemsPerPage && (
                    <div className={styles.nextButton} onClick={goToNext}>
                        <IoChevronForwardOutline size={30} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewProductList;
