import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Kieucongviec.css";

function Kieucongviec() {
  const [jobTypes, setJobTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editJobType, setEditJobType] = useState(null);
  const [newJobType, setNewJobType] = useState({
    name: "",
    description: "",
  });
  const [searchKeyword, setSearchKeyword] = useState(""); // từ khóa nhập
  const [searchTerm, setSearchTerm] = useState(""); // từ khóa dùng để lọc

  useEffect(() => {
    fetchJobTypes();
  }, []);

  const fetchJobTypes = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/jobtypes");
      setJobTypes(response.data || []);
      setError("");
    } catch (err) {
      console.error("Lỗi khi tải kiểu công việc:", err);
      setError("Không thể tải kiểu công việc. Kiểm tra kết nối API.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddJobType = () => {
    setEditJobType(null);
    setNewJobType({ name: "", description: "" });
    setShowModal(true);
  };

  const handleSaveJobType = async () => {
    if (!newJobType.name || !newJobType.description) {
      alert("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/jobtypes", newJobType);
      setJobTypes([...jobTypes, response.data]);
      setShowModal(false);
    } catch (err) {
      console.error("Lỗi khi thêm kiểu công việc:", err);
      alert("Không thể thêm kiểu công việc.");
    }
  };

  const handleEditJobType = (jobType) => {
    setEditJobType(jobType);
    setNewJobType({
      name: jobType.name,
      description: jobType.description,
    });
    setShowModal(true);
  };

  const handleUpdateJobType = async () => {
    if (!newJobType.name || !newJobType.description) {
      alert("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    try {
      const updatedJobType = { ...editJobType, ...newJobType };
      const response = await axios.put(
        `http://localhost:8080/api/jobtypes/${editJobType.id}`,
        updatedJobType
      );
      setJobTypes(jobTypes.map((type) => (type.id === editJobType.id ? response.data : type)));
      setShowModal(false);
      setEditJobType(null);
    } catch (err) {
      console.error("Lỗi khi sửa kiểu công việc:", err);
      alert("Không thể sửa kiểu công việc.");
    }
  };

  const handleDeleteJobType = async (jobTypeId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa kiểu công việc này?")) {
      try {
        await axios.delete(`http://localhost:8080/api/jobtypes/${jobTypeId}`);
        setJobTypes(jobTypes.filter((type) => type.id !== jobTypeId));
      } catch (err) {
        console.error("Lỗi khi xóa kiểu công việc:", err);
        alert("Không thể xóa kiểu công việc.");
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditJobType(null);
  };

  // Lọc danh sách theo từ khóa tìm kiếm
  const filteredJobTypes = jobTypes.filter((type) =>
    type.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = () => {
    setSearchTerm(searchKeyword);
  };

  const handleResetSearch = () => {
    setSearchKeyword("");
    setSearchTerm("");
  };

  return (
    <div className="kieu-cong-viec">
      <h2>Danh sách kiểu công việc</h2>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="actions">
            <input
              type="text"
              placeholder="Tìm tên kiểu công việc..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="search-input"
            />
            <button onClick={handleSearch} className="search-btn">
              Tìm
            </button>
            <button onClick={handleResetSearch} className="reset-btn">
              Reset
            </button>
            <button className="add-button" onClick={handleAddJobType}>
              ＋ Thêm kiểu công việc
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Mã</th>
                <th>Tên kiểu công việc</th>
                <th>Mô tả</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobTypes.map((type) => (
                <tr key={type.id}>
                  <td>{type.id}</td>
                  <td>{type.name}</td>
                  <td>{type.description}</td>
                  <td>
                    <button onClick={() => handleEditJobType(type)}>Sửa</button>
                    <button onClick={() => handleDeleteJobType(type.id)}>Xóa</button>
                  </td>
                </tr>
              ))}
              {filteredJobTypes.length === 0 && (
                <tr>
                  <td colSpan="4">Không tìm thấy kiểu công việc phù hợp.</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editJobType ? "Sửa kiểu công việc" : "Thêm kiểu công việc"}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                editJobType ? handleUpdateJobType() : handleSaveJobType();
              }}
            >
              <div>
                <label htmlFor="name">Tên kiểu công việc</label>
                <input
                  type="text"
                  id="name"
                  value={newJobType.name}
                  onChange={(e) => setNewJobType({ ...newJobType, name: e.target.value })}
                  placeholder="Nhập tên kiểu công việc"
                  required
                />
              </div>
              <div>
                <label htmlFor="description">Mô tả</label>
                <textarea
                  id="description"
                  value={newJobType.description}
                  onChange={(e) => setNewJobType({ ...newJobType, description: e.target.value })}
                  placeholder="Nhập mô tả"
                  required
                ></textarea>
              </div>
              <div className="action-buttons">
                <button type="submit" className="save-btn">
                  {editJobType ? "Cập nhật" : "Lưu"}
                </button>
                <button type="button" className="cancel-btn" onClick={closeModal}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Kieucongviec;
