package com.example.land_system.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

public enum JobStatus {
    IN_PROGRESS("In progress"),
    PAUSED("Paused"),
    COMPLETED("Completed");

    private final String value;

    JobStatus(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static JobStatus forValue(String value) {
        if (value == null || value.trim().isEmpty()) return null;
        value = value.trim();
        for (JobStatus status : JobStatus.values()) {
            if (status.value.equalsIgnoreCase(value) || status.name().equalsIgnoreCase(value)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Invalid JobStatus: " + value);
    }

    public static JobStatus fromDbValue(String dbValue) {
        if (dbValue == null || dbValue.trim().isEmpty()) return null;
        for (JobStatus status : values()) {
            if (status.value.equalsIgnoreCase(dbValue)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unknown DB JobStatus: " + dbValue);
    }

    public String toDbValue() {
        return this.value;
    }

    @Override
    public String toString() {
        return this.name() + " (" + this.value + ")";
    }

    @Converter(autoApply = true)
    public static class JobStatusConverter implements AttributeConverter<JobStatus, String> {

        @Override
        public String convertToDatabaseColumn(JobStatus status) {
            return (status == null) ? null : status.toDbValue();
        }

        @Override
        public JobStatus convertToEntityAttribute(String dbValue) {
            return fromDbValue(dbValue); // đã kiểm tra null bên trong rồi
        }
    }
}
