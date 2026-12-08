package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.RecyclableItem;

@Repository
public interface RecyclableItemRepository extends JpaRepository<RecyclableItem, Long> {

    List<RecyclableItem> findByBatchId(Long batchId);

    @Query("""
            SELECT i
            FROM RecyclableItem i
            WHERE i.batch IS NULL
            AND (
                i.request.status = 'COLLECTED'
                OR i.request.status = 'APPROVED'
                OR i.request.status = 'UNDER_INSPECTION'
            )
            """)
    List<RecyclableItem> findAvailableForBatching();

}