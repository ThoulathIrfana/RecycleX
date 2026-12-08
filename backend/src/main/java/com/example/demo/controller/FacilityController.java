package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.FacilityResponse;
import com.example.demo.entity.RecyclingFacility;
import com.example.demo.service.FacilityService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/facilities")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class FacilityController {

    private final FacilityService service;


    // =========================================================
    // GET ALL FACILITIES
    // =========================================================

    @GetMapping
    public ResponseEntity<List<FacilityResponse>>
            getAllFacilities() {

        return ResponseEntity.ok(
                service.getAllFacilities()
        );
    }


    // =========================================================
    // GET FACILITY BY ID
    // =========================================================

    @GetMapping("/{id}")
    public ResponseEntity<FacilityResponse>
            getFacility(
                    @PathVariable Long id
            ) {

        return ResponseEntity.ok(
                service.getFacilityStats(id)
        );
    }


    // =========================================================
    // CREATE FACILITY
    // =========================================================

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @PostMapping
    public ResponseEntity<RecyclingFacility>
            saveFacility(
                    @RequestBody RecyclingFacility facility
            ) {

        return ResponseEntity.ok(
                service.saveFacility(facility)
        );
    }
}