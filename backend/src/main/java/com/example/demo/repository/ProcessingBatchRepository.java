package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.ProcessingBatch;
import com.example.demo.entity.ProcessingBatch.BatchStatus;

@Repository
public interface ProcessingBatchRepository
        extends JpaRepository<ProcessingBatch, Long> {

    @Query("""
        SELECT COALESCE(SUM(pb.totalBatchWeight), 0.0)
        FROM ProcessingBatch pb
        WHERE pb.facility.id = :facilityId
          AND pb.status = :status
    """)
    Double getProcessedWeightByFacility(
            @Param("facilityId") Long facilityId,
            @Param("status") BatchStatus status
    );

    List<ProcessingBatch> findByFacilityId(Long facilityId);
}