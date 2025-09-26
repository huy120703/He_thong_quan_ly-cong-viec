// src/Manager/lands/LandManagement.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./LandManagement.css";
import AddLandModal from "./AddLandModal";
import EditLandModal from "./EditLandModal";

function LandManagement() {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editLand, setEditLand] = useState(null);

  const [searchLocation, setSearchLocation] = useState("");
  const [searchArea, setSearchArea] = useState("");
  const [filters, setFilters] = useState({ location: "", area: "" });

  const landsPerPage = 4;
  const [areaMapping, setAreaMapping] = useState({});
  const [userMapping, setUserMapping] = useState({});

  const statusMapping = {
    "Unused": "Chưa sử dụng",
    "In use": "Đang sử dụng",
    "Needs inspection": "Cần kiểm tra",
  };

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/lands");
      if (Array.isArray(response.data)) {
        setLands(response.data);
      } else {
        throw new Error("API trả về dữ liệu không hợp lệ.");
      }
    } catch (err) {
      console.error("Lỗi khi lấy danh sách đất:", err);
      setError("Không thể tải dữ liệu đất. Hãy kiểm tra API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchMappings = async () => {
      try {
        const areasResponse = await axios.get("http://localhost:8080/api/areas");
        if (Array.isArray(areasResponse.data)) {
          const mapping = {};
          areasResponse.data.forEach((area) => {
            mapping[area.id] = area.name;
          });
          setAreaMapping(mapping);
        }
      } catch (err) {
        console.error("Lỗi khi lấy danh sách khu vực:", err);
      }

      try {
        const ownersResponse = await axios.get("http://localhost:8080/owners");
        if (Array.isArray(ownersResponse.data)) {
          const mapping = {};
          ownersResponse.data.forEach((owner) => {
            mapping[owner.id] = owner.fullName;
          });
          setUserMapping(mapping);
        }
      } catch (err) {
        console.error("Lỗi khi lấy danh sách chủ sở hữu:", err);
      }
    };

    fetchMappings();
  }, []);

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm("Bạn có chắc chắn muốn xóa lô đất này?");
    if (!isConfirmed) return;

    try {
      await axios.delete(`http://localhost:8080/api/lands/${id}`);
      setLands(lands.filter((land) => land.id !== id));
    } catch (err) {
      console.error("Lỗi khi xoá lô đất:", err);
      alert("Không thể xoá lô đất.");
    }
  };

  const handleEdit = (land) => {
    setEditLand(land);
  };

  // Lọc dữ liệu
  const filteredLands = lands.filter((land) => {
    const location = (land.location || "").toLowerCase();
    const areaName = (areaMapping[land.areaId] || "").toLowerCase();
    return (
      location.includes(filters.location.toLowerCase()) &&
      areaName.includes(filters.area.toLowerCase())
    );
  });

  // Phân trang
  const indexOfLastLand = currentPage * landsPerPage;
  const indexOfFirstLand = indexOfLastLand - landsPerPage;
  const currentLands = filteredLands.slice(indexOfFirstLand, indexOfLastLand);
  const totalPages = Math.ceil(filteredLands.length / landsPerPage);

  const handleSearch = () => {
    setFilters({
      location: searchLocation,
      area: searchArea,
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchLocation("");
    setSearchArea("");
    setFilters({ location: "", area: "" });
    setCurrentPage(1);
  };

  return (
    <div className="land-management">
      <div className="header-section">
        <h2>Quản lý lô đất</h2>
        <button className="add-land-button" onClick={() => setShowAddModal(true)}>
          <span className="plus-icon">+</span> Thêm mới
        </button>
      </div>

      {/* Thanh tìm kiếm */}
      <div className="filter-section">
        <input
           type="text"
           placeholder="Tìm theo khu vực"
           value={searchArea}
           onChange={(e) => setSearchArea(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tìm theo tên lô đất"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>Tìm kiếm</button>
        <button className="reset-button" onClick={handleReset}>Đặt lại</button>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loader"></div>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <div className="table-container">
          <table className="land-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Khu vực</th>
                <th>Chủ sở hữu</th>
                <th>Diện tích</th>
                <th>Tên lô đất</th>
                <th>Trạng thái</th>
                <th>Loại đất</th>
                <th>Hình ảnh</th>
                <th>Mô tả</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {currentLands.map((land) => (
                <tr key={land.id}>
                  <td>{land.id}</td>
                  <td>{areaMapping[land.areaId] || land.areaId}</td>
                  <td>{userMapping[land.ownerId] || "Chưa xác định"}</td>
                  <td>{land.area}</td>
                  <td>{land.location}</td>
                  <td>{statusMapping[land.status] || land.status}</td>
                  <td>{land.landType}</td>
                  <td>
                    {land.image ? (
                      <img
                        src={`data:image/jpeg;base64,${land.image}`}
                        alt="Land"
                        style={{ width: "100px", height: "auto" }}
                      />
                    ) : (
                      "Không có hình"
                    )}
                  </td>
                  <td>{land.description}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-button" onClick={() => handleEdit(land)}>✏️</button>
                      <button className="delete-button" onClick={() => handleDelete(land.id)}>🗑️</button>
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

      {showAddModal && (
        <AddLandModal onClose={() => setShowAddModal(false)} onLandAdded={fetchLands} />
      )}

      {editLand && (
        <EditLandModal land={editLand} onClose={() => setEditLand(null)} onLandUpdated={fetchLands} />
      )}
    </div>
  );
}

export default LandManagement;
