import { FaSearch } from "react-icons/fa";
import React, { useEffect, useState } from "react"; // Import useEffect và useState
import styles from './Header.module.scss'; // Đường dẫn đúng tới file SCSS
import { IoPeopleOutline } from "react-icons/io5";
import { IoStorefrontOutline } from "react-icons/io5";
import { FaRocketchat } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";

function Header() {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000); // Cập nhật mỗi giây

        return () => clearInterval(timer); // Dọn dẹp timer khi component unmount
    }, []);
    return (

        <div className={styles.header}>
            <div className={styles.header1}>
                <img alt="MYWEB" className={styles.logo} />
                <div className={styles["box-search"]}>
                    <input
                        type="text"
                        placeholder="Tìm kiếm sản phẩm môn thể thao"
                        required
                        className={styles.searchInput} // Thêm class cho input
                    />
                    <FaSearch className={styles.searchIcon} />
                </div>

                <div className={styles.nav}>
                    <div className={styles.navItem}>
                        <a href="">
                            <IoPeopleOutline className={styles.icon} />
                            <div>Đăng nhập</div>
                        </a>
                    </div>
                    <div className={styles.navItem}>
                        <a href="">
                            <IoStorefrontOutline className={styles.icon} />
                            <div>Cửa hàng</div>
                        </a>
                    </div>
                    <div className={styles.navItem}>
                        <a href="">
                            <FaRocketchat className={styles.icon} />
                            <div>Hỗ trợ</div>
                        </a>
                    </div>
                    <div className={styles.navItem}>
                        <a href="">
                            <FaCartPlus className={styles.icon} />
                            <div>Giỏ hàng</div>
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.header2}>
                <div>
                    <div className={styles.header2item}>
                        Môn Thể Thao
                    </div>
                </div>
                <div>
                    <div className={styles.header2item}>
                        Nam
                    </div>
                </div>
                <div>
                    <div className={styles.header2item}>
                        Nữ
                    </div>
                </div>
                <div>
                    <div className={styles.header2item}>
                        Trẻ em
                    </div>
                </div>
                <div>
                    <div className={styles.header2item}>
                        Phụ kiện thể thao
                    </div>
                </div>
                <div>
                    <div className={styles.header2item}>
                        Sale
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
