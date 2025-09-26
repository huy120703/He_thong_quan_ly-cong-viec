import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Baocao.css";

function Baocao() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchPosition, setSearchPosition] = useState("");
  const [searchCreatedBy, setSearchCreatedBy] = useState("");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/reports");
      setReports(response.data || []);
      setFilteredReports(response.data || []);
      setError("");
    } catch (err) {
      console.error("Lỗi khi tải báo cáo:", err);
      setError("Không thể tải báo cáo. Kiểm tra kết nối API.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const filtered = reports.filter((report) => {
      const matchesName = report.reportName.toLowerCase().includes(searchName.toLowerCase());
      const matchesPosition = searchPosition === "" || report.position === searchPosition;
      const matchesCreatedBy = searchCreatedBy === "" || report.createdBy.toLowerCase().includes(searchCreatedBy.toLowerCase());
      return matchesName && matchesPosition && matchesCreatedBy;
    });
    setFilteredReports(filtered);
  };

  const handleReset = () => {
    setSearchName("");
    setSearchPosition("");
    setSearchCreatedBy("");
    setFilteredReports(reports);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa báo cáo này?")) {
      try {
        await axios.delete(`http://localhost:8080/api/reports/${id}`);
        const updatedReports = reports.filter((report) => report.id !== id);
        setReports(updatedReports);
        setFilteredReports(updatedReports);
      } catch (err) {
        console.error("Lỗi khi xóa báo cáo:", err);
        alert("Không thể xóa báo cáo. Kiểm tra kết nối API.");
      }
    }
  };

  return (
    <div className="baocao">
      <h2>Danh sách báo cáo</h2>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Tìm theo tên báo cáo..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
            <select
              value={searchPosition}
              onChange={(e) => setSearchPosition(e.target.value)}
            >
              <option value="">-- Chọn chức vụ --</option>
              <option value="Nhân viên">Nhân viên</option>
              <option value="Người giám sát">Người giám sát</option>
            </select>
            <input
              type="text"
              placeholder="Tìm theo người tạo..."
              value={searchCreatedBy}
              onChange={(e) => setSearchCreatedBy(e.target.value)}
            />
            <button onClick={handleSearch}>Tìm kiếm</button>
            <button onClick={handleReset}>Reset</button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Mã</th>
                <th>Tên báo cáo</th>
                <th>Ngày viết</th>
                <th>Người tạo</th>
                <th>Chức vụ</th>
                <th>Nội dung</th>
                <th>Dữ liệu phân tích</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.reportName}</td>
                  <td>{new Date(report.creationDate).toLocaleDateString()}</td>
                  <td>{report.createdBy}</td>
                  <td>{report.position}</td>
                  <td>{report.content}</td>
                  <td>{report.analysisData}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(report.id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default Baocao;
