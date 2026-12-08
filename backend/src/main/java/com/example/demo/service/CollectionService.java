package com.example.demo.service;

import com.example.demo.dto.CollectionRequestDto;
import com.example.demo.entity.CollectionRequest;
import com.example.demo.entity.CollectionRequest.RequestStatus;
import com.example.demo.entity.RecyclableItem;
import com.example.demo.entity.RecyclingFacility;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.SystemUser.UserRole;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.CollectionRequestRepository;
import com.example.demo.repository.RecyclableItemRepository;
import com.example.demo.repository.RecyclingFacilityRepository;
import com.example.demo.repository.SystemUserRepository;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CollectionService {

    private final CollectionRequestRepository repository;
    private final SystemUserRepository userRepository;
    private final RecyclableItemRepository itemRepository;
    private final RecyclingFacilityRepository facilityRepository;

    // =========================================================
    // UPDATE CONTRIBUTOR WASTE
    // =========================================================

    @Transactional
    public SystemUser updateContributorWaste(
            Long userId,
            Double organic,
            Double recyclable,
            Double nonRecyclable,
            Double hazardous) {

        SystemUser user =
                userRepository.findById(userId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "User not found"));

        user.setOrganicWaste(
                organic == null ? 0.0 : organic);

        user.setRecyclableWaste(
                recyclable == null ? 0.0 : recyclable);

        user.setNonRecyclableWaste(
                nonRecyclable == null ? 0.0 : nonRecyclable);

        user.setHazardousWaste(
                hazardous == null ? 0.0 : hazardous);

        return userRepository.save(user);
    }

    // =========================================================
    // CREATE COLLECTION REQUEST
    // =========================================================

    @Transactional
    public CollectionRequest createRequest(
            CollectionRequestDto dto,
            Long userId) {

        SystemUser contributor =
                userRepository.findById(userId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "User not found"));

        if (contributor.getRole() != UserRole.CONTRIBUTOR) {

            throw new BusinessValidationException(
                    "Only contributors can create collection requests");
        }

        validateRequest(dto);

        LocalDate scheduledDate =
                parseDate(dto.getScheduledDate());

        double totalWeight =
                dto.getTotalWeightEstimate() == null
                        ? 0.0
                        : dto.getTotalWeightEstimate();

        if (totalWeight < 0) {

            throw new BusinessValidationException(
                    "Total weight cannot be negative");
        }

        CollectionRequest request =
                CollectionRequest.builder()
                        .contributor(contributor)
                        .pickupAddress(
                                dto.getPickupAddress().trim())
                        .scheduledDate(scheduledDate)
                        .status(RequestStatus.SUBMITTED)
                        .totalWeightEstimate(totalWeight)
                        .rewardPointsEarned(0.0)
                        .items(new ArrayList<>())
                        .build();

        if (dto.getItems() != null) {

            for (CollectionRequestDto.RequestItemDto itemDto
                    : dto.getItems()) {

                if (itemDto == null ||
                        itemDto.getMaterialType() == null) {
                    continue;
                }

                double weight =
                        itemDto.getActualWeight() == null
                                ? 0.0
                                : itemDto.getActualWeight();

                if (weight <= 0) {
                    continue;
                }

                RecyclableItem item =
                        RecyclableItem.builder()
                                .request(request)
                                .materialType(
                                        itemDto.getMaterialType())
                                .actualWeight(weight)
                                .build();

                request.getItems().add(item);
            }
        }

        double pending =
                contributor.getPendingWasteKg() == null
                        ? 0.0
                        : contributor.getPendingWasteKg();

        contributor.setPendingWasteKg(
                pending + totalWeight);

        userRepository.save(contributor);

        return repository.save(request);
    }

    // =========================================================
    // UPDATE COLLECTION REQUEST
    // =========================================================

    @Transactional
    public CollectionRequest updateRequest(
            Long requestId,
            CollectionRequestDto dto) {

        CollectionRequest request =
                repository.findById(requestId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Collection request not found"));

        if (request.getStatus() != RequestStatus.SUBMITTED) {

            throw new BusinessValidationException(
                    "Only SUBMITTED collection requests can be edited");
        }

        validateRequest(dto);

        LocalDate scheduledDate =
                parseDate(dto.getScheduledDate());

        double oldWeight =
                request.getTotalWeightEstimate() == null
                        ? 0.0
                        : request.getTotalWeightEstimate();

        double newWeight =
                dto.getTotalWeightEstimate() == null
                        ? 0.0
                        : dto.getTotalWeightEstimate();

        if (newWeight < 0) {

            throw new BusinessValidationException(
                    "Total weight cannot be negative");
        }

        request.setPickupAddress(
                dto.getPickupAddress().trim());

        request.setScheduledDate(
                scheduledDate);

        request.setTotalWeightEstimate(
                newWeight);

        SystemUser contributor =
                request.getContributor();

        if (contributor == null) {

            throw new BusinessValidationException(
                    "Contributor not found");
        }

        double pending =
                contributor.getPendingWasteKg() == null
                        ? 0.0
                        : contributor.getPendingWasteKg();

        double difference =
                newWeight - oldWeight;

        contributor.setPendingWasteKg(
                Math.max(
                        0.0,
                        pending + difference
                )
        );

        userRepository.save(contributor);

        if (request.getItems() == null) {

            request.setItems(
                    new ArrayList<>());

        } else {

            request.getItems().clear();
        }

        if (dto.getItems() != null) {

            for (CollectionRequestDto.RequestItemDto itemDto
                    : dto.getItems()) {

                if (itemDto == null ||
                        itemDto.getMaterialType() == null) {
                    continue;
                }

                double weight =
                        itemDto.getActualWeight() == null
                                ? 0.0
                                : itemDto.getActualWeight();

                if (weight <= 0) {
                    continue;
                }

                RecyclableItem item =
                        RecyclableItem.builder()
                                .request(request)
                                .materialType(
                                        itemDto.getMaterialType())
                                .actualWeight(weight)
                                .build();

                request.getItems().add(item);
            }
        }

        return repository.save(request);
    }

    // =========================================================
    // VALIDATE REQUEST
    // =========================================================

    private void validateRequest(
            CollectionRequestDto dto) {

        if (dto == null) {

            throw new BusinessValidationException(
                    "Collection request data is required");
        }

        // -----------------------------------------------------
        // PICKUP ADDRESS
        // -----------------------------------------------------

        if (dto.getPickupAddress() == null ||
                dto.getPickupAddress().trim().isEmpty()) {

            throw new BusinessValidationException(
                    "Pickup address is required");
        }

        // -----------------------------------------------------
        // SCHEDULED DATE
        // -----------------------------------------------------

        if (dto.getScheduledDate() == null ||
                dto.getScheduledDate().trim().isEmpty()) {

            throw new BusinessValidationException(
                    "Scheduled date is required");
        }

        LocalDate scheduledDate;

        try {

            scheduledDate =
                    LocalDate.parse(
                            dto.getScheduledDate());

        } catch (Exception e) {

            throw new BusinessValidationException(
                    "Invalid scheduled date");
        }

        // -----------------------------------------------------
        // PAST DATE VALIDATION
        //
        // This validation applies only when creating
        // or updating a request.
        //
        // It does NOT run during collection.
        // -----------------------------------------------------

        if (scheduledDate.isBefore(
                LocalDate.now())) {

            throw new BusinessValidationException(
                    "Pickup date cannot be in the past");
        }
    }

    // =========================================================
    // PARSE DATE
    // =========================================================

    private LocalDate parseDate(
            String date) {

        try {

            return LocalDate.parse(date);

        } catch (Exception e) {

            throw new BusinessValidationException(
                    "Invalid scheduled date");
        }
    }

    // =========================================================
    // ASSIGN COLLECTION AGENT
    // =========================================================

    @Transactional
    public CollectionRequest assignAgent(
            Long requestId,
            Long agentId) {

        CollectionRequest request =
                repository.findById(requestId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Request not found"));

        SystemUser agent =
                userRepository.findById(agentId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Agent not found"));

        if (agent.getRole() !=
                UserRole.COLLECTION_AGENT) {

            throw new BusinessValidationException(
                    "Selected user is not a collection agent");
        }

        if (request.getStatus() !=
                RequestStatus.SUBMITTED) {

            throw new BusinessValidationException(
                    "Request cannot be assigned in current status: "
                            + request.getStatus());
        }

        request.setAgent(agent);

        request.setStatus(
                RequestStatus.ASSIGNED);

        return repository.save(request);
    }

    // =========================================================
    // GET AVAILABLE COLLECTION AGENTS
    // =========================================================

    public List<SystemUser> getCollectionAgents() {

        return userRepository.findByRole(
                UserRole.COLLECTION_AGENT);
    }

    // =========================================================
    // GET CONTRIBUTOR REQUESTS
    // =========================================================

    public List<CollectionRequest> getMyRequests(
            Long userId) {

        return repository.findByContributorId(userId);
    }

    // =========================================================
    // GET COLLECTION AGENT TASKS
    // =========================================================

    public List<CollectionRequest> getAgentRequests(
            Long agentId) {

        SystemUser agent =
                userRepository.findById(agentId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Agent not found"));

        if (agent.getRole() !=
                UserRole.COLLECTION_AGENT) {

            throw new BusinessValidationException(
                    "User is not a collection agent");
        }

        return repository.findByAgentId(agentId);
    }

    // =========================================================
    // GET ALL REQUESTS
    // =========================================================

    public List<CollectionRequest> getAllRequests() {

        return repository.findAll();
    }

    // =========================================================
    // GET REQUEST BY ID
    // =========================================================

    public CollectionRequest getRequestById(
            Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new BusinessValidationException(
                                "Request not found"));
    }

    // =========================================================
    // MARK COLLECTION AS COLLECTED
    // =========================================================

    @Transactional
    public CollectionRequest markAsCollected(
            Long requestId,
            Long agentId,
            Long facilityId) {

        // =====================================================
        // FIND REQUEST
        // =====================================================

        CollectionRequest request =
                repository.findById(requestId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Request not found"));

        // =====================================================
        // FIND AGENT
        // =====================================================

        SystemUser agent =
                userRepository.findById(agentId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Agent not found"));

        // =====================================================
        // FIND FACILITY
        // =====================================================

        RecyclingFacility facility =
                facilityRepository.findById(facilityId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Facility not found"));

        // =====================================================
        // CHECK AGENT ROLE
        // =====================================================

        if (agent.getRole() !=
                UserRole.COLLECTION_AGENT) {

            throw new BusinessValidationException(
                    "User is not a collection agent");
        }

        // =====================================================
        // CHECK REQUEST ASSIGNMENT
        // =====================================================

        if (request.getAgent() == null) {

            throw new BusinessValidationException(
                    "This collection request has no assigned agent");
        }

        if (request.getAgent().getId() == null ||
                !request.getAgent()
                        .getId()
                        .equals(agentId)) {

            throw new BusinessValidationException(
                    "This collection request is not assigned to this agent");
        }

        // =====================================================
        // CHECK REQUEST STATUS
        // =====================================================

        if (request.getStatus() !=
                RequestStatus.ASSIGNED) {

            throw new BusinessValidationException(
                    "Only ASSIGNED requests can be collected. "
                            + "Current status: "
                            + request.getStatus());
        }

        // =====================================================
        // FIND CONTRIBUTOR
        // =====================================================

        SystemUser contributor =
                request.getContributor();

        if (contributor == null) {

            throw new BusinessValidationException(
                    "Contributor not found for this collection request");
        }

        // =====================================================
        // CALCULATE ACTUAL WEIGHT
        // =====================================================

        double totalWeight = 0.0;

        if (request.getItems() != null) {

            for (RecyclableItem item :
                    request.getItems()) {

                if (item == null) {
                    continue;
                }

                Double actualWeight =
                        item.getActualWeight();

                if (actualWeight != null &&
                        actualWeight > 0) {

                    totalWeight += actualWeight;
                }
            }
        }

        // =====================================================
        // FALLBACK TO ESTIMATED WEIGHT
        // =====================================================

        if (totalWeight <= 0) {

            Double estimatedWeight =
                    request.getTotalWeightEstimate();

            if (estimatedWeight != null &&
                    estimatedWeight > 0) {

                totalWeight =
                        estimatedWeight;
            }
        }

        // =====================================================
        // VALIDATE WEIGHT
        // =====================================================

        if (totalWeight <= 0) {

            throw new BusinessValidationException(
                    "Cannot collect request because collection weight is zero");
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
                    "Facility capacity must be greater than zero");
        }

        double availableCapacity =
                maxCapacity - currentOccupancy;

        // =====================================================
        // CHECK FACILITY CAPACITY
        // =====================================================

        if (totalWeight > availableCapacity) {

            throw new BusinessValidationException(
                    "Insufficient facility capacity. "
                            + "Available: "
                            + availableCapacity
                            + " kg, Required: "
                            + totalWeight
                            + " kg");
        }

        // =====================================================
        // ASSIGN ITEMS TO FACILITY
        // =====================================================

        if (request.getItems() != null &&
                !request.getItems().isEmpty()) {

            for (RecyclableItem item :
                    request.getItems()) {

                if (item == null) {
                    continue;
                }

                if (item.getActualWeight() != null &&
                        item.getActualWeight() > 0) {

                    item.setFacility(facility);
                }
            }

            itemRepository.saveAll(
                    request.getItems());
        }

        // =====================================================
        // UPDATE FACILITY OCCUPANCY
        // =====================================================

        double newOccupancy =
                currentOccupancy + totalWeight;

        facility.setCurrentOccupancyKg(
                newOccupancy);

        facilityRepository.save(
                facility);

        // =====================================================
        // CLEAR CONTRIBUTOR WASTE
        // =====================================================

        contributor.setOrganicWaste(0.0);

        contributor.setRecyclableWaste(0.0);

        contributor.setNonRecyclableWaste(0.0);

        contributor.setHazardousWaste(0.0);

        // =====================================================
        // UPDATE AGENT BALANCE
        // =====================================================

        double agentBalance =
                agent.getCollectedWasteBalance() == null
                        ? 0.0
                        : agent.getCollectedWasteBalance();

        agent.setCollectedWasteBalance(
                agentBalance + totalWeight);

        // =====================================================
        // UPDATE CONTRIBUTOR TOTAL
        // =====================================================

        double totalContributed =
                contributor.getTotalContributedKg() == null
                        ? 0.0
                        : contributor.getTotalContributedKg();

        contributor.setTotalContributedKg(
                totalContributed + totalWeight);

        // =====================================================
        // REDUCE PENDING WASTE
        // =====================================================

        double pendingWaste =
                contributor.getPendingWasteKg() == null
                        ? 0.0
                        : contributor.getPendingWasteKg();

        double requestEstimate =
                request.getTotalWeightEstimate() == null
                        ? totalWeight
                        : request.getTotalWeightEstimate();

        contributor.setPendingWasteKg(
                Math.max(
                        0.0,
                        pendingWaste - requestEstimate
                )
        );

        // =====================================================
        // SAVE AGENT AND CONTRIBUTOR
        // =====================================================

        userRepository.save(agent);

        userRepository.save(contributor);

        // =====================================================
        // UPDATE REQUEST
        // =====================================================

        request.setAgent(agent);

        request.setStatus(
                RequestStatus.COLLECTED);

        // =====================================================
        // SAVE REQUEST
        // =====================================================

        return repository.save(request);
    }

    // =========================================================
    // REQUEST BULK INSPECTION
    // =========================================================

    @Transactional
    public void requestBulkInspection(
            Long agentId) {

        SystemUser agent =
                userRepository.findById(agentId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Agent not found"));

        if (agent.getRole() !=
                UserRole.COLLECTION_AGENT) {

            throw new BusinessValidationException(
                    "User is not a collection agent");
        }

        List<CollectionRequest> requests =
                repository.findByAgentIdAndStatus(
                        agentId,
                        RequestStatus.COLLECTED);

        if (requests.isEmpty()) {

            throw new BusinessValidationException(
                    "No collected requests found for inspection");
        }

        for (CollectionRequest request :
                requests) {

            request.setStatus(
                    RequestStatus.UNDER_INSPECTION);
        }

        repository.saveAll(
                requests);
    }

    // =========================================================
    // APPROVE INSPECTION
    // =========================================================

    @Transactional
    public CollectionRequest approveInspection(
            Long requestId) {

        CollectionRequest request =
                repository.findById(requestId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Request not found"));

        if (request.getStatus() !=
                RequestStatus.UNDER_INSPECTION) {

            throw new BusinessValidationException(
                    "Only requests under inspection can be approved");
        }

        double totalWeight = 0.0;

        if (request.getItems() != null) {

            for (RecyclableItem item :
                    request.getItems()) {

                if (item.getActualWeight() != null) {

                    totalWeight +=
                            item.getActualWeight();
                }
            }
        }

        double rewardPoints =
                totalWeight * 10.0;

        request.setStatus(
                RequestStatus.APPROVED);

        request.setRewardPointsEarned(
                rewardPoints);

        SystemUser contributor =
                request.getContributor();

        if (contributor == null) {

            throw new BusinessValidationException(
                    "Contributor not found");
        }

        double currentPoints =
                contributor.getRewardPoints() == null
                        ? 0.0
                        : contributor.getRewardPoints();

        contributor.setRewardPoints(
                currentPoints + rewardPoints);

        userRepository.save(
                contributor);

        return repository.save(
                request);
    }

    // =========================================================
    // DELETE REQUEST
    // =========================================================

    @Transactional
    public void deleteRequest(
            Long requestId) {

        CollectionRequest request =
                repository.findById(requestId)
                        .orElseThrow(() ->
                                new BusinessValidationException(
                                        "Collection request not found"));

        if (request.getStatus() !=
                RequestStatus.SUBMITTED) {

            throw new BusinessValidationException(
                    "Only SUBMITTED collection requests can be deleted");
        }

        SystemUser contributor =
                request.getContributor();

        if (contributor != null) {

            double pending =
                    contributor.getPendingWasteKg() == null
                            ? 0.0
                            : contributor.getPendingWasteKg();

            double requestWeight =
                    request.getTotalWeightEstimate() == null
                            ? 0.0
                            : request.getTotalWeightEstimate();

            contributor.setPendingWasteKg(
                    Math.max(
                            0.0,
                            pending - requestWeight
                    )
            );

            userRepository.save(
                    contributor);
        }

        repository.delete(
                request);
    }
}