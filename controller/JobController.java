package com.example.land_system.controller;

import com.example.land_system.entity.*;
import com.example.land_system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobRepository jobRepository;
    private final AreaRepository areaRepository;
    private final LandRepository landRepository;
    private final JobtypeRepository jobTypeRepository;
    private final UsersRepository userRepository;

    @Autowired
    public JobController(JobRepository jobRepository,
                         AreaRepository areaRepository,
                         LandRepository landRepository,
                         JobtypeRepository jobTypeRepository,
                         UsersRepository userRepository) {
        this.jobRepository = jobRepository;
        this.areaRepository = areaRepository;
        this.landRepository = landRepository;
        this.jobTypeRepository = jobTypeRepository;
        this.userRepository = userRepository;
    }

    // Lấy danh sách công việc
    @GetMapping
    public ResponseEntity<List<Job>> getJobs(@RequestParam(required = false) Integer userId) {
        List<Job> jobs = (userId != null)
                ? jobRepository.findByAssignedToId(userId)
                : jobRepository.findAll();
        return ResponseEntity.ok(jobs);
    }

    // Tìm kiếm công việc
    @GetMapping("/search")
    public ResponseEntity<List<Job>> searchJobs(
            @RequestParam(required = false) String area,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String employeeName
    ) {
        JobStatus statusEnum = null;
        if (status != null && !status.isBlank()) {
            try {
                statusEnum = JobStatus.forValue(status);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body(null);
            }
        }

        List<Job> jobs = jobRepository.searchJobs(area, jobType, statusEnum, employeeName);
        return ResponseEntity.ok(jobs);
    }

    // ✅ Tạo công việc mới (multipart/form-data)
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> createJob(
            @RequestParam Integer areaId,
            @RequestParam Integer landId,
            @RequestParam Integer jobTypeId,
            @RequestParam String deadline,
            @RequestParam Integer assignedTo,
            @RequestParam String description,
            @RequestPart(required = false) MultipartFile image
    ) {
        Optional<Area> area = areaRepository.findById(areaId);
        Optional<Land> land = landRepository.findById(landId);
        Optional<Jobtype> jobType = jobTypeRepository.findById(jobTypeId);
        Optional<Users> user = userRepository.findById(assignedTo);

        if (area.isEmpty() || land.isEmpty() || jobType.isEmpty() || user.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid area, land, jobType, or assigned user");
        }

        Job job = new Job();
        job.setArea(area.get());
        job.setLand(land.get());
        job.setJobType(jobType.get());
        job.setAssignedTo(user.get());
        job.setEndDate(LocalDate.parse(deadline));
        job.setDescription(description);
        job.setStatus(JobStatus.IN_PROGRESS);

        // TODO: xử lý ảnh nếu cần

        Job savedJob = jobRepository.save(job);
        return ResponseEntity.ok(savedJob);
    }

    // ✅ Cập nhật công việc (multipart/form-data)
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> updateJob(
            @PathVariable Integer id,
            @RequestParam Integer areaId,
            @RequestParam Integer landId,
            @RequestParam Integer jobTypeId,
            @RequestParam String deadline,
            @RequestParam Integer assignedTo,
            @RequestParam String description,
            @RequestParam String status,
            @RequestPart(required = false) MultipartFile image
    ) {
        Optional<Job> jobOptional = jobRepository.findById(id);
        if (jobOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Optional<Area> area = areaRepository.findById(areaId);
        Optional<Land> land = landRepository.findById(landId);
        Optional<Jobtype> jobType = jobTypeRepository.findById(jobTypeId);
        Optional<Users> user = userRepository.findById(assignedTo);

        if (area.isEmpty() || land.isEmpty() || jobType.isEmpty() || user.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid area, land, jobType, or assigned user");
        }

        Job job = jobOptional.get();
        job.setArea(area.get());
        job.setLand(land.get());
        job.setJobType(jobType.get());
        job.setAssignedTo(user.get());
        job.setEndDate(LocalDate.parse(deadline));
        job.setDescription(description);
        job.setStatus(JobStatus.forValue(status));

        // TODO: xử lý ảnh nếu cần
        if (image != null && !image.isEmpty()) {
            // xử lý lưu ảnh tại đây nếu cần
        }

        Job updatedJob = jobRepository.save(job);
        return ResponseEntity.ok(updatedJob);
    }

    // Lấy chi tiết công việc
    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Integer id) {
        return jobRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // PATCH trạng thái
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateJobStatus(@PathVariable Integer id, @RequestBody Map<String, String> body) {
        Optional<Job> jobOptional = jobRepository.findById(id);
        if (jobOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        String newStatus = body.get("status");
        if (newStatus == null || newStatus.isBlank()) {
            return ResponseEntity.badRequest().body("Thiếu giá trị trạng thái");
        }

        try {
            Job job = jobOptional.get();
            JobStatus statusEnum = JobStatus.forValue(newStatus);
            job.setStatus(statusEnum);
            Job savedJob = jobRepository.save(job);
            return ResponseEntity.ok(savedJob);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Trạng thái không hợp lệ: " + newStatus);
        }
    }

    // Xóa công việc
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Integer id) {
        if (!jobRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        jobRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
