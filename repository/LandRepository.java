package com.example.land_system.repository;

import com.example.land_system.entity.Land;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LandRepository extends JpaRepository<Land, Integer> {
    // Bạn có thể định nghĩa thêm các phương thức truy vấn nếu cần
}
