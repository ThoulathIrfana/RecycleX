package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.RecyclableItem;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.RecyclableItemRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ItemService {

    private final RecyclableItemRepository repository;

    public RecyclableItem updateItemWeight(Long itemId, Double weight, String grade) {

        RecyclableItem item = repository.findById(itemId)
                .orElseThrow(() ->
                        new BusinessValidationException("Item not found"));

        item.setActualWeight(weight);
        item.setQualityGrade(grade);

        return repository.save(item);
    }

    public List<RecyclableItem> getItemsByBatch(Long batchId) {
        return repository.findByBatchId(batchId);
    }
}