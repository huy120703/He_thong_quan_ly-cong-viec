package com.example.land_system.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "land")
public class Land {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "area_id")
    private Integer areaId;

    @Column(name = "owner_id")
    private Integer ownerId;

    @Column(name = "area", nullable = false)
    private float area;

    @Column(name = "location", nullable = false)
    private String location;

    // Lưu ý: Bạn có thể sử dụng kiểu String để lưu giá trị của enum (ví dụ: "Unused", "In use", "Needs inspection")
    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "land_type", nullable = false)
    private String landType;

    @Lob
    @Column(name = "image")
    private byte[] image;

    @Column(name = "created_at", columnDefinition = "datetime default current_timestamp()")
    private LocalDateTime createdAt;

    @Column(name = "updated_at", columnDefinition = "datetime default current_timestamp() on update current_timestamp()")
    private LocalDateTime updatedAt;

    @Column(name = "description")
    private String description;

    // Constructors
    public Land() {
    }

    public Land(Integer areaId, Integer ownerId, float area, String location, String status,
                String landType, byte[] image, String description) {
        this.areaId = areaId;
        this.ownerId = ownerId;
        this.area = area;
        this.location = location;
        this.status = status;
        this.landType = landType;
        this.image = image;
        this.description = description;
    }

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Integer getAreaId() {
        return areaId;
    }

    public void setAreaId(Integer areaId) {
        this.areaId = areaId;
    }

    public Integer getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Integer ownerId) {
        this.ownerId = ownerId;
    }

    public float getArea() {
        return area;
    }

    public void setArea(float area) {
        this.area = area;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getLandType() {
        return landType;
    }

    public void setLandType(String landType) {
        this.landType = landType;
    }

    public byte[] getImage() {
        return image;
    }

    public void setImage(byte[] image) {
        this.image = image;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
