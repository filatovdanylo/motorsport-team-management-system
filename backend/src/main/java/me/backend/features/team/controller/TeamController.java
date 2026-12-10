package me.backend.features.team.controller;

import jakarta.validation.Valid;
import me.backend.features.team.dto.CreateTeamRequest;
import me.backend.features.team.dto.TeamResponse;
import me.backend.features.team.dto.UpdateTeamRequest;
import me.backend.features.team.service.TeamService;
import me.backend.security.AuthenticatedUser;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {
    private final TeamService teamService;

    public TeamController(TeamService teamService) {
        this.teamService = teamService;
    }

    @GetMapping
    public ResponseEntity<List<TeamResponse>> getAllTeams() {
        return ResponseEntity.ok(teamService.getAllTeams());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamResponse> getTeamById(@PathVariable long id) {
        return ResponseEntity.ok(teamService.getTeamById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("@teamAuth.canUpdate(authentication.principal, id)")
    public ResponseEntity<TeamResponse> updateTeam(
            @PathVariable long id,
            @Valid @RequestBody UpdateTeamRequest request
            ) {
        return ResponseEntity.ok(teamService.updateTeam(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTeam(@PathVariable long id) {
        teamService.deleteTeamById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TeamResponse> createTeam(@Valid @RequestBody CreateTeamRequest createTeamRequest) {
        TeamResponse newTeam = teamService.createTeam(createTeamRequest);

        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(newTeam.id())
                .toUri();

        return ResponseEntity.created(location).body(newTeam);
    }
}
