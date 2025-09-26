import React, { useState } from 'react';
import axios from 'axios';
import './Thembaocao.css';

const AddReportModal = ({ onClose, onSuccess }) => {
  const [reportName, setReportName] = useState('');
  const [creationDate, setCreationDate] = useState(new Date().toISOString().split("T")[0]);
  const [createdBy, setCreatedBy] = useState('');
  const [position, setPosition] = useState('');
  const [content, setContent] = useState('');
  const [analysisData, setAnalysisData] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!reportName || !createdBy || !position) {
      setError("Vui lòng điền đầy đủ thông tin bắt buộc.");
      return;
    }

    const newReport = {
      reportName,
      creationDate: new Date(creationDate),
      createdBy,
      position,
      content,
      analysisData,
    };

    try {
      const response = await axios.post("http://localhost:8080/api/reports", newReport);
      console.log("Report added successfully:", response.data);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Lỗi khi thêm báo cáo:", err);
      setError("Không thể thêm báo cáo. Vui lòng thử lại.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Thêm Báo Cáo Mới</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên Báo Cáo:</label>
            <input type="text" value={reportName} onChange={(e) => setReportName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Ngày Viết:</label>
            <input type="date" value={creationDate} onChange={(e) => setCreationDate(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Người Tạo:</label>
            <input type="text" value={createdBy} onChange={(e) => setCreatedBy(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Chức Vụ:</label>
            <select value={position} onChange={(e) => setPosition(e.target.value)} required>
              <option value="">-- Chọn Chức Vụ --</option>
              <option value="Nhân viên">Nhân viên</option>
              <option value="Người giám sát">Người giám sát</option>
            </select>
          </div>
          <div className="form-group">
            <label>Nội Dung:</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Dữ Liệu Phân Tích:</label>
            <textarea value={analysisData} onChange={(e) => setAnalysisData(e.target.value)} />
          </div>
          <div className="form-group button-group">
            <button type="submit">Thêm Báo Cáo</button>
            <button type="button" onClick={onClose}>Hủy</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReportModal;
