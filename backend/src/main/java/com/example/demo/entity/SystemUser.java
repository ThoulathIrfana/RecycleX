package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "system_users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SystemUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(unique = true, nullable = false)
    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    @Builder.Default
    @Column(name = "reward_points")
    private Double rewardPoints = 0.0;

    @Builder.Default
    @Column(name = "organic_waste")
    private Double organicWaste = 0.0;

    @Builder.Default
    @Column(name = "recyclable_waste")
    private Double recyclableWaste = 0.0;

    @Builder.Default
    @Column(name = "non_recyclable_waste")
    private Double nonRecyclableWaste = 0.0;

    @Builder.Default
    @Column(name = "hazardous_waste")
    private Double hazardousWaste = 0.0;

    @Builder.Default
    @Column(name = "collected_waste_balance")
    private Double collectedWasteBalance = 0.0;

    @Builder.Default
    @Column(name = "total_contributed_kg")
    private Double totalContributedKg = 0.0;

    @Builder.Default
    @Column(name = "pending_waste_kg")
    private Double pendingWasteKg = 0.0;

    public enum UserRole {
        RECYCLING_COORDINATOR,
        FACILITY_MANAGER,
        COLLECTION_AGENT,
        CONTRIBUTOR
    }
}