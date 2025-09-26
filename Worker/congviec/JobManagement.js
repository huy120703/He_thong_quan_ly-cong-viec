import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Thembaocao from "../congviec/Thembaocao";
import "./JobManagement.css";

function JobManagement() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  const userId = localStorage.getItem("userId");

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8080/api/jobs", {
        params: { userId: userId },
      });
      setJobs(response.data || []);
      setError("");
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu:", err);
      setError("Không thể tải dữ liệu. Hãy kiểm tra kết nối API!");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const getVietnameseStatus = (status) => {
    const normalized = status.toLowerCase().replaceAll("_", " ");
    switch (normalized) {
      case "in progress":
        return "Đang tiến hành";
      case "paused":
        return "Tạm dừng";
      case "completed":
        return "Hoàn thành";
      default:
        return status;
    }
  };

  const handleTogglePauseResume = async (job) => {
    if (job.status.toLowerCase() === "completed") {
      alert("Công việc đã hoàn thành, không thể thay đổi trạng thái!");
      return;
    }

    const newStatus =
      job.status.toLowerCase() === "in progress" ? "Paused" : "In_Progress";

    try {
      const updatedJob = { ...job, status: newStatus };
      await axios.put(`http://localhost:8080/api/jobs/${job.id}`, updatedJob);
      setJobs(jobs.map((j) => (j.id === job.id ? updatedJob : j)));
    } catch (err) {
      console.error("Lỗi cập nhật trạng thái:", err);
      alert("Cập nhật trạng thái thất bại!");
    }
  };

  const handleCompleteJob = async (job) => {
    if (window.confirm("Xác nhận hoàn thành công việc này?")) {
      try {
        const updatedJob = { ...job, status: "Completed" };
        await axios.put(`http://localhost:8080/api/jobs/${job.id}`, updatedJob);
        setJobs(jobs.map((j) => (j.id === job.id ? updatedJob : j)));
      } catch (err) {
        console.error("Lỗi hoàn thành công việc:", err);
        alert("Cập nhật trạng thái thất bại!");
      }
    }
  };

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  return (
    <div className="job-management">
      <div className="header-section">
        <h2>QUẢN LÝ CÔNG VIỆC</h2>
        <button className="Thembaocao" onClick={() => setShowAddForm(true)}>
          ＋ Thêm báo cáo
        </button>
      </div>

      {loading && <div className="loading">Đang tải dữ liệu...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Khu vực</th>
                  <th>Lô đất</th>
                  <th>Loại công việc</th>
                  <th>Trạng thái</th>
                  <th>Nhân viên</th>
                  <th>Hạn chót</th>
                  <th>Mô tả</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {currentJobs.map((job) => {
                  const isCompleted = job.status.toLowerCase() === "completed";
                  const isPaused = job.status.toLowerCase() === "paused";

                  return (
                    <tr
                      key={job.id}
                      className={`${isCompleted ? "completed" : ""} ${
                        isPaused ? "paused" : ""
                      }`}
                    >
                      <td>{job.id}</td>
                      <td>{job.area?.name || "N/A"}</td>
                      <td>{job.land?.location || "N/A"}</td>
                      <td>{job.jobType?.name || "N/A"}</td>
                      <td>{getVietnameseStatus(job.status)}</td>
                      <td>{job.assignedTo?.fullName || "Chưa phân công"}</td>
                      <td>
                        {new Date(job.endDate).toLocaleDateString("vi-VN")}
                      </td>
                      <td>{job.description}</td>
                      <td>
                        <div className="action-buttons">
                          {!isCompleted && (
                            <button
                              className="status-btn"
                              onClick={() => handleTogglePauseResume(job)}
                              title={isPaused ? "Tiếp tục" : "Tạm dừng"}
                            >
                              {isPaused ? "▶" : "⏸"}
                            </button>
                          )}
                          <button
                            className={`complete-btn ${
                              isCompleted ? "disabled" : ""
                            }`}
                            onClick={() =>
                              !isCompleted && handleCompleteJob(job)
                            }
                            disabled={isCompleted}
                            title="Hoàn thành"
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

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={currentPage === i + 1 ? "active" : ""}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}

      {showAddForm && (
        <Thembaocao
          onClose={() => setShowAddForm(false)}
          onSuccess={() => {
            setShowAddForm(false);
            fetchAllData();
          }}
        />
      )}
    </div>
  );
}

export default JobManagement;
