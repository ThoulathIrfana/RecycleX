package com.example.demo.entity;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "collection_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({
    "hibernateLazyInitializer",
    "handler"
})
public class CollectionRequest {

    @Id
    @GeneratedValue(
        strategy = GenerationType.IDENTITY
    )
    private Long id;

    // =========================================================
    // CONTRIBUTOR
    // =========================================================

    @ManyToOne
    @JoinColumn(
        name = "contributor_id",
        nullable = false
    )
    private SystemUser contributor;

    // =========================================================
    // COLLECTION AGENT
    // =========================================================

    @ManyToOne
    @JoinColumn(name = "agent_id")
    private SystemUser agent;

    // =========================================================
    // PICKUP ADDRESS
    // =========================================================

    @Column(
        name = "pickup_address",
        nullable = false
    )
    private String pickupAddress;

    // =========================================================
    // SCHEDULED DATE
    //
    // IMPORTANT:
    // Do NOT use @FutureOrPresent here.
    //
    // A request may have been scheduled for an earlier
    // date by the time the collection agent actually
    // collects it.
    //
    // Date validation is handled in CollectionService
    // while creating/updating a request.
    // =========================================================

    @Column(
        name = "scheduled_date",
        nullable = false
    )
    private LocalDate scheduledDate;

    // =========================================================
    // STATUS
    // =========================================================

    @Enumerated(EnumType.STRING)
    @Column(
        nullable = false,
        columnDefinition = "VARCHAR(100)"
    )
    private RequestStatus status;

    // =========================================================
    // TOTAL WEIGHT
    // =========================================================

    @Column(
        name = "total_weight_estimate"
    )
    private Double totalWeightEstimate;

    // =========================================================
    // REWARD POINTS
    // =========================================================

    @Builder.Default
    @Column(
        name = "reward_points_earned"
    )
    private Double rewardPointsEarned = 0.0;

    // =========================================================
    // RECYCLABLE ITEMS
    //
    // orphanRemoval = true is important for UPDATE.
    // When old items are removed from the request,
    // JPA automatically deletes them from the database.
    // =========================================================

    @OneToMany(
        mappedBy = "request",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    @JsonManagedReference(
        value = "request-items"
    )
    private List<RecyclableItem> items;

    // =========================================================
    // REQUEST STATUS
    // =========================================================

    public enum RequestStatus {

        SUBMITTED,

        ASSIGNED,

        COLLECTED,

        UNDER_INSPECTION,

        APPROVED,

        CANCELLED
    }
}