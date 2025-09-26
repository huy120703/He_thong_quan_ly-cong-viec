package com.example.land_system.repository;

import com.example.land_system.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReportRepository extends JpaRepository<Report, Integer> {
    // Tìm báo cáo theo người tạo (createdBy)
    List<Report> findByCreatedBy(String createdBy);
}
