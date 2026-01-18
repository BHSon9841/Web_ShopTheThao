import React from 'react';
import styles from './Footer.module.scss'; // Đường dẫn tới file CSS của bạn
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footer2}>
                <div className={styles.footer21}>
                    <b>CÔNG TY CỔ PHẦN TNHH VIỆT NAM</b>
                </div>
                <div className={styles.footer22}>
                    <p>Địa chỉ trụ sở: Lầu 5, số 26 Ung Văn Khiêm, Phường 25, Quận Bình Thạnh, Thành phố Hồ Chí Minh, Việt Nam</p>
                    <p>Điện thoại: 1800 9044 | Email: cskh@decathlon.com</p>
                    <p>
                        Giấy chứng nhận ĐKDN: 3600235305 | Ngày cấp: 22/05/2008 | Nơi cấp: Sở Kế hoạch và Đầu tư TP.HCM
                    </p>

                </div>

            </div>
            <hr className={styles.divider} />
            <div className={styles.footer1}>
                <div className={styles.footer13}>
                    <div className={styles.footer131}>
                        <h4>THEO DÕI CHÚNG TÔI</h4>
                    </div>
                    <div className={styles.footer132}>
                        <a href="#about"><p>Trang chủ</p></a>
                        <a href="#services"><p>Dịch vụ</p></a>
                        <a href="#contact"><p>Giới thiệu</p></a>
                    </div>

                </div>
                <div className={styles.footer11}>
                    <div className={styles.footer111}>
                        <h4>LIÊN KẾT MẠNG XÃ HỘI</h4>
                    </div>

                    <div className={styles.footer112}>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                            <FaFacebook className={styles.icon} />
                        </a>
                        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
                            <FaInstagram className={styles.icon} />
                        </a>
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                            <CiTwitter className={styles.icon} />
                        </a>
                    </div>
                </div>
                <div className={styles.footer12}>
                    <div className={styles.footer121}>
                        <h4>TẢI ỨNG DỤNG TẠI</h4>
                    </div>
                    <div className={styles.footer122}>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <img src="/file/image/appstore.png" alt="App Store" />

                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <img src="/file/image/ggplay.png" alt="Google play" />
                        </a>
                    </div>
                </div>

            </div>

            <div className={styles.footer3}>
                &copy; {new Date().getFullYear()} Công ty của bạn. Bảo lưu mọi quyền.
            </div>
        </footer>
    );
};

export default Footer;
