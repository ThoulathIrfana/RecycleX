package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.ProcessingBatch;
import com.example.demo.entity.RecyclableItem;
import com.example.demo.entity.RecyclingFacility;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.ProcessingBatchRepository;
import com.example.demo.repository.RecyclableItemRepository;
import com.example.demo.repository.RecyclingFacilityRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProcessingService {

    private final ProcessingBatchRepository batchRepository;
    private final RecyclingFacilityRepository facilityRepository;
    private final RecyclableItemRepository itemRepository;

    // =========================================================
    // CREATE PROCESSING BATCH
    // =========================================================

    @Transactional
    public ProcessingBatch createBatch(
            Long facilityId,
            List<Long> itemIds) {

        // =====================================================
        // VALIDATE INPUT
        // =====================================================

        if (facilityId == null) {
            throw new BusinessValidationException(
                    "Facility ID is required");
        }

        if (itemIds == null || itemIds.isEmpty()) {
            throw new BusinessValidationException(
                    "At least one item must be selected");
        }

        // =====================================================
        // FIND FACILITY
        // =====================================================

        RecyclingFacility facility =
                facilityRepository.findById(facilityId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Facility not found"));

        // =====================================================
        // GET SELECTED ITEMS
        // =====================================================

        List<RecyclableItem> items =
                itemRepository.findAllById(itemIds);

        if (items == null || items.isEmpty()) {
            throw new BusinessValidationException(
                    "No valid recyclable items found");
        }

        // Make sure all requested IDs exist

        if (items.size() != itemIds.size()) {
            throw new BusinessValidationException(
                    "One or more selected items were not found");
        }

        // =====================================================
        // CALCULATE TOTAL WEIGHT
        // =====================================================

        double totalWeight = 0.0;

        for (RecyclableItem item : items) {

            if (item == null) {
                continue;
            }

            // -------------------------------------------------
            // ITEM MUST NOT ALREADY BE PROCESSED
            // -------------------------------------------------

            if (item.getBatch() != null) {

                throw new BusinessValidationException(
                        "Item " + item.getId()
                                + " is already in a batch");
            }

            // -------------------------------------------------
            // ITEM MUST BELONG TO SELECTED FACILITY
            // -------------------------------------------------

            if (item.getFacility() == null) {

                throw new BusinessValidationException(
                        "Item " + item.getId()
                                + " is not assigned to a facility");
            }

            if (!item.getFacility().getId().equals(facilityId)) {

                throw new BusinessValidationException(
                        "Item " + item.getId()
                                + " does not belong to the selected facility");
            }

            // -------------------------------------------------
            // ACTUAL WEIGHT
            // -------------------------------------------------

            Double actualWeight =
                    item.getActualWeight();

            if (actualWeight == null ||
                    actualWeight <= 0) {

                throw new BusinessValidationException(
                        "Item " + item.getId()
                                + " has an invalid weight");
            }

            totalWeight += actualWeight;
        }

        // =====================================================
        // VALIDATE TOTAL WEIGHT
        // =====================================================

        if (totalWeight <= 0) {

            throw new BusinessValidationException(
                    "Selected items must have a valid weight");
        }

        // =====================================================
        // FACILITY CAPACITY
        // =====================================================

        double currentOccupancy =
                facility.getCurrentOccupancyKg() == null
                        ? 0.0
                        : facility.getCurrentOccupancyKg();

        double maxCapacity =
                facility.getMaxCapacityKg() == null
                        ? 0.0
                        : facility.getMaxCapacityKg();

        if (maxCapacity <= 0) {

            throw new BusinessValidationException(
                    "Facility maximum capacity is not configured");
        }

        // -----------------------------------------------------
        // IMPORTANT
        // -----------------------------------------------------
        //
        // The selected waste was already added to facility
        // occupancy when the Collection Agent collected it.
        //
        // Therefore:
        //
        // DO NOT DO:
        //
        // currentOccupancy + totalWeight
        //
        // because that double-counts the same waste.
        //
        // Instead, make sure the selected batch weight is not
        // greater than the current facility occupancy.
        //
        // -----------------------------------------------------

        if (totalWeight > currentOccupancy) {

            throw new BusinessValidationException(
                    "Selected batch weight exceeds current facility occupancy");
        }

        // =====================================================
        // CREATE PROCESSING BATCH
        // =====================================================

        ProcessingBatch batch =
                ProcessingBatch.builder()
                        .facility(facility)
                        .startDate(LocalDateTime.now())
                        .status(
                                ProcessingBatch.BatchStatus.IN_PROGRESS)
                        .totalBatchWeight(totalWeight)
                        .build();

        ProcessingBatch savedBatch =
                batchRepository.save(batch);

        // =====================================================
        // ASSIGN ITEMS TO BATCH
        // =====================================================

        for (RecyclableItem item : items) {

            item.setBatch(savedBatch);

            // Keep the original facility
            item.setFacility(facility);
        }

        itemRepository.saveAll(items);

        // =====================================================
        // IMPORTANT:
        // DO NOT CHANGE FACILITY OCCUPANCY HERE
        // =====================================================
        //
        // Facility occupancy was already increased during
        // collection.
        //
        // It will be reduced only when the processing batch
        // is completed.
        //
        // =====================================================

        System.out.println(
                "============================================="
        );

        System.out.println(
                "        PROCESSING BATCH CREATED"
        );

        System.out.println(
                "============================================="
        );

        System.out.println(
                "Batch ID       : "
                        + savedBatch.getId()
        );

        System.out.println(
                "Facility       : "
                        + facility.getName()
        );

        System.out.println(
                "Facility ID    : "
                        + facility.getId()
        );

        System.out.println(
                "Batch Weight   : "
                        + totalWeight
                        + " kg"
        );

        System.out.println(
                "Current Load   : "
                        + currentOccupancy
                        + " kg"
        );

        System.out.println(
                "Maximum Load   : "
                        + maxCapacity
                        + " kg"
        );

        System.out.println(
                "Selected Items : "
                        + items.size()
        );

        System.out.println(
                "============================================="
        );

        return savedBatch;
    }

    // =========================================================
    // COMPLETE PROCESSING BATCH
    // =========================================================

    @Transactional
    public ProcessingBatch completeBatch(Long batchId) {

        // =====================================================
        // VALIDATE BATCH ID
        // =====================================================

        if (batchId == null) {

            throw new BusinessValidationException(
                    "Batch ID is required");
        }

        // =====================================================
        // FIND BATCH
        // =====================================================

        ProcessingBatch batch =
                batchRepository.findById(batchId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Batch not found"));

        // =====================================================
        // CHECK STATUS
        // =====================================================

        if (batch.getStatus() !=
                ProcessingBatch.BatchStatus.IN_PROGRESS) {

            throw new BusinessValidationException(
                    "Only in-progress batches can be completed");
        }

        // =====================================================
        // GET BATCH WEIGHT
        // =====================================================

        double batchWeight =
                batch.getTotalBatchWeight() == null
                        ? 0.0
                        : batch.getTotalBatchWeight();

        if (batchWeight <= 0) {

            throw new BusinessValidationException(
                    "Processing batch has invalid weight");
        }

        // =====================================================
        // GET FACILITY
        // =====================================================

        RecyclingFacility facility =
                batch.getFacility();

        // =====================================================
        // COMPLETE BATCH
        // =====================================================

        batch.setStatus(
                ProcessingBatch.BatchStatus.COMPLETED);

        batch.setEndDate(
                LocalDateTime.now());

        // =====================================================
        // UPDATE FACILITY OCCUPANCY
        // =====================================================

        if (facility != null) {

            double currentOccupancy =
                    facility.getCurrentOccupancyKg() == null
                            ? 0.0
                            : facility.getCurrentOccupancyKg();

            double newOccupancy =
                    Math.max(
                            0.0,
                            currentOccupancy - batchWeight);

            facility.setCurrentOccupancyKg(
                    newOccupancy);

            facilityRepository.save(facility);

            System.out.println(
                    "============================================="
            );

            System.out.println(
                    "        PROCESSING BATCH COMPLETED"
            );

            System.out.println(
                    "============================================="
            );

            System.out.println(
                    "Batch ID          : "
                            + batch.getId()
            );

            System.out.println(
                    "Facility          : "
                            + facility.getName()
            );

            System.out.println(
                    "Processed Weight  : "
                            + batchWeight
                            + " kg"
            );

            System.out.println(
                    "Previous Load     : "
                            + currentOccupancy
                            + " kg"
            );

            System.out.println(
                    "Remaining Load    : "
                            + newOccupancy
                            + " kg"
            );

            System.out.println(
                    "============================================="
            );
        }

        // =====================================================
        // SAVE BATCH
        // =====================================================

        return batchRepository.save(batch);
    }

    // =========================================================
    // GET ALL PROCESSING BATCHES
    // =========================================================

    @Transactional(readOnly = true)
    public List<ProcessingBatch> getAllBatches() {

        List<ProcessingBatch> batches =
                batchRepository.findAll();

        if (batches == null) {

            return new ArrayList<>();
        }

        return batches;
    }

    // =========================================================
    // GET AVAILABLE ITEMS
    // =========================================================

    @Transactional(readOnly = true)
    public List<RecyclableItem> getAvailableItems() {

        List<RecyclableItem> items =
                itemRepository.findAvailableForBatching();

        if (items == null) {

            return new ArrayList<>();
        }

        return items;
    }

    // =========================================================
    // GET ALL ITEMS FOR PROCESSING
    // =========================================================

    @Transactional(readOnly = true)
    public List<RecyclableItem> getAllItemsForProcessing() {

        List<RecyclableItem> items =
                itemRepository.findAvailableForBatching();

        if (items == null) {

            return new ArrayList<>();
        }

        return items;
    }
}