import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import styles from './History.module.scss';
import Header from '../../../common/Header';
import Nav from '../../../common/nav/Nav';

function History() {
    const navigate = useNavigate(); // Tạo instance của useNavigate

    // Dữ liệu mẫu cho các sản phẩm đã mua
    const purchasedProducts = [
        {
            id: 1,
            image: 'https://www.decathlon.vn/_next/image?url=https%3A%2F%2Fcontents.mediadecathlon.com%2Fp431620%2Fsq%2Fk%24d605f51ea0aec445128f0b620372afd4%2Fa%CC%81o-thun-ng%C4%83%CC%81n-tay-leo-nu%CC%81i-da%CC%83-ngoa%CC%A3i-techfresh-50-cho-nam-x%C3%A1m-s%C3%A2%CC%83m-quechua-8316244.jpg%3Ff%3D328x328%26format%3Dauto&w=384&q=75',
            name: 'Áo thun',
            quantity: 2, // Số lượng sản phẩm
            totalPrice: '500.000 VND',
        },
        {
            id: 2,
            image: 'https://www.decathlon.vn/_next/image?url=https%3A%2F%2Fcontents.mediadecathlon.com%2Fp2397188%2Fsq%2Fk%24a97cfd57572c5fbc63e3ecd62e762c73%2Fqu%E1%BA%A7n-d%C3%A0i-ch%E1%BA%A1y-b%E1%BB%99-nam-tho%C3%A1ng-kh%C3%AD-dry-100-%C4%91en-kalenji-8756577.jpg%3Ff%3D328x328%26format%3Dauto&w=384&q=75',
            name: 'Quần thun',
            quantity: 1,
            totalPrice: '1.200.000 VND',
        },
        {
            id: 3,
            image: 'https://contents.mediadecathlon.com/p207647/sq/k$2586dfd49665dd378518222c7093088e/gia%CC%80y-ch%E1%BA%A1y-b%E1%BB%99-nam-run-one-x%C3%A1m-decathlon-8351755.jpg?f=480x480&format=auto',
            name: 'Giày xám',
            quantity: 3,
            totalPrice: '750.000 VND',
        },
    ];

    const handleRebuyClick = (productId) => {
        console.log(`Mua lại sản phẩm có ID: ${productId}`);
    };

    const handleReviewClick = (productId) => {
        navigate(`/product/review/${productId}`);
    };

    return (
        <div>
            <div className={styles.header}>
                <Header />
            </div>

            <div className={styles.content1}>
                <div className={styles.nav}>
                    <Nav />
                </div>

                <div className={styles.content2}>
                    <div className={styles.content21}>
                        <h2>Lịch sử mua hàng</h2>
                    </div>
                    <div className={styles.content22}>
                        {purchasedProducts.map((product) => (
                            <div key={product.id} className={styles.productItem}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className={styles.productImage}
                                />
                                <div className={styles.productDetails}>
                                    <h3 className={styles.productName}>{product.name}</h3>
                                    <p className={styles.productQuantity}>
                                        <strong>Số lượng:</strong> {product.quantity}
                                    </p>
                                    <p className={styles.productPrice}>
                                        <strong>Tổng tiền:</strong> {product.totalPrice}
                                    </p>
                                </div>
                                <div className={styles.productActions}>
                                    <button
                                        className={styles.rebuyButton}
                                        onClick={() => handleRebuyClick(product.id)}
                                    >
                                        Mua lại
                                    </button>
                                    <button
                                        className={styles.reviewButton}
                                        onClick={() => handleReviewClick(product.id)}
                                    >
                                        Đánh giá
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default History;
