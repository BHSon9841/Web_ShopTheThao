import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Cart.module.scss';
import Header from '../../common/Header';
import Footer from '../../common/Footer';
import { MdDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import NewProductList from '../../common/product/NewProductList';

function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "Xe đạp thể thao 27,5 8sp Rockrider ST 520 - Xám",
            price: 500000,
            size: "S",
            quantity: 3,
            description: "Xe đạp thể thao 27,5 8sp Rockrider ST 520 - Xám",
            ncc: "KALENJI"
        },
        {
            id: 2,
            name: "Xe đạp thể thao 27,5 8sp Rockrider ST 520 - Xám",
            price: 500000,
            size: "S",
            quantity: 2,
            description: "Xe đạp thể thao 27,5 8sp Rockrider ST 520 - Xám",
            ncc: "KALENJI"
        },
        // Add more items here as needed
    ]);
    const products = [
        { id: 1, imageSrc: "https://contents.mediadecathlon.com/p2178226/sq/k$ff3608b0c6447fa90061a81e17d8942c/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=480x480&format=auto", price: 100000, description: 'Product 1', rating: 4.5 },
        { id: 2, imageSrc: 'https://contents.mediadecathlon.com/p2549291/sq/k$1ceed985b45aed52bf28f22a47e7e738/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd900x-cho-nam-tr%E1%BA%AFng-kiprun-8666803.jpg?f=480x480&format=auto', price: 150000, description: 'Product 2', rating: 4.0 },
        { id: 3, imageSrc: 'https://contents.mediadecathlon.com/p1925800/sq/k$2dbdf48e348174a71c4a2955dcf06ed9/kiprun-ks-500-women-s-running-shoes-black-pink-kiprun-8604877.jpg?f=480x480&format=auto', price: 200000, description: 'Product 3', rating: 5.0 },
        { id: 4, imageSrc: 'https://contents.mediadecathlon.com/p2549200/sq/k$4909bee24b780d8ec258aa1c9e794f6b/g%C4%83ng-c%C3%A1nh-tay-ch%E1%BA%A1y-b%E1%BB%99-gi%E1%BB%AF-%E1%BA%A5m-kiprun-xanh-d%C6%B0%C6%A1ng-kiprun-8774072.jpg?f=480x480&format=auto', price: 250000, description: 'Product 4', rating: 4.2 },
        { id: 5, imageSrc: 'https://contents.mediadecathlon.com/p1286356/sq/k$8363a17fb2d8e74b0e0699b5ed4f4f34/t%C3%BAi-n%C6%B0%E1%BB%9Bc-ch%E1%BA%A1y-b%E1%BB%99-500ml-sa2020-xanh-d%C6%B0%C6%A1ng-kalenji-8605419.jpg?f=480x480&format=auto', price: 300000, description: 'Product 5', rating: 4.8 },
        { id: 6, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 6', rating: 4.8 },
        { id: 7, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 7', rating: 4.8 },
    ];
    const handleBack = (e) => {
        e.preventDefault();
        navigate('/');
    };

    const handleAddToCart = (itemId) => {
        console.log("Thêm sản phẩm vào giỏ hàng:", cartItems.find(item => item.id === itemId));
    };

    const handleContinue = () => {
        console.log("Tiếp tục thanh toán...");
    };

    const handleIncreaseQuantity = (itemId) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecreaseQuantity = (itemId) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
            )
        );
    };

    const handleDeleteItem = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    return (
        <div>
            <div className={styles.header}>
                <Header />
            </div>
            <div>
                <div className={styles.content1}>
                    <div className={styles.content11}>
                        {cartItems.map((item, index) => (
                            <React.Fragment key={item.id}>
                                <div className={styles.itemRow}>
                                    <div className={styles.content111}>
                                        <img src="https://www.decathlon.vn/_next/image?url=https%3A%2F%2Fcontents.mediadecathlon.com%2Fp1906441%2Fsq%2Fk%2421822f6ee5ec481fb33f7f976c0e6128%2Fxe-%C4%91%E1%BA%A1p-th%E1%BB%83-thao-27-5-8sp-rockrider-st-520-x%C3%A1m-btwin-8511143.jpg%3Ff%3D328x328%26format%3Dauto&w=384&q=75" alt={item.name} />
                                    </div>
                                    <div className={styles.content112}>
                                        <p className={styles.item1}>{item.price} đ</p>
                                        <p className={styles.item5}>{item.ncc}</p>
                                        <p className={styles.item2}>{item.name}</p>
                                        <p className={styles.item4}>Kích cỡ: {item.size}</p>
                                    </div>
                                    <div className={styles.content113}>
                                        <div className={styles.quantityControl}>
                                            <button onClick={() => handleDecreaseQuantity(item.id)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => handleIncreaseQuantity(item.id)}>+</button>
                                        </div>
                                        <div className={styles.edit}>
                                            <button onClick={() => handleAddToCart(item.id)}>
                                                <FaRegEdit />
                                                Chỉnh sửa</button>
                                            <button onClick={() => handleDeleteItem(item.id)}>
                                                <MdDeleteOutline />
                                                Xóa</button>
                                        </div>
                                    </div>
                                </div>
                                {index < cartItems.length - 1 && <hr className={styles.divider} />}
                            </React.Fragment>
                        ))}
                    </div>
                    <div className={styles.content12}>
                        <h2>Tóm tắt đơn hàng</h2>
                        <p>Tổng số tiền: {cartItems.reduce((total, item) => total + item.price * item.quantity, 0)} VND</p>
                        <div className={styles.buttonGroup}>
                            <button onClick={() => handleAddToCart(cartItems[0]?.id)} className={styles.button1}>CHỌN THÊM SẢN PHẨM</button>
                            <button onClick={handleContinue} className={styles.button2}>TIẾP TỤC</button>
                        </div>
                    </div>
                </div>
                <div className={styles.content2}>
                    <div className={styles.content21}>Các sản phẩm thường mua kèm</div>
                    <NewProductList products={products} />
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Cart;
