import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AddJobModal.css';

const AddJobModal = ({ onClose, onSuccess }) => {
  const [areaId, setAreaId] = useState('');
  const [landId, setLandId] = useState('');
  const [jobTypeId, setJobTypeId] = useState('');
  const [deadline, setDeadline] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [areas, setAreas] = useState([]);
  const [lands, setLands] = useState([]);
  const [jobTypes, setJobTypes] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [areasRes, landsRes, jobTypesRes, employeesRes] = await Promise.all([
          axios.get('http://localhost:8080/api/areas'),
          axios.get('http://localhost:8080/api/lands'),
          axios.get('http://localhost:8080/api/jobtypes'),
          axios.get('http://localhost:8080/users'),
        ]);

        setAreas(areasRes.data || []);
        setLands(landsRes.data || []);
        setJobTypes(jobTypesRes.data || []);
        setEmployees((employeesRes.data || []).filter(emp => emp.role === "Worker"));
        setLoading(false);
      } catch (err) {
        console.error("Lỗi khi tải dữ liệu:", err);
        setError("Lỗi khi tải dữ liệu.");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!areaId || !landId || !jobTypeId || !deadline || !assignedTo || !description) {
      setError("Vui lòng nhập đầy đủ các thông tin cần thiết.");
      return;
    }

    const formData = new FormData();
    formData.append("areaId", parseInt(areaId, 10));
    formData.append("landId", parseInt(landId, 10));
    formData.append("jobTypeId", parseInt(jobTypeId, 10));
    formData.append("deadline", deadline);
    formData.append("assignedTo", parseInt(assignedTo, 10));
    formData.append("description", description);
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post('http://localhost:8080/api/jobs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log("Job added successfully:", response.data);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Lỗi khi thêm công việc:", err);
      setError("Lỗi khi thêm công việc. Vui lòng thử lại.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Thêm Công Việc Mới</h2>
        {loading ? (
          <p>Đang tải dữ liệu...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Khu Vực:</label>
              <select value={areaId} onChange={(e) => setAreaId(e.target.value)} required>
                <option value="">-- Chọn Khu Vực --</option>
                {areas.map((area) => (
                  <option key={area.id} value={area.id}>{area.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Lô Đất:</label>
              <select 
                value={landId} 
                onChange={(e) => setLandId(e.target.value)} 
                required
                disabled={!areaId}
              >
                <option value="">-- Chọn Lô Đất --</option>
                {lands
                  .filter(land => land.areaId != null && land.areaId.toString() === areaId)
                  .map((land) => (
                    <option key={land.id} value={land.id}>{land.location}</option>
                  ))}
              </select>
            </div>
            <div className="form-group">
              <label>Kiểu Công Việc:</label>
              <select value={jobTypeId} onChange={(e) => setJobTypeId(e.target.value)} required>
                <option value="">-- Chọn Kiểu Công Việc --</option>
                {jobTypes.map((jobType) => (
                  <option key={jobType.id} value={jobType.id}>{jobType.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Hạn Chót:</label>
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Công Nhân:</label>
              <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} required>
                <option value="">-- Chọn Công Nhân --</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>{emp.fullName}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Mô Tả:</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Hình Ảnh:</label>
              <input type="file" onChange={handleImageChange} accept="image/*" />
            </div>
            <div className="form-group button-group">
              <button type="submit">Thêm Công Việc</button>
              <button type="button" onClick={onClose}>Hủy</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddJobModal;
