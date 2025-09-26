import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';
import './AddJobModal.css';

const EditJobModal = ({ job, onClose, onJobUpdated }) => {
  const [areaId, setAreaId] = useState(() => job?.area?.id?.toString() || '');
  const [landId, setLandId] = useState(() => job?.land?.id?.toString() || '');
  const [jobTypeId, setJobTypeId] = useState(() => job?.jobType?.id?.toString() || '');
  const [assignedTo, setAssignedTo] = useState(() => job?.assignedTo?.id?.toString() || '');
  const [description, setDescription] = useState(() => job?.description || '');
  const [endDate, setEndDate] = useState(() => {
    const date = job?.endDate ? new Date(job.endDate) : new Date();
    return date.toISOString().split('T')[0];
  });
  const [status, setStatus] = useState(() => job?.status || 'In_Progress');
  const [image, setImage] = useState(null);
  const [areas, setAreas] = useState([]);
  const [lands, setLands] = useState([]);
  const [jobTypes, setJobTypes] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!job || typeof job.id !== 'number') {
      setError("Dữ liệu công việc không hợp lệ");
      setLoading(false);
    }
  }, [job]);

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
        setError("Không thể tải dữ liệu hệ thống");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleImageChange = (e) => {
    setImage(e.target.files?.[0] || null);
  };

  const validateNumericFields = () => {
    const numericFields = {
      areaId: Number(areaId),
      landId: Number(landId),
      jobTypeId: Number(jobTypeId),
      assignedTo: Number(assignedTo),
    };
    return Object.values(numericFields).every(value => !isNaN(value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateNumericFields()) {
      setError("Giá trị số không hợp lệ");
      return;
    }

    const formData = new FormData();
    formData.append("areaId", areaId);
    formData.append("landId", landId);
    formData.append("jobTypeId", jobTypeId);
    formData.append("assignedTo", assignedTo);
    formData.append("description", description);
    formData.append("deadline", endDate);
    formData.append("status", status);
    if (image) formData.append("image", image);

    try {
      const response = await axios.put(
        `http://localhost:8080/api/jobs/${job.id}`,
        formData,
        {
          headers: { 
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (typeof onJobUpdated === 'function') {
        onJobUpdated({
          ...response.data,
          endDate: new Date(response.data.endDate).toISOString()
        });
      }
      
      onClose();
    } catch (err) {
      console.error("Lỗi cập nhật:", err);
      const errorMessage = err.response?.data?.message || err.message;
      setError(`Lỗi cập nhật: ${errorMessage}`);
    }
  };

  if (!job) return <div className="modal-overlay">Không tìm thấy công việc</div>;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Chỉnh Sửa Công Việc</h2>
        <button className="close-button" onClick={onClose}>×</button>

        {loading ? (
          <div className="loading">Đang tải...</div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}

            <div className="form-grid">
              <div className="form-group">
                <label>Khu Vực:</label>
                <select 
                  value={areaId} 
                  onChange={(e) => {
                    setAreaId(e.target.value);
                    setLandId('');
                  }}
                  required
                >
                  <option value="">-- Chọn Khu Vực --</option>
                  {areas.map(area => (
                    <option key={area.id} value={area.id}>
                      {area.name}
                    </option>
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
                    .map(land => (
                      <option key={land.id} value={land.id}>
                        {land.location}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>Loại Công Việc:</label>
                <select
                  value={jobTypeId}
                  onChange={(e) => setJobTypeId(e.target.value)}
                  required
                >
                  <option value="">-- Chọn Loại --</option>
                  {jobTypes.map(type => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Hạn Chót:</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label>Công Nhân:</label>
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  required
                >
                  <option value="">-- Chọn Công Nhân --</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.fullName} - {emp.phone}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group full-width">
                <label>Mô Tả:</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mô tả chi tiết công việc..."
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label>Trạng Thái:</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  required
                >
                  <option value="In_Progress">Đang Thực Hiện</option>
                  <option value="Completed">Đã Hoàn Thành</option>
                  <option value="Pending">Tạm Dừng</option>
                </select>
              </div>

              <div className="form-group">
                <label>Cập nhật ảnh:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                {image && (
                  <div className="image-preview">
                    <img src={URL.createObjectURL(image)} alt="Preview" />
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-button">
                Lưu Thay Đổi
              </button>
              <button type="button" className="cancel-button" onClick={onClose}>
                Huỷ Bỏ
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

EditJobModal.propTypes = {
  job: PropTypes.shape({
    id: PropTypes.number.isRequired,
    area: PropTypes.object,
    land: PropTypes.object,
    jobType: PropTypes.object,
    assignedTo: PropTypes.object,
    description: PropTypes.string,
    endDate: PropTypes.string,
    status: PropTypes.string
  }).isRequired,
  onClose: PropTypes.func.isRequired,
  onJobUpdated: PropTypes.func
};

EditJobModal.defaultProps = {
  onJobUpdated: () => {}
};

export default EditJobModal;
