package com.example.demo.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.demo.entity.SystemUser;
import com.example.demo.repository.SystemUserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        if (userRepository.count() == 0) {

            SystemUser admin = SystemUser.builder()
                    .username("admin")
                    .email("admin@recyclex.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(SystemUser.UserRole.RECYCLING_COORDINATOR)
                    .build();

            SystemUser manager = SystemUser.builder()
                    .username("manager")
                    .email("manager@recyclex.com")
                    .password(passwordEncoder.encode("manager123"))
                    .role(SystemUser.UserRole.FACILITY_MANAGER)
                    .build();

            SystemUser agent = SystemUser.builder()
                    .username("agent")
                    .email("agent@recyclex.com")
                    .password(passwordEncoder.encode("agent123"))
                    .role(SystemUser.UserRole.COLLECTION_AGENT)
                    .collectedWasteBalance(45.5)
                    .build();

            SystemUser contributor = SystemUser.builder()
                    .username("user")
                    .email("user@recyclex.com")
                    .password(passwordEncoder.encode("user123"))
                    .role(SystemUser.UserRole.CONTRIBUTOR)
                    .organicWaste(10.5)
                    .recyclableWaste(5.0)
                    .rewardPoints(250.0)
                    .totalContributedKg(120.0)
                    .pendingWasteKg(15.5)
                    .build();

            userRepository.save(admin);
            userRepository.save(manager);
            userRepository.save(agent);
            userRepository.save(contributor);
        }
    }
}