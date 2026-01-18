import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Detail.module.scss';
import Header from '../../common/Header';
import Footer from '../../common/Footer';
import { CiRuler } from "react-icons/ci";
import ProductList from '../../common/product/ProductList';
import { CiMedal } from "react-icons/ci";
import { GiReturnArrow } from "react-icons/gi";
import { MdOutlineResetTv } from "react-icons/md";
import { MdOutlineEmojiTransportation } from "react-icons/md";

function Detail() {
    const navigate = useNavigate();

    // Dữ liệu sản phẩm mẫu
    const product = {
        name: "Giày chạy bộ KIPRUN KD800 cho nam - Vàng/Xanh lá",
        rating: 4.5,
        price: 500000,
        discountCodes: ["Giảm 100k", "Giảm 50k"],
        colors: ["#2ecc71", "#7efff5", "#7f8c8d"], // Mã màu ví dụ
        sizes: ["S", "M", "L", "XL"],
        description: ["Mô tả Bạn muốn tìm loại giày nhẹ và có lực đẩy ? Nhờ thành phần nhẹ, giày chạy bộ này có trọng lượng nhẹ và lực đẩy tốt để dùng khi tập luyện và thi đấu.Giày chạy bộ siêu nhẹ, nhanh và bền này được thiết kế cho nam chạy bộ ngoài trời và thi đấu."],
    };

    const [quantity, setQuantity] = useState(1); // Số lượng sản phẩm đã chọn
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);

    const handleBack = (e) => {
        e.preventDefault();
        navigate('/');
    };

    const handleAddToCart = () => {
        // Xử lý thêm vào giỏ hàng
        console.log("Thêm sản phẩm vào giỏ hàng:", {
            product,
            quantity,
            selectedColor,
            selectedSize,
        });
    };
    const products = [
        { id: 1, imageSrc: "https://contents.mediadecathlon.com/p2178226/sq/k$ff3608b0c6447fa90061a81e17d8942c/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=480x480&format=auto", price: 100000, description: 'Product 1', rating: 4.5 },
        { id: 2, imageSrc: 'https://contents.mediadecathlon.com/p2549291/sq/k$1ceed985b45aed52bf28f22a47e7e738/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd900x-cho-nam-tr%E1%BA%AFng-kiprun-8666803.jpg?f=480x480&format=auto', price: 150000, description: 'Product 2', rating: 4.0 },
        { id: 3, imageSrc: 'https://contents.mediadecathlon.com/p1925800/sq/k$2dbdf48e348174a71c4a2955dcf06ed9/kiprun-ks-500-women-s-running-shoes-black-pink-kiprun-8604877.jpg?f=480x480&format=auto', price: 200000, description: 'Product 3', rating: 5.0 },
        { id: 4, imageSrc: 'https://contents.mediadecathlon.com/p2549200/sq/k$4909bee24b780d8ec258aa1c9e794f6b/g%C4%83ng-c%C3%A1nh-tay-ch%E1%BA%A1y-b%E1%BB%99-gi%E1%BB%AF-%E1%BA%A5m-kiprun-xanh-d%C6%B0%C6%A1ng-kiprun-8774072.jpg?f=480x480&format=auto', price: 250000, description: 'Product 4', rating: 4.2 },
        { id: 5, imageSrc: 'https://contents.mediadecathlon.com/p1286356/sq/k$8363a17fb2d8e74b0e0699b5ed4f4f34/t%C3%BAi-n%C6%B0%E1%BB%9Bc-ch%E1%BA%A1y-b%E1%BB%99-500ml-sa2020-xanh-d%C6%B0%C6%A1ng-kalenji-8605419.jpg?f=480x480&format=auto', price: 300000, description: 'Product 5', rating: 4.8 },
        { id: 6, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 6', rating: 4.8 },
        // Add more products here
        { id: 7, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 7', rating: 4.8 },
    ];

    return (
        <div>
            <div className={styles.header}>
                <Header />
            </div>
            <div className={styles.content1}>
                <div className={styles.content11}>
                    <div className={styles.content111}>
                        <a href="/" className={styles.back} onClick={handleBack}>Trang chủ</a>
                    </div>
                    <div className={styles.content12}>

                        <div className={styles.content121}>
                            <img src="https://contents.mediadecathlon.com/p2178226/k$ff3608b0c6447fa90061a81e17d8942c/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 1" />
                            <img src="https://contents.mediadecathlon.com/p2199573/k$5b58c0665097e5aaaacbcd10e62be3d1/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 2" />
                            <img src="https://contents.mediadecathlon.com/p2199572/k$a64717ea7260383c88729a0c01df01e9/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 3" />
                            <img src="https://contents.mediadecathlon.com/p2199571/k$062e1171ae26ad8b1bf682e3b855bdc2/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 4" />
                            <img src="https://contents.mediadecathlon.com/p2199569/k$42f09db999eefa71d607c21134f1db91/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 5" />
                            <img src="https://contents.mediadecathlon.com/p2199570/k$25f9cbf756c1dc5f605556fef7ffead6/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=768x0&format=auto" alt="Ảnh sản phẩm 6" />
                        </div>
                        <div className={styles.content122}>
                            <div className={styles.content1221}>
                                <h2>{product.name}</h2>
                            </div>
                            <div className={styles.content1222}>
                                <p>Đánh giá: {product.rating} ⭐</p>
                            </div>
                            <div className={styles.content1223}>
                                <p className={styles.price}>Giá: {product.price.toLocaleString()} VND</p>
                            </div>

                            <div className={styles.content1224}>
                                <div className={styles.discountCodes}>
                                    <p>Mã giảm giá:</p>
                                    {product.discountCodes.map((code, index) => (
                                        <span key={index} className={styles.discountCode}>{code}</span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.content1225}>
                                <div className={styles.colorOptions}>
                                    <p>Màu sắc:</p>
                                    {product.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            style={{ backgroundColor: color }}
                                            className={selectedColor === color ? styles.selected : ''}
                                            onClick={() => setSelectedColor(color)}
                                        ></button>
                                    ))}
                                </div>
                            </div>
                            <div className={styles.content1226}>
                                <div className={styles.sizeOptions}>
                                    <p>Kích thước:</p>
                                    {product.sizes.map((size, index) => (
                                        <button
                                            key={index}
                                            className={selectedSize === size ? styles.selected : ''}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.content1227}>
                                <p>Số lượng:</p>
                                <div className={styles.quantityControl}>

                                    <button onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>-</button>
                                    <span>{quantity}</span>
                                    <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
                                </div>
                            </div>
                            <div className={styles.content1229}>
                                <a href="">
                                    <div className={styles.icon1}>
                                        <CiRuler />Hướng dẫn chọn cỡ
                                    </div>

                                </a>
                            </div>
                            <div className={styles.content1228}>
                                <button className={styles.addToCartButton} onClick={handleAddToCart}>
                                    Thêm vào giỏ hàng
                                </button>
                            </div>
                            <div className={styles.content12299}>
                                <b>Đặc điểm nổi bật</b>
                                <p>Đánh giá: {product.description}</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.content13}>
                        <div className={styles.content131}>
                            <div className={styles.content1311}>
                                <a href="">
                                    <div className={styles.icon}>
                                        <CiMedal /> Tìm hiểu về chương trình tích điểm
                                    </div>

                                </a>
                            </div>
                            <div className={styles.content1311}>
                                <a href="">
                                    <div className={styles.icon}>
                                        <GiReturnArrow />Đổi trả 365 ngày
                                    </div>

                                </a>
                            </div>
                            <div className={styles.content1311}>
                                <a href="">
                                    <div className={styles.icon}>
                                        <MdOutlineResetTv />Bảo hành từ 1 năm(xem điều kiện)
                                    </div>

                                </a>
                            </div>
                            <div className={styles.content1311}>
                                <a href="">
                                    <div className={styles.icon}>
                                        <MdOutlineEmojiTransportation />Miễn phí vận chuyển từ 399.000Đ
                                    </div>

                                </a>
                            </div>
                        </div>
                        <div className={styles.content1312}>
                            <div className={styles.content13121}>Các sản phẩm thường mua kèm</div>
                            <ProductList products={products} /> {/* Pass products to ProductList */}
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div >
    );
}

export default Detail;
