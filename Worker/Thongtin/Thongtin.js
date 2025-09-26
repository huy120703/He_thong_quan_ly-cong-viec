import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Thongtin.css";

const PersonalInfo = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Lấy username từ localStorage (giả sử đã lưu khi đăng nhập)
    const username = JSON.parse(localStorage.getItem("userInfo"))?.username;

    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const response = await axios.get("http://localhost:8080/users");
                const allUsers = response.data;

                const matchedUser = allUsers.find((u) => u.username === username);
                if (matchedUser) {
                    setUser(matchedUser);
                } else {
                    setUser({
                        fullName: "Không tìm thấy",
                        role: "Không rõ"
                    });
                }
            } catch (error) {
                console.error("Lỗi khi tải thông tin người dùng:", error);
                setUser({
                    fullName: "Lỗi tải dữ liệu",
                    role: "Không xác định"
                });
            } finally {
                setLoading(false);
            }
        };

        if (username) {
            fetchUserInfo();
        } else {
            setUser({
                fullName: "Chưa đăng nhập",
                role: "Không xác định"
            });
            setLoading(false);
        }
    }, [username]);

    const translateRole = (role) => {
        const mapping = {
            Admin: "Quản trị viên",
            Staff: "Nhân viên",
            Manager: "Quản lý",
        };
        return mapping[role] || role;
    };

    return (
        <div className="personal-container">
            <h2 className="personal-title">Thông Tin Nhân Viên</h2>
            {loading ? (
                <p>Đang tải...</p>
            ) : (
                <div className="personal-info">
                    <p><strong>Họ và Tên:</strong> {user.fullName}</p>
                    <p><strong>Chức Vụ:</strong> {translateRole(user.role)}</p>
                </div>
            )}
        </div>
    );
};

export default PersonalInfo;
