import React from "react";
import styles from "./Nav.module.scss";
import { IoIosPerson } from "react-icons/io";
import { FaAddressBook } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { MdOutlinePointOfSale } from "react-icons/md";

function Nav({ customerId }) {
    const menuItems = [
        { href: "/account", label: "Tài khoản", icon: <IoIosPerson className={styles.icon} /> },
        { href: "/account/address", label: "Địa chỉ của tôi", icon: <FaAddressBook className={styles.icon} /> },
        { href: "/account/history", label: "Lịch sử mua hàng", icon: <FaHistory className={styles.icon} /> },
        { href: "/account/point", label: "Điểm tích lũy", icon: <MdOutlinePointOfSale className={styles.icon} /> },
    ];

    return (
        <div className={styles.sidebar}>
            <div className={styles.content1}>
                <div className={styles.content11}>
                    <p className={styles.item1}>Cập nhật thông tin</p>
                    <p className={styles.item2}>Mã Khách Hàng: {customerId}</p>
                </div>
            </div>
            <div className={styles.content2}>
                <ul>
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <a href={item.href}>
                                {item.icon}
                                <div>{item.label}</div>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={styles.content3}>
                <button className={styles.logoutButton}>Đăng xuất</button>
            </div>
        </div>
    );
}

export default Nav;
