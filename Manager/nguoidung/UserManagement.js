import React, { useState, useEffect } from "react";
import axios from "axios";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";
import "./UserManagement.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [searchName, setSearchName] = useState("");
  const [searchRole, setSearchRole] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ name: "", role: "" });
  const usersPerPage = 9;

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/users");
      if (Array.isArray(response.data)) {
        setUsers(response.data);
      } else {
        throw new Error("API trả về dữ liệu không hợp lệ.");
      }
    } catch (err) {
      console.error("Lỗi khi lấy danh sách người dùng:", err);
      setError("Không thể tải dữ liệu người dùng. Hãy kiểm tra API.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn xoá nhân viên này không?");
    if (!confirmed) return;

    try {
      await axios.delete(`http://localhost:8080/users/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.error("Lỗi khi xoá người dùng:", err);
      alert("Không thể xoá người dùng.");
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
  };

  const handleAdd = () => {
    setShowAddForm(true);
  };

  const applySearch = () => {
    setAppliedFilters({
      name: searchName,
      role: searchRole,
    });
    setCurrentPage(1);
  };

  const resetSearch = () => {
    setSearchName("");
    setSearchRole("");
    setAppliedFilters({ name: "", role: "" });
    setCurrentPage(1);
  };

  const translateRole = (role) => {
    const mapping = {
      Admin: "Quản trị viên",
      Staff: "Nhân viên",
      Manager: "Quản lý",
    };
    return mapping[role] || role;
  };

  const filteredUsers = users
    .filter((user) => user.role !== "Manager")
    .filter((user) => {
      const matchName = user.fullName.toLowerCase().includes(appliedFilters.name.toLowerCase());
      const matchRole = user.role.toLowerCase().includes(appliedFilters.role.toLowerCase());
      return matchName && matchRole;
    });

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="user-management">
      <div className="header-section">
        <h2>Quản lý người dùng</h2>
        <button className="add-user-button" onClick={handleAdd}>
          <span className="plus-icon">+</span>
          Thêm mới
        </button>
      </div>

      {/* Tìm kiếm */}
      <div className="filter-section">
        <input
          type="text"
          placeholder="Tìm theo họ tên..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="search-input"
        />
        <input
          type="text"
          placeholder="Tìm theo chức vụ..."
          value={searchRole}
          onChange={(e) => setSearchRole(e.target.value)}
          className="search-input"
        />
        <button className="search-button" onClick={applySearch}>🔍 Tìm</button>
        <button className="reset-button" onClick={resetSearch}>↺ Reset</button>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loader"></div>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Họ tên</th>
                <th>Tài khoản</th>
                <th>Email</th>
                <th>Chức vụ</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.fullName}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="role-badge">{translateRole(user.role)}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-button" onClick={() => handleEdit(user)}>
                        ✏️
                      </button>
                      <button className="delete-button" onClick={() => handleDelete(user.id)}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={currentPage === index + 1 ? "active" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {showAddForm && (
        <AddUserModal
          onClose={() => setShowAddForm(false)}
          onUserAdded={fetchUsers}
        />
      )}

      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onUserUpdated={fetchUsers}
        />
      )}
    </div>
  );
}

export default UserManagement;
