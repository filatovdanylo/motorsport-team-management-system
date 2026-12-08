package me.backend.features.user.dto;

import me.backend.features.team.dto.TeamResponse;

import java.time.OffsetDateTime;

public record UserResponse(
        Long id,
        String username,
        String email,
        String role,
        TeamResponse team,
        OffsetDateTime createdAt
) {
}
