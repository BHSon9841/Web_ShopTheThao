import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import styles from './Address.module.scss';
import Header from '../../../common/Header';
import Nav from '../../../common/nav/Nav';

function Address() {
    const navigate = useNavigate(); // Tạo instance của useNavigate

    const handleAddAddressClick = () => {
        navigate('/account/address/add'); // Điều hướng đến trang thêm địa chỉ
    };

    return (
        <div>
            {/* Header */}
            <div className={styles.header}>
                <Header />
            </div>

            {/* Content */}
            <div className={styles.content1}>
                {/* Navigation */}
                <div className={styles.nav}>
                    <Nav />
                </div>

                {/* Main Content */}
                <div className={styles.content2}>
                    <div className={styles.content11}>Quản lý địa chỉ</div>
                    {/* Nút thêm địa chỉ */}
                    <button
                        className={styles.addButton}
                        onClick={handleAddAddressClick} // Gọi hàm khi nhấn nút
                    >
                        Thêm địa chỉ
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Address;
