import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Account.module.scss';
import Header from '../../common/Header';
import Nav from '../../common/nav/Nav';

// Hàm định dạng ngày từ yyyy-mm-dd sang dd/mm/yyyy
const formatDate = (dateString) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
};

// Hàm chuyển ngày từ dd/mm/yyyy về yyyy-mm-dd để lưu trữ
const parseDate = (dateString) => {
    const [day, month, year] = dateString.split('/');
    return `${year}-${month}-${day}`;
};

function Account() {
    const navigate = useNavigate();

    const initialUserData = {
        name: 'Nguyễn Văn A',
        dateOfBirth: '1990-01-01', // Lưu trữ dưới dạng yyyy-mm-dd
        phone: '0123456789',
        gender: 'Nam',
        email: 'nguyenvana@example.com',
    };

    const [userData, setUserData] = useState(initialUserData);
    const [editingField, setEditingField] = useState(null);
    const [tempValue, setTempValue] = useState('');

    const handleEditClick = (field, currentValue) => {
        setEditingField(field);
        setTempValue(field === 'dateOfBirth' ? formatDate(currentValue) : currentValue);
    };

    const handleSaveClick = () => {
        setUserData((prevData) => ({
            ...prevData,
            [editingField]: editingField === 'dateOfBirth' ? parseDate(tempValue) : tempValue,
        }));
        setEditingField(null);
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
                    <div className={styles.userInfo}>
                        <h2>Thông tin cá nhân</h2>
                        <div className={styles.userDetails}>
                            {Object.entries(userData).map(([key, value]) => (
                                <div key={key} className={styles.detailItem}>
                                    {editingField === key ? (
                                        <>
                                            {key === 'dateOfBirth' ? (
                                                <input
                                                    type="text"
                                                    value={tempValue}
                                                    onChange={(e) => setTempValue(e.target.value)}
                                                    placeholder="dd/mm/yyyy"
                                                    className={styles.inputField}
                                                />
                                            ) : key === 'gender' ? (
                                                <select
                                                    value={tempValue}
                                                    onChange={(e) => setTempValue(e.target.value)}
                                                    className={styles.inputField}
                                                >
                                                    <option value="Nam">Nam</option>
                                                    <option value="Nữ">Nữ</option>
                                                </select>
                                            ) : (
                                                <input
                                                    type="text"
                                                    value={tempValue}
                                                    onChange={(e) => setTempValue(e.target.value)}
                                                    className={styles.inputField}
                                                />
                                            )}
                                            <button className={styles.saveButton} onClick={handleSaveClick}>
                                                Xác nhận
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <p>
                                                <strong>
                                                    {key === 'name' && 'Họ và tên:'}
                                                    {key === 'dateOfBirth' && 'Ngày sinh:'}
                                                    {key === 'phone' && 'Số điện thoại:'}
                                                    {key === 'gender' && 'Giới tính:'}
                                                    {key === 'email' && 'Email:'}
                                                </strong>{' '}
                                                {key === 'dateOfBirth' ? formatDate(value) : value}
                                            </p>
                                            <button
                                                className={styles.editButton}
                                                onClick={() => handleEditClick(key, value)}
                                            >
                                                Chỉnh sửa
                                            </button>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Account;
