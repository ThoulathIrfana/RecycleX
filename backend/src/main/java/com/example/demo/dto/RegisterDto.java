package com.example.demo.dto;

import com.example.demo.entity.SystemUser;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterDto {

    private String username;

    private String password;

    private String email;

    private SystemUser.UserRole role;

}