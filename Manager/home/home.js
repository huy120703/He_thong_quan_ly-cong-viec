import React, { useState } from "react";
import "./home.css";
import UserManagement from "../nguoidung/UserManagement";    // Component quản lý người dùng
import AreaManagement from "../khuvuc/AreaManagement";      // Component quản lý khu vực
import LandManagement from "../lodat/LandManagement";      // Component quản lý đất
import OwnerManagement from "../chusohuu/OwnerManagement";   // Component quản lý chủ sở hữu
import JobManagement from "../congviec/JobManagement"
import Kieucongviec from "../kieucongviec/Kieucongviec";
import Baocao from "../baocao/Baocao";
import Thongke from "../thongke/Thongke"
function ManagerDashboard() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleMenuClick = (menuKey) => {
    if (menuKey === "logout") {
      window.location.href = "http://localhost:3000/";
      return;
    } 
    setActiveMenu(menuKey);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const menuItems = [
    { key: "areas", label: "Quản lý khu vực", icon: "🌍" },
    { key: "lands", label: "Quản lý lô đất", icon: "🗺️" },
    { key: "profile", label: "Quản lý chủ sở hữu", icon: "👤" },
    { key: "users", label: "Quản lý nhân viên", icon: "👥" },
    { key: "typejobs", label: "Quản lý kiểu công việc", icon: "🛠️" },
    { key: "jobs", label: "Quản lý công việc", icon: "🛠️" },
    { key: "reports", label: "Quản lý báo cáo", icon: "📖" },
    { key: "statistical", label: "Thống kê", icon: "📊"}
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className={`dashboard-sidebar ${isSidebarCollapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <button className="collapse-button" onClick={toggleSidebar}>
            {isSidebarCollapsed ? "➡️" : "⬅️"}
          </button>
          {!isSidebarCollapsed && <h2>Quản lý</h2>}
          <div className="header-divider"></div>
        </div>
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.key}>
              <button
                className={`menu-button ${activeMenu === item.key ? "active" : ""}`}
                onClick={() => handleMenuClick(item.key)}
              >
                <span className="menu-icon">{item.icon}</span>
                {!isSidebarCollapsed && <span className="menu-label">{item.label}</span>}
              </button>
            </li>
          ))}
          <li className="logout-item">
            <button
              className="menu-button logout-button"
              onClick={() => handleMenuClick("logout")}
            >
              <span className="menu-icon">🚪</span>
              {!isSidebarCollapsed && <span className="menu-label">Đăng xuất</span>}
            </button>
          </li>
        </ul>
      </div>

      {/* Content */}
      <div className="content">
        {activeMenu === "users" ? (
          <UserManagement />
        ) : activeMenu === "areas" ? (
          <AreaManagement />
        ) : activeMenu === "lands" ? (
          <LandManagement />
        ) : activeMenu === "profile" ? (
          <OwnerManagement />
        ) : activeMenu === "typejobs" ? (
          <Kieucongviec />
        ) : activeMenu === "jobs" ? (
          <JobManagement />
        ): activeMenu === "reports" ? (
          <Baocao />
        ): activeMenu === "statistical" ? (
          <Thongke />
        ): activeMenu ? (
          <div className="content-box">
            <h2>{menuItems.find((item) => item.key === activeMenu)?.label}</h2>
            <p>
              Đây là nội dung của {menuItems.find((item) => item.key === activeMenu)?.label}.
            </p>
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

export default ManagerDashboard;
