import React, { useState } from 'react';
import './home.css';
import Nhanviec from "../congviec/JobManagement";
import Baocao from "../baocao/Baocao";
import Thongtin from "../Thongtin/Thongtin"
function InspectorDashboard() {
  const [activeMenu, setActiveMenu] = useState(null);


  const handleMenuClick = (menuKey) => {
    if (menuKey === 'logout') {
      window.location.href = 'http://localhost:3000/'; // Chuyển hướng về trang chủ
      return;
    }
    setActiveMenu(menuKey);
  };
  const menuItems = [
    { key: 'tasks', label: 'Danh sách công việc', icon: '🛠️' },
    { key: 'progress', label: 'Hiển thị báo cáo', icon: '📖' },
    { key: 'profile', label: 'Thông tin bản thân', icon: '👤' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h2>Thanh tra</h2>
          <div className="header-divider"></div>
        </div>
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.key}>
              <button
                className={`menu-button ${activeMenu === item.key ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.key)}
              >
                <span className="menu-icon">{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
          <li className="logout-item">
            <button className="menu-button logout-button" onClick={() => handleMenuClick('logout')}>
              <span className="menu-icon">🚪</span>
              Đăng xuất
            </button>
          </li>
        </ul>
      </div>
      {/* Content */}
      <div className="content">
        {activeMenu === "tasks" ? (
          <Nhanviec />
        ):activeMenu === "progress" ? (
          <Baocao />
        ):activeMenu === "profile" ? (
          <Thongtin />
        ):activeMenu ? (
          <div className="content-box">
            <h2>{menuItems.find((item) => item.key === activeMenu)?.label}</h2>
            <p>Đây là nội dung của {menuItems.find((item) => item.key === activeMenu)?.label}.</p>
          </div>
        ) : (
          <div className="content-box">
            <h2>Chọn một mục để quản lý</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default InspectorDashboard;
