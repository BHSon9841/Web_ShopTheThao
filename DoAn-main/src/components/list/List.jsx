import React, { useState } from 'react';
import Header from '../../common/Header';
import styles from './List.module.scss';
import { IoBagAddOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

function List() {
    const products = [
        {
            id: 1,
            image: 'https://bizweb.dktcdn.net/thumb/large/100/485/982/products/3-1729074350772.jpg?v=1729074543250',
            name: 'Sản phẩm 1',
            price: 500000,
            brand: 'Thương hiệu A',
            rating: 4.5,
        },
        {
            id: 2,
            image: 'https://bizweb.dktcdn.net/thumb/large/100/485/982/products/2-1729074341030.jpg?v=1729075516223',
            name: 'Sản phẩm 2',
            price: 1200000,
            brand: 'Thương hiệu B',
            rating: 4.0,
        },
        {
            id: 3,
            image: 'https://bizweb.dktcdn.net/thumb/large/100/485/982/products/1-1729074330988.jpg?v=1729075477797',
            name: 'Sản phẩm 3',
            price: 750000,
            brand: 'Thương hiệu C',
            rating: 5.0,
        },
        {
            id: 4,
            image: 'https://bizweb.dktcdn.net/thumb/large/100/485/982/products/1-1720066986440.png?v=1720066993813',
            name: 'Sản phẩm 4',
            price: 300000,
            brand: 'Thương hiệu D',
            rating: 3.5,
        },
        {
            id: 5,
            image: 'https://bizweb.dktcdn.net/thumb/large/100/485/982/products/3-1720067015184.png?v=1720067021140',
            name: 'Sản phẩm 5',
            price: 450000,
            brand: 'Thương hiệu E',
            rating: 4.2,
        },
    ];

    const [filter, setFilter] = useState({
        search: '',
        brand: '',
        priceRange: '', // Khoảng giá
    });

    const navigate = useNavigate();

    const handleNavigate = (productId) => {
        navigate(`/detail/${productId}`);
    };

    const handleAddToCart = (productId) => {
        console.log(`Thêm sản phẩm có ID: ${productId} vào giỏ hàng`);
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilter((prev) => ({ ...prev, [name]: value }));
    };

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(filter.search.toLowerCase());
        const matchesBrand = filter.brand ? product.brand === filter.brand : true;

        // Lọc theo khoảng giá
        let matchesPrice = true;
        switch (filter.priceRange) {
            case '0-500000':
                matchesPrice = product.price <= 500000;
                break;
            case '500000-1000000':
                matchesPrice = product.price > 500000 && product.price <= 1000000;
                break;
            case '1000000-2000000':
                matchesPrice = product.price > 1000000 && product.price <= 2000000;
                break;
            case '2000000+':
                matchesPrice = product.price > 2000000;
                break;
            default:
                matchesPrice = true;
        }

        return matchesSearch && matchesBrand && matchesPrice;
    });

    return (
        <div>
            <Header />

            <div className={styles.listContainer}>
                <h2>Danh sách sản phẩm</h2>

                {/* Bộ lọc */}
                <div className={styles.filterContainer}>
                    <input
                        type="text"
                        name="search"
                        placeholder="Tìm kiếm sản phẩm"
                        value={filter.search}
                        onChange={handleFilterChange}
                        className={styles.filterInput}
                    />
                    <select
                        name="brand"
                        value={filter.brand}
                        onChange={handleFilterChange}
                        className={styles.filterSelect}
                    >
                        <option value="">Tất cả thương hiệu</option>
                        {[...new Set(products.map((product) => product.brand))].map((brand) => (
                            <option key={brand} value={brand}>
                                {brand}
                            </option>
                        ))}
                    </select>
                    <select
                        name="priceRange"
                        value={filter.priceRange}
                        onChange={handleFilterChange}
                        className={styles.filterSelect}
                    >
                        <option value="">Tất cả giá</option>
                        <option value="0-500000">Dưới 500.000 VND</option>
                        <option value="500000-1000000">500.000 - 1.000.000 VND</option>
                        <option value="1000000-2000000">1.000.000 - 2.000.000 VND</option>
                        <option value="2000000+">Trên 2.000.000 VND</option>
                    </select>
                </div>

                {/* Danh sách sản phẩm */}
                <div className={styles.productGrid}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <div
                                key={product.id}
                                className={styles.productCard}
                                onClick={() => handleNavigate(product.id)}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className={styles.productImage}
                                />
                                <div className={styles.productInfo}>
                                    <h3 className={styles.productName}>{product.name}</h3>
                                    <p className={styles.productBrand}>Thương hiệu: {product.brand}</p>
                                    <p className={styles.productPrice}>
                                        Giá: {product.price.toLocaleString('vi-VN')} VND
                                    </p>
                                    <button
                                        className={styles.addToCart}
                                        onClick={(e) => {
                                            e.stopPropagation(); // Ngăn chặn điều hướng
                                            handleAddToCart(product.id);
                                        }}
                                    >
                                        <IoBagAddOutline size={24} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className={styles.noProduct}>Không tìm thấy sản phẩm phù hợp</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default List;
