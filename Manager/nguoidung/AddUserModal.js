// AddUserModal.js
import { useState } from "react";
import axios from "axios";
import "./AddUserModal.css";

function AddUserModal({ onClose, onUserAdded }) {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Worker");
  const [workGroup, setWorkGroup] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate username: chỉ cho phép chữ và số, không có khoảng trắng hay dấu đặc biệt
    const usernameRegex = /^[A-Za-z0-9]+$/;
    if (!usernameRegex.test(username)) {
      setError("Tài khoản chỉ được chứa chữ cái và số, không có khoảng trắng hay dấu đặc biệt.");
      return;
    }

    // Validate password: phải có ít nhất 1 chữ cái và 1 số
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).+$/;
    if (!passwordRegex.test(password)) {
      setError("Mật khẩu phải chứa ít nhất một chữ cái và một số.");
      return;
    }

    // Validate email: đảm bảo có ký tự '@'
    if (!email.includes("@")) {
      setError("Email phải chứa ký tự '@'.");
      return;
    }

    const newUser = {
      fullName,
      username,
      email,
      password,
      role,
      workGroup: workGroup ? parseInt(workGroup, 10) : null,
    };

    try {
      await axios.post("http://localhost:8080/users", newUser);
      // Sau khi thêm thành công, cập nhật danh sách và đóng modal
      onUserAdded();
      onClose();
    } catch (error) {
      console.error("Lỗi khi thêm người dùng:", error);
      setError("Có lỗi xảy ra, vui lòng thử lại.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Thêm Người Dùng Mới</h2>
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
              placeholder="Chỉ chữ và số, không khoảng trắng"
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
              placeholder="Phải có ít nhất 1 chữ và 1 số"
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
            <button type="submit">Thêm</button>
            <button type="button" onClick={onClose}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;
