// EditUserModal.js
import React, { useState } from "react";
import axios from "axios";
import "./EditUserModal.css"; // Bạn có thể dùng file CSS tương tự AddUserModal.css hoặc tạo mới

function EditUserModal({ user, onClose, onUserUpdated }) {
  // Khởi tạo state với thông tin người dùng hiện tại
  const [fullName, setFullName] = useState(user.fullName);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState(user.password);
  const [role, setRole] = useState(user.role);
  const [workGroup, setWorkGroup] = useState(user.workGroup || "");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // (Tùy chọn) Bạn có thể thêm các kiểm tra validate tương tự như form thêm

    const updatedUser = {
      fullName,
      username,
      email,
      password,
      role,
      workGroup: workGroup ? parseInt(workGroup, 10) : null,
    };

    try {
      // Gửi PUT request đến API với id của người dùng cần cập nhật
      await axios.put(`http://localhost:8080/users/${user.id}`, updatedUser);
      // Sau khi cập nhật thành công, gọi callback để cập nhật danh sách
      onUserUpdated();
      onClose();
    } catch (err) {
      console.error("Lỗi khi cập nhật người dùng:", err);
      setError("Có lỗi xảy ra, vui lòng thử lại.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Sửa Tài Khoản</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ tên:</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Tài khoản:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Chỉ chứa chữ và số"
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Phải chứa ít nhất 1 chữ và 1 số"
            />
          </div>
          <div className="form-group">
            <label>Vai trò:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Inspector">Inspector</option>
              <option value="Worker">Worker</option>
            </select>
          </div>
         
          <div className="form-actions">
            <button type="submit">Lưu</button>
            <button type="button" onClick={onClose}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUserModal;
