package me.backend.features.auth.dto;

import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(
        @Size(min = 3, max = 50)
        String username,
        @Size(min = 8, max = 72)
        String currentPassword,
        @Size(min = 8, max = 72)
        String newPassword
) {
}
