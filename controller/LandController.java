package com.example.land_system.controller;

import com.example.land_system.entity.Land;
import com.example.land_system.repository.LandRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/lands")
public class LandController {

    @Autowired
    private LandRepository landRepository;

    // Lấy danh sách tất cả các đất
    @GetMapping
    public List<Land> getAllLands() {
        return landRepository.findAll();
    }

    // Lấy thông tin một đất theo id
    @GetMapping("/{id}")
    public ResponseEntity<Land> getLandById(@PathVariable int id) {
        Optional<Land> land = landRepository.findById(id);
        return land.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Tạo mới một đất
    @PostMapping
    public Land createLand(@RequestBody Land land) {
        return landRepository.save(land);
    }

    // Cập nhật thông tin một đất theo id
    @PutMapping("/{id}")
    public ResponseEntity<Land> updateLand(@PathVariable int id, @RequestBody Land landDetails) {
        Optional<Land> optionalLand = landRepository.findById(id);
        if (optionalLand.isPresent()) {
            Land land = optionalLand.get();
            land.setAreaId(landDetails.getAreaId());
            land.setOwnerId(landDetails.getOwnerId());
            land.setArea(landDetails.getArea());
            land.setLocation(landDetails.getLocation());
            land.setStatus(landDetails.getStatus());
            land.setLandType(landDetails.getLandType());
            land.setImage(landDetails.getImage());
            land.setDescription(landDetails.getDescription());
            Land updatedLand = landRepository.save(land);
            return ResponseEntity.ok(updatedLand);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Xóa một đất theo id
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLand(@PathVariable int id) {
        if (landRepository.existsById(id)) {
            landRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
