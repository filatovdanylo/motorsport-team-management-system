package me.backend.features.user.dto;

import jakarta.validation.constraints.Positive;

public record UpdateUserTeamRequest(
        @Positive
        Long teamId
) {}
