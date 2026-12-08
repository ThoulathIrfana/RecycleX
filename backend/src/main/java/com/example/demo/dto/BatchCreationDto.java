package com.example.demo.dto;

import java.util.List;

import lombok.Data;

@Data
public class BatchCreationDto {

    private Long facilityId;

    private List<Long> itemIds;

}