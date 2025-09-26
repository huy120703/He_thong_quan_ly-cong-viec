import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import PropTypes from "prop-types";
import AddJobModal from "./AddJobModal";
import EditJobModal from "./EditJobModal";
import "./JobManagement.css";

const JobManagement = () => {
  // State management
  const [originalJobs, setOriginalJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [filters, setFilters] = useState({
    area: "",
    jobType: "",
    status: "",
    assignedTo: ""
  });
  const jobsPerPage = 5;

  // Fetch data with error handling
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8080/api/jobs");
      setOriginalJobs(response.data);
      setFilteredJobs(response.data);
      setError("");
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu:", err);
      setError("Không thể kết nối đến máy chủ. Vui lòng thử lại sau!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Filter logic
  const applyFilters = useCallback(() => {
    const filtered = originalJobs.filter(job => {
      const areaMatch = filters.area ? 
        job.area?.name?.toLowerCase().includes(filters.area.toLowerCase()) : true;
      const jobTypeMatch = filters.jobType ? 
        job.jobType?.name?.toLowerCase().includes(filters.jobType.toLowerCase()) : true;
      const statusMatch = filters.status ? 
        job.status?.toLowerCase().includes(filters.status.toLowerCase()) : true;
      const assignedMatch = filters.assignedTo ? 
        job.assignedTo?.fullName?.toLowerCase().includes(filters.assignedTo.toLowerCase()) : true;

      return areaMatch && jobTypeMatch && statusMatch && assignedMatch;
    });
    
    setFilteredJobs(filtered);
    setCurrentPage(1);
  }, [originalJobs, filters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Job status operations
  const updateJobInLists = (updatedJob) => {
    setOriginalJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
    setFilteredJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
  };

  const handleStatusChange = async (job, newStatus) => {
    try {
      const updatedJob = { ...job, status: newStatus };
      await axios.put(`http://localhost:8080/api/jobs/${job.id}`, updatedJob);
      updateJobInLists(updatedJob);
    } catch (err) {
      console.error("Lỗi cập nhật trạng thái:", err);
      alert("Thao tác thất bại! Vui lòng thử lại.");
    }
  };

  // UI helpers
  const getStatusLabel = (status) => {
    switch (status?.toLowerCase()) {
      case "in progress": return "Đang thực hiện";
      case "paused": return "Tạm dừng";
      case "completed": return "Hoàn thành";
      default: return "Không xác định";
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString("vi-VN");
    } catch {
      return "N/A";
    }
  };

  // Pagination calculations
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  return (
    <div className="job-management">
      <header className="management-header">
        <h1>QUẢN LÝ CÔNG VIỆC</h1>
        <button 
          className="primary-button"
          onClick={() => setShowAddForm(true)}
        >
          ＋ Thêm công việc
        </button>
      </header>

      {/* Filter Section */}
      <div className="filter-container">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Tìm theo khu vực..."
            value={filters.area}
            onChange={e => setFilters(prev => ({ ...prev, area: e.target.value }))}
          />
          <input
            type="text"
            placeholder="Tìm theo loại công việc..."
            value={filters.jobType}
            onChange={e => setFilters(prev => ({ ...prev, jobType: e.target.value }))}
          />
          <select
            value={filters.status}
            onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="in progress">Đang thực hiện</option>
            <option value="paused">Tạm dừng</option>
            <option value="completed">Hoàn thành</option>
          </select>
          <input
            type="text"
            placeholder="Tìm theo nhân viên..."
            value={filters.assignedTo}
            onChange={e => setFilters(prev => ({ ...prev, assignedTo: e.target.value }))}
          />
        </div>
        <div className="filter-actions">
          <button className="secondary-button" onClick={applyFilters}>
            Áp dụng bộ lọc
          </button>
          <button 
            className="text-button"
            onClick={() => setFilters({ area: "", jobType: "", status: "", assignedTo: "" })}
          >
            Xóa bộ lọc
          </button>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      ) : error ? (
        <div className="error-state">
          <p>⚠️ {error}</p>
          <button onClick={fetchAllData}>Thử lại</button>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Khu vực</th>
                  <th>Vị trí</th>
                  <th>Loại công việc</th>
                  <th>Trạng thái</th>
                  <th>Nhân sự</th>
                  <th>Hạn chót</th>
                  <th>Mô tả</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {currentJobs.map(job => {
                  const isCompleted = job.status?.toLowerCase() === "completed";
                  const isPaused = job.status?.toLowerCase() === "paused";

                  return (
                    <tr 
                      key={job.id}
                      className={`${isCompleted ? "completed" : ""} ${isPaused ? "paused" : ""}`}
                    >
                      <td>{job.id}</td>
                      <td>{job.area?.name || "N/A"}</td>
                      <td>{job.land?.location || "N/A"}</td>
                      <td>{job.jobType?.name || "N/A"}</td>
                      <td>
                        <span className="status-badge">
                          {getStatusLabel(job.status)}
                        </span>
                      </td>
                      <td>{job.assignedTo?.fullName || "Chưa phân công"}</td>
                      <td>{formatDate(job.endDate)}</td>
                      <td className="description-cell">{job.description}</td>
                      <td>
                        <div className="action-buttons">
                          {!isCompleted && (
                            <>
                              <button
                                className="icon-button edit"
                                onClick={() => setEditJob(job)}
                                title="Chỉnh sửa"
                              >
                                ✎
                              </button>
                              <button
                                className="icon-button pause"
                                onClick={() => 
                                  handleStatusChange(
                                    job, 
                                    isPaused ? "in progress" : "paused"
                                  )
                                }
                                title={isPaused ? "Tiếp tục" : "Tạm dừng"}
                              >
                                {isPaused ? "▶" : "⏸"}
                              </button>
                            </>
                          )}
                          <button
                            className={`icon-button complete ${isCompleted ? "disabled" : ""}`}
                            onClick={() => 
                              !isCompleted && 
                              window.confirm("Xác nhận hoàn thành?") &&
                              handleStatusChange(job, "completed")
                            }
                            disabled={isCompleted}
                            title={isCompleted ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
                          >
                            ✔
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={currentPage === i + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Modals */}
      {showAddForm && (
        <AddJobModal
          onClose={() => setShowAddForm(false)}
          onSuccess={() => {
            fetchAllData();
            setShowAddForm(false);
          }}
        />
      )}

      {editJob && (
        <EditJobModal
          job={editJob}
          onClose={() => setEditJob(null)}
          onJobUpdated={(updatedJob) => {
            updateJobInLists(updatedJob);
            setEditJob(null);
          }}
        />
      )}
    </div>
  );
};

JobManagement.propTypes = {
  itemsPerPage: PropTypes.number,
  onJobUpdate: PropTypes.func,
  initialFilters: PropTypes.shape({
    area: PropTypes.string,
    jobType: PropTypes.string,
    status: PropTypes.oneOf(['In_Progress', 'Paused', 'Completed', '']),
    assignedTo: PropTypes.string
  }),
  userRole: PropTypes.oneOf(['admin', 'manager', 'user']),
  apiConfig: PropTypes.shape({
    baseURL: PropTypes.string.isRequired,
    timeout: PropTypes.number
  })
};

JobManagement.defaultProps = {
  itemsPerPage: 5,
  initialFilters: {
    area: '',
    jobType: '',
    status: '',
    assignedTo: ''
  },
  userRole: 'user',
  apiConfig: {
    baseURL: 'http://localhost:8080/api',
    timeout: 5000
  }
};

export default JobManagement;
