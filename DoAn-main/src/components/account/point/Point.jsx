import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import styles from './Point.module.scss';
import Header from '../../../common/Header';
import Nav from '../../../common/nav/Nav';

function Point() {
    const navigate = useNavigate();

    // Dữ liệu mẫu cho số điểm và bảng quà
    const pointsData = 120;  // Số điểm tích lũy hiện tại của bạn
    const rewardGuidelines = [
        { points: 50, gift: 'Voucher 50k' },
        { points: 100, gift: 'Voucher 100k' },
        { points: 150, gift: 'Voucher 150k' },
        { points: 200, gift: 'Voucher 200k' },
    ];

    // Dữ liệu cho các ô nội dung trong content13
    const content13Data = [
        { image: 'https://contents.mediadecathlon.com/s1067358/k$b19b28544f40cb24dc67881b3e48c0b7/defaut.jpg?format=auto', text1: 'Mua sắm', text2: 'Nhận 1 điểm khi mua sắm tại cửa hàng' },
        { image: 'https://contents.mediadecathlon.com/b94459/k$63bf2e87b3400074291a5d725e373050/ump%20pillarsearn%2003%20planet.jpg', text1: 'Hành động', text2: 'Nhân đôi điểm khi mua các sản phẩm Tái sử dụng' },
        { image: 'https://contents.mediadecathlon.com/s1110644/k$e76b2f64b19d4e1c167a1db9edf937de/defaut.jpg?format=auto', text1: 'Chia sẻ', text2: 'Nhận 100 điêm khi thực hiện đánh giá khi mua sản phẩm' }
    ];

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
                        <div className={styles.content211}>
                            <h3>Số điểm tích lũy của bạn</h3>
                            <div className={styles.currentPoints}>
                                <p>Số điểm hiện tại: {pointsData}</p>
                            </div>
                        </div>
                        <div className={styles.content212}>
                            <h3>Hướng dẫn đổi quà</h3>
                            <table className={styles.rewardTable}>
                                <thead>
                                    <tr>
                                        <th>Điểm</th>
                                        <th>Phần thưởng</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rewardGuidelines.map((reward, index) => (
                                        <tr key={index}>
                                            <td>{reward.points}</td>
                                            <td>{reward.gift}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className={styles.content23}>
                        <h1>Làm sao để tôi có thể tích lũy điểm ?</h1>
                        <p>Tích điểm dễ dàng khi mua những sản phẩm</p>
                    </div>
                    <div className={styles.content22}>
                        {content13Data.map((item, index) => (
                            <div key={index} className={styles.content13Item}>
                                <img src={item.image} alt={`item-${index}`} className={styles.content13Image} />
                                <p className={styles.content13Text1}>{item.text1}</p>
                                <p className={styles.content13Text2}>{item.text2}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Point;
