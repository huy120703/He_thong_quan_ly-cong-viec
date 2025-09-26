import React, { useState, useEffect } from "react";
import axios from "axios";
import AddOwnerModal from "./AddOwnerModal";
import EditOwnerModal from "./EditOwnerModal";
import "./OwnerManagement.css";

function OwnerManagement() {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editOwner, setEditOwner] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const ownersPerPage = 7;

  useEffect(() => {
    fetchOwners();
  }, []);

  useEffect(() => {
    setCurrentPage(1); // Reset trang khi tìm kiếm thay đổi
  }, [searchTerm]);

  const fetchOwners = async () => {
    try {
      const response = await axios.get("http://localhost:8080/owners");
      if (Array.isArray(response.data)) {
        setOwners(response.data);
      } else {
        throw new Error("API trả về dữ liệu không hợp lệ.");
      }
    } catch (err) {
      console.error("Lỗi khi lấy danh sách chủ sở hữu:", err);
      setError("Không thể tải dữ liệu chủ sở hữu. Hãy kiểm tra API.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (owner) => {
    setEditOwner(owner);
  };

  const handleAdd = () => {
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa chủ sở hữu này?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/owners/${id}`);
      setOwners((prev) => prev.filter((owner) => owner.id !== id));
    } catch (err) {
      alert("Xóa không thành công. Vui lòng thử lại.");
    }
  };

  // Lọc theo họ tên
  const filteredOwners = owners.filter((owner) =>
    owner.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Phân trang
  const indexOfLastOwner = currentPage * ownersPerPage;
  const indexOfFirstOwner = indexOfLastOwner - ownersPerPage;
  const currentOwners = filteredOwners.slice(indexOfFirstOwner, indexOfLastOwner);
  const totalPages = Math.ceil(filteredOwners.length / ownersPerPage);

  const convertTransactionStatus = (status) => {
    if (status === "Owned") return "Sở hữu";
    if (status === "Transferred") return "Chuyển giao";
    return status;
  };

  return (
    <div className="owner-management">
      <div className="header-section">
        <h2>Quản lý chủ sở hữu</h2>
        <div className="action-group">
          <input
            type="text"
            className="search-input"
            placeholder="Tìm theo họ tên..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="reset-button" onClick={() => setSearchTerm("")}>
            Xoá tìm kiếm
          </button>
          <button className="add-owner-button" onClick={handleAdd}>
            <span className="plus-icon">+</span>
            Thêm mới
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loader"></div>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <div className="table-container">
          <table className="owner-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Họ và tên</th>
                <th>Liên hệ</th>
                <th>Địa chỉ</th>
                <th>Trạng thái giao dịch</th>
                <th>Lịch sử thay đổi</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {currentOwners.map((owner) => (
                <tr key={owner.id}>
                  <td>{owner.id}</td>
                  <td>{owner.fullName}</td>
                  <td>{owner.contact}</td>
                  <td>{owner.address}</td>
                  <td>{convertTransactionStatus(owner.transactionStatus)}</td>
                  <td>{owner.changeHistory}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(owner)}
                      >
                        ✏️
                      </button>
                      <button
                        className="edit-button"
                        style={{ backgroundColor: "#e74c3c" }}
                        onClick={() => handleDelete(owner.id)}
                      >
                        ❌
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentOwners.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center" }}>
                    Không tìm thấy chủ sở hữu nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Phân trang */}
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
        <AddOwnerModal
          onClose={() => setShowAddForm(false)}
          onOwnerAdded={fetchOwners}
        />
      )}

      {editOwner && (
        <EditOwnerModal
          owner={editOwner}
          onClose={() => setEditOwner(null)}
          onOwnerUpdated={fetchOwners}
        />
      )}
    </div>
  );
}

export default OwnerManagement;
