package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.BatchCreationDto;
import com.example.demo.entity.ProcessingBatch;
import com.example.demo.entity.RecyclableItem;
import com.example.demo.service.ProcessingService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/processing")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ProcessingController {

    private final ProcessingService service;

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @PostMapping("/batch")
    public ResponseEntity<ProcessingBatch> createBatch(
            @RequestBody BatchCreationDto dto) {

        return ResponseEntity.ok(
                service.createBatch(dto.getFacilityId(), dto.getItemIds()));
    }

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @PutMapping("/batch/{id}/complete")
    public ResponseEntity<ProcessingBatch> completeBatch(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.completeBatch(id));
    }

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @GetMapping("/batches")
    public ResponseEntity<List<ProcessingBatch>> getAllBatches() {

        return ResponseEntity.ok(service.getAllBatches());
    }

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @GetMapping("/available-items")
    public ResponseEntity<List<RecyclableItem>> getAvailableItems() {

        return ResponseEntity.ok(service.getAvailableItems());
    }

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @GetMapping("/all-items")
    public ResponseEntity<List<RecyclableItem>> getAllItems() {

        return ResponseEntity.ok(service.getAllItemsForProcessing());
    }
}