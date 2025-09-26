package com.example.land_system.entity;

import jakarta.persistence.Entity;

import jakarta.persistence.*;

@Entity
@Table(name = "area")
public class Area {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "total_area", nullable = false)
    private float totalArea;

    @Column(name = "priority_land_type")
    private String priorityLandType;

    @Lob
    @Column(name = "image")
    private byte[] image;

    @Column(name = "description")
    private String description;

    // Constructors
    public Area() {
    }

    public Area(String name, float totalArea, String priorityLandType, byte[] image, String description) {
        this.name = name;
        this.totalArea = totalArea;
        this.priorityLandType = priorityLandType;
        this.image = image;
        this.description = description;
    }

    // Getters và Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public float getTotalArea() {
        return totalArea;
    }

    public void setTotalArea(float totalArea) {
        this.totalArea = totalArea;
    }

    public String getPriorityLandType() {
        return priorityLandType;
    }

    public void setPriorityLandType(String priorityLandType) {
        this.priorityLandType = priorityLandType;
    }

    public byte[] getImage() {
        return image;
    }

    public void setImage(byte[] image) {
        this.image = image;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
