package me.backend.features.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @Size(min = 3, max = 50)
        String username,
        @Email
        @Size(max = 255)
        String email,
        @Size(min = 8, max = 72)
        String password
) {}
