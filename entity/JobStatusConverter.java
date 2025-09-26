package com.example.land_system.entity;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class JobStatusConverter implements AttributeConverter<JobStatus, String> {

    @Override
    public String convertToDatabaseColumn(JobStatus attribute) {
        return attribute != null ? attribute.getValue() : null;
    }

    @Override
    public JobStatus convertToEntityAttribute(String dbData) {
        return dbData != null ? JobStatus.forValue(dbData) : null;
    }
}
