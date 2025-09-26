package com.example.land_system.repository;

import com.example.land_system.entity.Jobtype;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobtypeRepository extends JpaRepository<Jobtype, Integer> {
}
