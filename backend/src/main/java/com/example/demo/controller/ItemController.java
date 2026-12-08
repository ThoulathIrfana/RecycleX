package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.RecyclableItem;
import com.example.demo.service.ItemService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ItemController {

    private final ItemService service;

    @PreAuthorize("hasRole('COLLECTION_AGENT')")
    @PutMapping("/{id}/weight")
    public ResponseEntity<RecyclableItem> updateItemWeight(
            @PathVariable Long id,
            @RequestParam Double weight,
            @RequestParam String grade) {

        return ResponseEntity.ok(
                service.updateItemWeight(id, weight, grade));
    }
}