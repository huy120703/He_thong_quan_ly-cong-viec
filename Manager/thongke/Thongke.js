import React, { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import "./Thongke.css"; // Thêm CSS để tạo kiểu cho thống kê và biểu đồ

const Thongke = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  // Thống kê số lượng công việc theo trạng thái
  const getStatusCount = (status) => {
    return jobs.filter((job) => job.status.toLowerCase() === status).length;
  };


  const data = [
    { name: "Đang tiến hành", value: getStatusCount("in progress") },
    { name: "Tạm dừng", value: getStatusCount("paused") },
    { name: "Hoàn thành", value: getStatusCount("completed") },
  ];

  const COLORS = ["#0088FE", "#FF8042", "#00C49F"];

  
  

  return (
    <div className="thongke">
      <h2>Thống kê công việc theo trạng thái</h2>
      
      {loading && <div>Đang tải dữ liệu...</div>}
      
      {error && <div className="error">{error}</div>}
      
      {!loading && !error && (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={150}
                fill="#8884d8"
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="stats">
            <div><strong>Đang tiến hành:</strong> {getStatusCount("in progress")} công việc</div>
            <div><strong>Tạm dừng:</strong> {getStatusCount("paused")} công việc</div>
            <div><strong>Hoàn thành:</strong> {getStatusCount("completed")} công việc</div>
          </div>

         
        </div>
      )}
    </div>
  );
};

export default Thongke;
