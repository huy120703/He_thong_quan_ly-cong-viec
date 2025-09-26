package com.example.land_system.controller;

import com.example.land_system.entity.Report;
import com.example.land_system.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.validation.BindingResult;

import java.util.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000") // Cho phép kết nối từ frontend React
public class ReportController {

    private final ReportRepository reportRepository;

    @Autowired
    public ReportController(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    // ✅ Lấy danh sách tất cả báo cáo
    @GetMapping
    public ResponseEntity<List<Report>> getAllReports() {
        List<Report> reports = reportRepository.findAll();
        return ResponseEntity.ok(reports);
    }

    // ✅ Lấy danh sách báo cáo theo người tạo
    @GetMapping("/user/{createdBy}")
    public ResponseEntity<List<Report>> getReportsByUser(@PathVariable String createdBy) {
        List<Report> reports = reportRepository.findByCreatedBy(createdBy);
        if (reports.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(reports);
    }

    // ✅ Lấy chi tiết báo cáo theo ID
    @GetMapping("/{id}")
    public ResponseEntity<Report> getReportById(@PathVariable Integer id) {
        Optional<Report> reportOptional = reportRepository.findById(id);
        return reportOptional.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ✅ Tạo mới báo cáo
    @PostMapping
    public ResponseEntity<?> createReport(@Valid @RequestBody Report reportRequest, BindingResult result) {
        if (result.hasErrors()) {
            Map<String, String> errors = new HashMap<>();
            result.getFieldErrors().forEach(error -> {
                errors.put(error.getField(), error.getDefaultMessage());
            });
            return ResponseEntity.badRequest().body(errors);
        }

        // Nếu frontend không gửi ngày, thì tự gán ngày hiện tại
        if (reportRequest.getCreationDate() == null) {
            reportRequest.setCreationDate(new Date());
        }

        Report savedReport = reportRepository.save(reportRequest);
        return ResponseEntity.ok(savedReport);
    }

    // ✅ Cập nhật báo cáo
    @PutMapping("/{id}")
    public ResponseEntity<?> updateReport(@PathVariable Integer id, @Valid @RequestBody Report reportDetails, BindingResult result) {
        if (result.hasErrors()) {
            Map<String, String> errors = new HashMap<>();
            result.getFieldErrors().forEach(error -> {
                errors.put(error.getField(), error.getDefaultMessage());
            });
            return ResponseEntity.badRequest().body(errors);
        }

        Optional<Report> reportOptional = reportRepository.findById(id);
        if (reportOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Report report = reportOptional.get();

        // Cập nhật tất cả trường
        report.setReportName(reportDetails.getReportName());
        report.setCreatedBy(reportDetails.getCreatedBy());
        report.setCreationDate(reportDetails.getCreationDate());
        report.setPosition(reportDetails.getPosition());
        report.setContent(reportDetails.getContent());
        report.setAnalysisData(reportDetails.getAnalysisData());

        Report updatedReport = reportRepository.save(report);
        return ResponseEntity.ok(updatedReport);
    }

    // ✅ Xóa báo cáo
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReport(@PathVariable Integer id) {
        if (!reportRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        reportRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
