package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.CollectionRequestDto;
import com.example.demo.entity.CollectionRequest;
import com.example.demo.entity.SystemUser;
import com.example.demo.service.CollectionService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/collections")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class CollectionController {

    private final CollectionService service;

    // =========================================================
    // GET ALL COLLECTION REQUESTS
    // =========================================================

    @PreAuthorize("hasAnyRole('RECYCLING_COORDINATOR','FACILITY_MANAGER')")
    @GetMapping
    public ResponseEntity<List<CollectionRequest>> getAll() {

        return ResponseEntity.ok(service.getAllRequests());
    }

    // =========================================================
    // CREATE COLLECTION REQUEST
    // =========================================================

    @PreAuthorize("hasRole('CONTRIBUTOR')")
    @PostMapping("/{userId}")
    public ResponseEntity<CollectionRequest> createRequest(
            @PathVariable Long userId,
            @RequestBody @Valid CollectionRequestDto dto) {

        return new ResponseEntity<>(
                service.createRequest(dto, userId),
                HttpStatus.CREATED
        );
    }

    // =========================================================
    // GET COLLECTION REQUEST BY ID
    // =========================================================

    @PreAuthorize(
            "hasAnyRole(" +
            "'CONTRIBUTOR'," +
            "'COLLECTION_AGENT'," +
            "'RECYCLING_COORDINATOR'," +
            "'FACILITY_MANAGER'" +
            ")"
    )
    @GetMapping("/{id}")
    public ResponseEntity<CollectionRequest> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.getRequestById(id)
        );
    }

    // =========================================================
    // UPDATE COLLECTION REQUEST
    // =========================================================

    @PreAuthorize("hasRole('CONTRIBUTOR')")
    @PutMapping("/{id}")
    public ResponseEntity<CollectionRequest> updateRequest(
            @PathVariable Long id,
            @RequestBody @Valid CollectionRequestDto dto) {

        return ResponseEntity.ok(
                service.updateRequest(id, dto)
        );
    }

    // =========================================================
    // ASSIGN COLLECTION AGENT
    // Recycling Coordinator
    // =========================================================

    @PreAuthorize("hasRole('RECYCLING_COORDINATOR')")
    @PutMapping("/{id}/assign")
    public ResponseEntity<CollectionRequest> assignAgent(
            @PathVariable Long id,
            @RequestParam Long agentId) {

        return ResponseEntity.ok(
                service.assignAgent(id, agentId)
        );
    }

    // =========================================================
    // GET AVAILABLE COLLECTION AGENTS
    // =========================================================

    @PreAuthorize("hasRole('RECYCLING_COORDINATOR')")
    @GetMapping("/agents")
    public ResponseEntity<List<SystemUser>> getCollectionAgents() {

        return ResponseEntity.ok(
                service.getCollectionAgents()
        );
    }

    // =========================================================
    // GET CONTRIBUTOR REQUESTS
    // =========================================================

    @GetMapping("/my")
    public ResponseEntity<List<CollectionRequest>> getMyRequests(
            @RequestParam Long userId) {

        return ResponseEntity.ok(
                service.getMyRequests(userId)
        );
    }

    // =========================================================
    // GET COLLECTION AGENT TASKS
    // =========================================================

    @PreAuthorize("hasRole('COLLECTION_AGENT')")
    @GetMapping("/agent")
    public ResponseEntity<List<CollectionRequest>> getAgentRequests(
            @RequestParam Long agentId) {

        return ResponseEntity.ok(
                service.getAgentRequests(agentId)
        );
    }

    // =========================================================
    // UPDATE CONTRIBUTOR WASTE
    // =========================================================

    @PreAuthorize("hasRole('CONTRIBUTOR')")
    @PutMapping("/user/{userId}/waste")
    public ResponseEntity<SystemUser> updateContributorWaste(
            @PathVariable Long userId,
            @RequestParam Double organic,
            @RequestParam Double recyclable,
            @RequestParam Double nonRecyclable,
            @RequestParam Double hazardous) {

        return ResponseEntity.ok(
                service.updateContributorWaste(
                        userId,
                        organic,
                        recyclable,
                        nonRecyclable,
                        hazardous
                )
        );
    }

    // =========================================================
    // MARK COLLECTION AS COLLECTED
    // =========================================================

    @PreAuthorize("hasRole('COLLECTION_AGENT')")
    @PutMapping("/{id}/collect")
    public ResponseEntity<CollectionRequest> collect(
            @PathVariable Long id,
            @RequestParam Long agentId,
            @RequestParam Long facilityId) {

        return ResponseEntity.ok(
                service.markAsCollected(
                        id,
                        agentId,
                        facilityId
                )
        );
    }

    // =========================================================
    // REQUEST MANAGER INSPECTION
    // =========================================================

    @PreAuthorize("hasRole('COLLECTION_AGENT')")
    @PostMapping("/agent/{agentId}/request-inspection")
    public ResponseEntity<Void> requestInspection(
            @PathVariable Long agentId) {

        service.requestBulkInspection(agentId);

        return ResponseEntity.ok().build();
    }

    // =========================================================
    // APPROVE INSPECTION
    // =========================================================

    @PreAuthorize("hasRole('FACILITY_MANAGER')")
    @PutMapping("/{id}/approve")
    public ResponseEntity<CollectionRequest> approveInspection(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.approveInspection(id)
        );
    }

    // =========================================================
    // DELETE COLLECTION REQUEST
    // Contributor + Admin
    // =========================================================

    @PreAuthorize("hasAnyRole('ADMIN','CONTRIBUTOR')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteRequest(
            @PathVariable Long id) {

        service.deleteRequest(id);

        return ResponseEntity.ok(
                "CollectionRequest deleted successfully."
        );
    }
}