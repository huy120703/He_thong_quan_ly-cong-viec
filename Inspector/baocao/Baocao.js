import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Baocao.css";

function Baocao() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editReport, setEditReport] = useState(null);
  const [searchName, setSearchName] = useState("");
  const [searchPosition, setSearchPosition] = useState("");
  const [searchCreatedBy, setSearchCreatedBy] = useState(""); // Tìm kiếm theo người tạo

  const [newReport, setNewReport] = useState({
    reportName: "",
    creationDate: "",
    createdBy: "",
    position: "",
    content: "",
    analysisData: "",
  });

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

  const handleAddReport = () => {
    setEditReport(null);
    setNewReport({
      reportName: "",
      creationDate: new Date().toISOString().split("T")[0],
      createdBy: "",
      position: "",
      content: "",
      analysisData: "",
    });
    setShowModal(true);
  };

  const handleSaveReport = async () => {
    if (!newReport.reportName || !newReport.createdBy) {
      alert("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    try {
      const reportToSend = {
        ...newReport,
        creationDate: new Date(newReport.creationDate),
      };

      const response = await axios.post("http://localhost:8080/api/reports", reportToSend);
      const updatedList = [...reports, response.data];
      setReports(updatedList);
      setFilteredReports(updatedList);
      setShowModal(false);
    } catch (err) {
      console.error("Lỗi khi thêm báo cáo:", err);
      alert("Không thể thêm báo cáo.");
    }
  };

  

  const handleUpdateReport = async () => {
    if (!newReport.reportName || !newReport.createdBy) {
      alert("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    try {
      const updatedReport = {
        ...editReport,
        ...newReport,
        creationDate: new Date(newReport.creationDate),
      };

      const response = await axios.put(
        `http://localhost:8080/api/reports/${editReport.id}`,
        updatedReport
      );

      const updatedList = reports.map((r) => (r.id === editReport.id ? response.data : r));
      setReports(updatedList);
      setFilteredReports(updatedList);
      setShowModal(false);
      setEditReport(null);
    } catch (err) {
      console.error("Lỗi khi sửa báo cáo:", err);
      alert("Không thể sửa báo cáo.");
    }
  };

  

  const closeModal = () => {
    setShowModal(false);
    setEditReport(null);
  };

  const handleSearch = () => {
    const filtered = reports.filter((report) => {
      const matchesName = report.reportName.toLowerCase().includes(searchName.toLowerCase());
      const matchesPosition = searchPosition === "" || report.position === searchPosition;
      const matchesCreatedBy = searchCreatedBy === "" || report.createdBy.toLowerCase().includes(searchCreatedBy.toLowerCase()); // Tìm kiếm theo người tạo
      return matchesName && matchesPosition && matchesCreatedBy;
    });
    setFilteredReports(filtered);
  };

  const handleReset = () => {
    setSearchName("");
    setSearchPosition("");
    setSearchCreatedBy(""); // Reset người tạo
    setFilteredReports(reports);
  };

  return (
    <div className="baocao">
      <h2>Danh sách báo cáo</h2>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="actions">
            <button className="add-button" onClick={handleAddReport}>＋ Thêm báo cáo</button>
          </div>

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
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editReport ? "Sửa báo cáo" : "Thêm báo cáo"}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                editReport ? handleUpdateReport() : handleSaveReport();
              }}
            >
              <div>
                <label htmlFor="reportName">Tên báo cáo</label>
                <input
                  type="text"
                  id="reportName"
                  value={newReport.reportName}
                  onChange={(e) => setNewReport({ ...newReport, reportName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="creationDate">Ngày viết</label>
                <input
                  type="date"
                  id="creationDate"
                  value={newReport.creationDate}
                  onChange={(e) => setNewReport({ ...newReport, creationDate: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="createdBy">Người tạo</label>
                <input
                  type="text"
                  id="createdBy"
                  value={newReport.createdBy}
                  onChange={(e) => setNewReport({ ...newReport, createdBy: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="position">Chức vụ</label>
                <select
                  id="position"
                  value={newReport.position}
                  onChange={(e) => setNewReport({ ...newReport, position: e.target.value })}
                >
                  <option value="">-- Chọn chức vụ --</option>
                  <option value="Nhân viên">Nhân viên</option>
                  <option value="Người giám sát">Người giám sát</option>
                </select>
              </div>
              <div>
                <label htmlFor="content">Nội dung</label>
                <textarea
                  id="content"
                  value={newReport.content}
                  onChange={(e) => setNewReport({ ...newReport, content: e.target.value })}
                ></textarea>
              </div>
              <div>
                <label htmlFor="analysisData">Dữ liệu phân tích</label>
                <textarea
                  id="analysisData"
                  value={newReport.analysisData}
                  onChange={(e) => setNewReport({ ...newReport, analysisData: e.target.value })}
                ></textarea>
              </div>
              <div className="action-buttons">
                <button type="submit" className="save-btn">
                  {editReport ? "Cập nhật" : "Lưu"}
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

export default Baocao;
