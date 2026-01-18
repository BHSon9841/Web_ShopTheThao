import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import styles from './Add.module.scss';
import Header from '../../../../common/Header';
import Nav from '../../../../common/nav/Nav';

function Add() {
    const navigate = useNavigate(); // Tạo một instance của useNavigate

    const handleBackButtonClick = () => {
        navigate('/account/address'); // Chuyển hướng về trang /account/address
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
                    <div className={styles.content11}>
                        <div className={styles.content111}>Thêm địa chỉ</div>
                        <button onClick={handleBackButtonClick}>Quay lại trang quản lý địa chỉ</button>
                    </div>

                    <form className={styles.addressForm}>
                        <div className={styles.formGroup}>
                            <label htmlFor="country">Quốc gia:</label>
                            <input type="text" id="country" name="country" placeholder="Nhập quốc gia" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="city">Thành phố:</label>
                            <input type="text" id="city" name="city" placeholder="Nhập thành phố" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="district">Huyện:</label>
                            <input type="text" id="district" name="district" placeholder="Nhập huyện" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="ward">Xã:</label>
                            <input type="text" id="ward" name="ward" placeholder="Nhập xã" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="houseNumber">Số nhà:</label>
                            <input type="text" id="houseNumber" name="houseNumber" placeholder="Nhập số nhà" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="phone">Số điện thoại:</label>
                            <input type="tel" id="phone" name="phone" placeholder="Nhập số điện thoại" />
                        </div>

                        <button type="submit" className={styles.submitButton}>Lưu địa chỉ</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Add;
