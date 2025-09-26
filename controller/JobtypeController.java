package com.example.land_system.controller;

import com.example.land_system.entity.Jobtype;
import com.example.land_system.repository.JobtypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/jobtypes")
public class JobtypeController {

    private final JobtypeRepository jobtypeRepository;

    @Autowired
    public JobtypeController(JobtypeRepository jobtypeRepository) {
        this.jobtypeRepository = jobtypeRepository;
    }

    // Lấy danh sách tất cả jobtype
    @GetMapping
    public List<Jobtype> getAllJobtypes() {
        return jobtypeRepository.findAll();
    }

    // Lấy chi tiết jobtype theo id
    @GetMapping("/{id}")
    public ResponseEntity<Jobtype> getJobtypeById(@PathVariable Integer id) {
        Optional<Jobtype> jobtypeOptional = jobtypeRepository.findById(id);
        return jobtypeOptional.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Tạo mới jobtype
    @PostMapping
    public ResponseEntity<Jobtype> createJobtype(@RequestBody Jobtype jobtype) {
        Jobtype createdJobtype = jobtypeRepository.save(jobtype);
        return ResponseEntity.ok(createdJobtype);
    }

    // Cập nhật jobtype
    @PutMapping("/{id}")
    public ResponseEntity<Jobtype> updateJobtype(@PathVariable Integer id, @RequestBody Jobtype jobtypeDetails) {
        Optional<Jobtype> jobtypeOptional = jobtypeRepository.findById(id);
        if (!jobtypeOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        Jobtype jobtype = jobtypeOptional.get();
        jobtype.setName(jobtypeDetails.getName());
        jobtype.setDescription(jobtypeDetails.getDescription());
        Jobtype updatedJobtype = jobtypeRepository.save(jobtype);
        return ResponseEntity.ok(updatedJobtype);
    }

    // Xóa jobtype
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobtype(@PathVariable Integer id) {
        if (!jobtypeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        jobtypeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
