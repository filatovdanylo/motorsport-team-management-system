package me.backend.features.user.dto;

import jakarta.validation.constraints.NotNull;
import me.backend.features.user.User;

public record UpdateUserRoleRequest(
        @NotNull
        User.Role role
) {}
