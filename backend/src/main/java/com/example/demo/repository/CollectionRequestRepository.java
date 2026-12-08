package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.CollectionRequest;
import com.example.demo.entity.CollectionRequest.RequestStatus;

@Repository
public interface CollectionRequestRepository
        extends JpaRepository<CollectionRequest, Long> {

    // ==========================================
    // GET REQUESTS BY AGENT
    // ==========================================
    List<CollectionRequest> findByAgentId(Long agentId);

    // ==========================================
    // GET REQUESTS BY AGENT AND STATUS
    // ==========================================
    List<CollectionRequest> findByAgentIdAndStatus(
            Long agentId,
            RequestStatus status);

    // ==========================================
    // GET REQUESTS BY CONTRIBUTOR
    // ==========================================
    List<CollectionRequest> findByContributorId(
            Long contributorId);

    // ==========================================
    // GET REQUESTS BY STATUS
    // ==========================================
    List<CollectionRequest> findByStatus(
            RequestStatus status);

    // ==========================================
    // CUSTOM STATUS QUERY
    // ==========================================
    @Query("SELECT c FROM CollectionRequest c WHERE c.status = ?1")
    List<CollectionRequest> findByStatusCustom(
            RequestStatus status);
}