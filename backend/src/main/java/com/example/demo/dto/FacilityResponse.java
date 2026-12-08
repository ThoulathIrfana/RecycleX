package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FacilityResponse {

    private Long id;

    private String name;

    private String location;

    private Double maxCapacityKg;

    private Double currentOccupancyKg;

    private Double processedWeightKg;
}