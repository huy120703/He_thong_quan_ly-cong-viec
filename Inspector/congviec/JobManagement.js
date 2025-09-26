// src/job/JobManagement.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./JobManagement.css";

function JobManagement() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8080/api/jobs");
      setJobs(response.data || []);
      setError("");
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu:", err);
      setError("Không thể tải dữ liệu. Hãy kiểm tra kết nối API!");
    } finally {
      setLoading(false);
    }
  };


  const getVietnameseStatus = (status) => {
    const normalized = status.toLowerCase().replace("_", " ");
    switch(normalized) {
      case "in progress": return "Đang tiến hành";
      case "paused": return "Tạm dừng";
      case "completed": return "Hoàn thành";
      default: return status;
    }
  }
  // Phân trang
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  return (
    <div className="job-management">
      <div className="header-section">
        <h2>QUẢN LÝ CÔNG VIỆC</h2>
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
                </tr>
              </thead>
              <tbody>
                {currentJobs.map((job) => {
                  const isCompleted = job.status.toLowerCase() === "completed";
                  const isPaused = job.status.toLowerCase() === "paused";
                  
                  return (
                    <tr 
                      key={job.id}
                      className={`${isCompleted ? "completed" : ""} ${isPaused ? "paused" : ""}`}
                    >
                      <td>{job.id}</td>
                      <td>{job.area?.name || "N/A"}</td>
                      <td>{job.land?.location || "N/A"}</td>
                      <td>{job.jobType?.name || "N/A"}</td>
                      <td>{getVietnameseStatus(job.status)}</td>
                      <td>{job.assignedTo?.fullName || "Chưa phân công"}</td>
                      <td>{new Date(job.endDate).toLocaleDateString("vi-VN")}</td>
                      <td>{job.description}</td>
     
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

     
    </div>
  );
}

export default JobManagement;