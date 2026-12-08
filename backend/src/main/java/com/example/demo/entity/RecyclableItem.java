package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "recyclable_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class RecyclableItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "request_id", nullable = false)
    @JsonIgnoreProperties({
        "items",
        "hibernateLazyInitializer",
        "handler"
    })
    private CollectionRequest request;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "material_type",
        nullable = false,
        columnDefinition = "VARCHAR(100)"
    )
    private MaterialType materialType;

    @Column(name = "actual_weight")
    private Double actualWeight;

    @Column(name = "quality_grade", length = 20)
    private String qualityGrade;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "facility_id")
    @JsonIgnoreProperties({
        "manager",
        "hibernateLazyInitializer",
        "handler"
    })
    private RecyclingFacility facility;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "batch_id")
    @JsonBackReference(value = "batch-items")
    private ProcessingBatch batch;

    public enum MaterialType {

        ORGANIC_WET(5),
        RECYCLABLE_DRY(10),
        NON_RECYCLABLE(2),
        HAZARDOUS_SPECIAL(20);

        private final int pointsPerKg;

        MaterialType(int pointsPerKg) {
            this.pointsPerKg = pointsPerKg;
        }

        public int getPointsPerKg() {
            return pointsPerKg;
        }
    }
}