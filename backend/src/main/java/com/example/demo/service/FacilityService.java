package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.FacilityResponse;
import com.example.demo.entity.ProcessingBatch;
import com.example.demo.entity.RecyclingFacility;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.ProcessingBatchRepository;
import com.example.demo.repository.RecyclingFacilityRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FacilityService {

    private final RecyclingFacilityRepository repository;

    private final ProcessingBatchRepository processingBatchRepository;


    // =========================================================
    // GET ALL FACILITIES
    // =========================================================

    @Transactional(readOnly = true)
    public List<FacilityResponse> getAllFacilities() {

        List<RecyclingFacility> facilities =
                repository.findAll();

        List<FacilityResponse> result =
                new ArrayList<>();


        for (RecyclingFacility facility : facilities) {

            Double processedWeight =
                    processingBatchRepository
                            .getProcessedWeightByFacility(
                                    facility.getId(),
                                    ProcessingBatch.BatchStatus.COMPLETED
                            );

            if (processedWeight == null) {
                processedWeight = 0.0;
            }


            Double currentOccupancy =
                    facility.getCurrentOccupancyKg();

            if (currentOccupancy == null) {
                currentOccupancy = 0.0;
            }


            result.add(
                    new FacilityResponse(
                            facility.getId(),
                            facility.getName(),
                            facility.getLocation(),
                            facility.getMaxCapacityKg(),
                            currentOccupancy,
                            processedWeight
                    )
            );
        }

        return result;
    }


    // =========================================================
    // GET SINGLE FACILITY
    // =========================================================

    @Transactional(readOnly = true)
    public FacilityResponse getFacilityStats(Long id) {

        RecyclingFacility facility =
                repository.findById(id)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Facility not found"
                                )
                        );


        Double processedWeight =
                processingBatchRepository
                        .getProcessedWeightByFacility(
                                id,
                                ProcessingBatch.BatchStatus.COMPLETED
                        );

        if (processedWeight == null) {
            processedWeight = 0.0;
        }


        Double currentOccupancy =
                facility.getCurrentOccupancyKg();

        if (currentOccupancy == null) {
            currentOccupancy = 0.0;
        }


        return new FacilityResponse(
                facility.getId(),
                facility.getName(),
                facility.getLocation(),
                facility.getMaxCapacityKg(),
                currentOccupancy,
                processedWeight
        );
    }


    // =========================================================
    // CREATE FACILITY
    // =========================================================

    @Transactional
    public RecyclingFacility saveFacility(
            RecyclingFacility facility) {

        if (facility.getCurrentOccupancyKg() == null) {
            facility.setCurrentOccupancyKg(0.0);
        }

        return repository.save(facility);
    }
}