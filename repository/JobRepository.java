package com.example.land_system.repository;

import com.example.land_system.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Integer> {

    List<Job> findByAssignedToId(Integer userId);

    @Query("SELECT j FROM Job j " +
            "WHERE (:areaName IS NULL OR LOWER(j.area.name) LIKE LOWER(CONCAT('%', :areaName, '%'))) " +
            "AND (:jobTypeName IS NULL OR LOWER(j.jobType.name) LIKE LOWER(CONCAT('%', :jobTypeName, '%'))) " +
            "AND (:status IS NULL OR j.status = :status) " +
            "AND (:employeeName IS NULL OR LOWER(j.assignedTo.fullName) LIKE LOWER(CONCAT('%', :employeeName, '%')))")
    List<Job> searchJobs(@Param("areaName") String areaName,
                         @Param("jobTypeName") String jobTypeName,
                         @Param("status") com.example.land_system.entity.JobStatus status,
                         @Param("employeeName") String employeeName);
}
