package com.example.demo.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.SystemUser;
import com.example.demo.entity.SystemUser.UserRole;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    private final AdminService adminService;
    private final SystemUserRepository userRepository;

    // =========================================================
    // GLOBAL DASHBOARD STATISTICS
    // =========================================================

    @PreAuthorize(
            "hasAnyRole('RECYCLING_COORDINATOR','FACILITY_MANAGER')")
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getGlobalStats() {

        return ResponseEntity.ok(
                adminService.getGlobalStats()
        );
    }

    // =========================================================
    // GET COLLECTION AGENTS
    // =========================================================

    @PreAuthorize("hasRole('RECYCLING_COORDINATOR')")
    @GetMapping("/agents")
    public ResponseEntity<List<SystemUser>> getCollectionAgents() {

        return ResponseEntity.ok(
                userRepository.findAll()
                        .stream()
                        .filter(user ->
                                user.getRole() ==
                                UserRole.COLLECTION_AGENT)
                        .toList()
        );
    }
}