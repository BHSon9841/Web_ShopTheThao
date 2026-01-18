import React from 'react';
import styles from './Register.module.scss';
import { CiHome } from "react-icons/ci";

function Register() {
    return (
        <div>
            <div className={styles.header}>
                <div className={styles.icon}>
                    <a href=""> <CiHome />
                        Quay lại</a>
                </div>
            </div>
            <div className={styles.loginContainer}>
                <div className={styles.imageSection}>
                    <img src="/file/image/pictureLogin3.jpg" alt="Background" />
                </div>
                <div className={styles.formSection}>
                    <h2>Đăng kí tài khoản</h2>
                    <div>
                        <form>
                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email:</label>
                                <input type="email" id="email" placeholder="Nhập email" />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="password">Mật khẩu:</label>
                                <input type="password" id="password" placeholder="Nhập mật khẩu" />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="password">Nhập lại mật khẩu:</label>
                                <input type="password" id="password" placeholder="Nhập mật khẩu" />
                            </div>
                            <button type="submit">Đăng kí</button>
                        </form>
                    </div>
                    <div className={styles.container1}>
                        <p>Hoặc đăng nhập với</p>
                        <div className={styles.container11}>
                            <button>
                                <img src="/file/image/600px-Facebook-icon-1.png" alt="Google Play" />
                            </button>
                            <button>
                                <img src="/file/image/anhgg.png" alt="Another Icon" />
                            </button>
                        </div>
                    </div>
                    <div className={styles.container12}>
                        <h3>Bạn muốn đăng nhập ?Đăng nhập tại đây!</h3>
                        <a href="/login">Đăng nhập</a>
                    </div>
                    <div className={styles.container13}>
                        <h3>Đăng nhập để nắm bắt thông tin mới nhất từ chúng tôi</h3>
                        <ul>
                            <li>365 ngày có thể đổi sản phẩm</li>
                            <li>Thanh toán nhanh chóng</li>
                            <li>Theo dõi tình trạng đơn hàng</li>
                            <li>Nhận ưu đãi độc quyền</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
