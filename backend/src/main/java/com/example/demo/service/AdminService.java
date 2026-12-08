package com.example.demo.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.CollectionRequest;
import com.example.demo.entity.ProcessingBatch;
import com.example.demo.entity.RecyclableItem;
import com.example.demo.entity.RecyclingFacility;
import com.example.demo.repository.CollectionRequestRepository;
import com.example.demo.repository.ProcessingBatchRepository;
import com.example.demo.repository.RecyclingFacilityRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final CollectionRequestRepository collectionRepository;
    private final ProcessingBatchRepository batchRepository;
    private final RecyclingFacilityRepository facilityRepository;

    // =========================================================
    // GET GLOBAL DASHBOARD STATISTICS
    // =========================================================

    @Transactional(readOnly = true)
    public Map<String, Object> getGlobalStats() {

        Map<String, Object> stats = new LinkedHashMap<>();

        // =====================================================
        // FETCH LATEST DATABASE DATA
        // =====================================================

        List<CollectionRequest> requests =
                collectionRepository.findAll();

        List<ProcessingBatch> batches =
                batchRepository.findAll();

        List<RecyclingFacility> facilities =
                facilityRepository.findAll();

        // =====================================================
        // VARIABLES
        // =====================================================

        double totalWasteCollected = 0.0;
        double totalWasteRecycled = 0.0;
        double totalRewardsOffered = 0.0;

        long activeRequestsCount = 0;

        Map<String, Double> materialDistribution =
                new LinkedHashMap<>();

        // =====================================================
        // MATERIAL CATEGORIES
        // =====================================================

        materialDistribution.put(
                "RECYCLABLE_DRY",
                0.0
        );

        materialDistribution.put(
                "ORGANIC_WET",
                0.0
        );

        materialDistribution.put(
                "NON_RECYCLABLE",
                0.0
        );

        materialDistribution.put(
                "HAZARDOUS_SPECIAL",
                0.0
        );

        // =====================================================
        // COLLECTION REQUEST ANALYSIS
        // =====================================================

        for (CollectionRequest request : requests) {

            if (request == null) {
                continue;
            }

            CollectionRequest.RequestStatus status =
                    request.getStatus();

            // =================================================
            // TOTAL COLLECTED
            // =================================================
            //
            // Keep the existing business rule.
            //
            // APPROVED
            // COLLECTED
            // UNDER_INSPECTION
            //
            // are treated as historically collected.
            // =================================================

            boolean isCollected =
                    status ==
                            CollectionRequest.RequestStatus.COLLECTED
                    ||
                    status ==
                            CollectionRequest.RequestStatus.UNDER_INSPECTION
                    ||
                    status ==
                            CollectionRequest.RequestStatus.APPROVED;

            if (isCollected &&
                    request.getItems() != null) {

                for (RecyclableItem item :
                        request.getItems()) {

                    if (item == null) {
                        continue;
                    }

                    Double actualWeight =
                            item.getActualWeight();

                    if (actualWeight == null ||
                            actualWeight <= 0) {
                        continue;
                    }

                    double weight = actualWeight;

                    totalWasteCollected += weight;

                    // =================================================
                    // MATERIAL DISTRIBUTION
                    // =================================================

                    if (item.getMaterialType() != null) {

                        String materialType =
                                item.getMaterialType().name();

                        materialDistribution.put(
                                materialType,
                                materialDistribution.getOrDefault(
                                        materialType,
                                        0.0
                                ) + weight
                        );
                    }
                }
            }

            // =================================================
            // REWARDS
            // =================================================

            if (status ==
                    CollectionRequest.RequestStatus.APPROVED) {

                Double rewardPoints =
                        request.getRewardPointsEarned();

                if (rewardPoints != null &&
                        rewardPoints > 0) {

                    totalRewardsOffered +=
                            rewardPoints;
                }
            }

            // =================================================
            // ACTIVE REQUESTS
            // =================================================

            if (status ==
                    CollectionRequest.RequestStatus.SUBMITTED
                    ||
                    status ==
                    CollectionRequest.RequestStatus.ASSIGNED
                    ||
                    status ==
                    CollectionRequest.RequestStatus.COLLECTED
                    ||
                    status ==
                    CollectionRequest.RequestStatus.UNDER_INSPECTION) {

                activeRequestsCount++;
            }
        }

        // =====================================================
        // PROCESSING BATCH ANALYSIS
        // =====================================================

        for (ProcessingBatch batch : batches) {

            if (batch == null) {
                continue;
            }

            ProcessingBatch.BatchStatus batchStatus =
                    batch.getStatus();

            Double batchWeight =
                    batch.getTotalBatchWeight();

            // =================================================
            // ONLY COMPLETED BATCHES ARE RECYCLED
            // =================================================

            if (batchStatus ==
                    ProcessingBatch.BatchStatus.COMPLETED) {

                if (batchWeight != null &&
                        batchWeight > 0) {

                    totalWasteRecycled +=
                            batchWeight;
                }
            }
        }

        // =====================================================
        // FACILITY UTILIZATION
        // =====================================================

        List<Map<String, Object>> facilityUtilization =
                new ArrayList<>();

        for (RecyclingFacility facility :
                facilities) {

            if (facility == null) {
                continue;
            }

            Map<String, Object> facilityData =
                    new LinkedHashMap<>();

            // =================================================
            // CURRENT LOAD
            // =================================================

            double load =
                    facility.getCurrentOccupancyKg() == null
                            ? 0.0
                            : facility.getCurrentOccupancyKg();

            // =================================================
            // CAPACITY
            // =================================================

            double capacity =
                    facility.getMaxCapacityKg() == null
                            ? 0.0
                            : facility.getMaxCapacityKg();

            load = Math.max(0.0, load);
            capacity = Math.max(0.0, capacity);

            // =================================================
            // UTILIZATION
            // =================================================

            double percentage = 0.0;

            if (capacity > 0) {

                percentage =
                        (load / capacity) * 100.0;
            }

            percentage =
                    Math.min(100.0, percentage);

            // =================================================
            // FACILITY RESPONSE
            // =================================================

            facilityData.put(
                    "id",
                    facility.getId()
            );

            facilityData.put(
                    "name",
                    facility.getName()
            );

            facilityData.put(
                    "location",
                    facility.getLocation()
            );

            facilityData.put(
                    "load",
                    round(load)
            );

            facilityData.put(
                    "capacity",
                    round(capacity)
            );

            facilityData.put(
                    "percentage",
                    round(percentage)
            );

            facilityUtilization.add(
                    facilityData
            );
        }

        // =====================================================
        // ENVIRONMENTAL IMPACT
        // =====================================================

        double co2EmissionsPrevented =
                totalWasteRecycled * 2.5;

        double landfillAcresSaved =
                totalWasteRecycled * 0.02;

        double energyUnitsRecovered =
                totalWasteRecycled * 15.0;

        // =====================================================
        // ROUND VALUES
        // =====================================================

        totalWasteCollected =
                round(totalWasteCollected);

        totalWasteRecycled =
                round(totalWasteRecycled);

        totalRewardsOffered =
                round(totalRewardsOffered);

        co2EmissionsPrevented =
                round(co2EmissionsPrevented);

        landfillAcresSaved =
                round(landfillAcresSaved);

        energyUnitsRecovered =
                round(energyUnitsRecovered);

        // =====================================================
        // RESPONSE
        // =====================================================

        stats.put(
                "totalWasteCollected",
                totalWasteCollected
        );

        stats.put(
                "totalWasteRecycled",
                totalWasteRecycled
        );

        stats.put(
                "totalRewardsOffered",
                totalRewardsOffered
        );

        stats.put(
                "activeRequestsCount",
                activeRequestsCount
        );

        stats.put(
                "facilityUtilization",
                facilityUtilization
        );

        stats.put(
                "materialDistribution",
                materialDistribution
        );

        stats.put(
                "co2EmissionsPrevented",
                co2EmissionsPrevented
        );

        stats.put(
                "landfillAcresSaved",
                landfillAcresSaved
        );

        stats.put(
                "energyUnitsRecovered",
                energyUnitsRecovered
        );

        // =====================================================
        // DEBUG
        // =====================================================

        System.out.println(
                "============================================="
        );

        System.out.println(
                "        RECYCLEX ADMIN DASHBOARD"
        );

        System.out.println(
                "============================================="
        );

        System.out.println(
                "Total Waste Collected : "
                        + totalWasteCollected
        );

        System.out.println(
                "Total Waste Recycled  : "
                        + totalWasteRecycled
        );

        System.out.println(
                "Total Rewards Offered : "
                        + totalRewardsOffered
        );

        System.out.println(
                "Active Requests       : "
                        + activeRequestsCount
        );

        System.out.println(
                "Processing Batches    : "
                        + batches.size()
        );

        System.out.println(
                "Collection Requests   : "
                        + requests.size()
        );

        System.out.println(
                "Facilities            : "
                        + facilities.size()
        );

        System.out.println(
                "============================================="
        );

        return stats;
    }

    // =========================================================
    // ROUND DOUBLE
    // =========================================================

    private double round(double value) {

        return Math.round(value * 100.0) / 100.0;
    }
}