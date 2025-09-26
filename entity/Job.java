package com.example.land_system.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "job")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "area_id", referencedColumnName = "id")
    private Area area;

    @ManyToOne
    @JoinColumn(name = "land_id", referencedColumnName = "id")
    private Land land;

    @ManyToOne
    @JoinColumn(name = "job_type_id", referencedColumnName = "id")
    private Jobtype jobType;

    @ManyToOne
    @JoinColumn(name = "assigned_to", referencedColumnName = "id")
    private Users assignedTo;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Convert(converter = JobStatus.JobStatusConverter.class)
    @Column(name = "status", nullable = false)
    private JobStatus status;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    public Job() {
    }

    // Getters và Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Area getArea() {
        return area;
    }

    public void setArea(Area area) {
        this.area = area;
    }

    public Land getLand() {
        return land;
    }

    public void setLand(Land land) {
        this.land = land;
    }

    public Jobtype getJobType() {
        return jobType;
    }

    public void setJobType(Jobtype jobType) {
        this.jobType = jobType;
    }

    public Users getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(Users assignedTo) {
        this.assignedTo = assignedTo;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public JobStatus getStatus() {
        return status;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
