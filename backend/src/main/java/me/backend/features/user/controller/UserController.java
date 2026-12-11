package me.backend.features.user.controller;

import jakarta.validation.Valid;
import me.backend.common.PageResponse;
import me.backend.common.Paging;
import me.backend.features.user.dto.UpdateUserRoleRequest;
import me.backend.features.user.dto.UpdateUserTeamRequest;
import me.backend.features.user.dto.UserResponse;
import me.backend.features.user.service.UserService;
import me.backend.security.AuthenticatedUser;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<UserResponse>> getUsers(
            @RequestParam(defaultValue = "" + Paging.DEFAULT_PAGE) int page,
            @RequestParam(defaultValue = "" + Paging.DEFAULT_SIZE) int size
    ) {
        return ResponseEntity.ok(userService.getUsers(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PutMapping("/{id}/role")
    public ResponseEntity<UserResponse> changeRole(
            @PathVariable long id,
            @Valid @RequestBody UpdateUserRoleRequest request
    ) {
        return ResponseEntity.ok(userService.changeRole(id, request.role()));
    }

    @PutMapping("/{id}/team")
    public ResponseEntity<UserResponse> assignTeam(
            @PathVariable long id,
            @Valid @RequestBody UpdateUserTeamRequest request
    ) {
        return ResponseEntity.ok(userService.assignTeam(id, request.teamId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable long id, @AuthenticationPrincipal AuthenticatedUser actor) {
        userService.deleteUser(id, actor.id());

        return ResponseEntity.noContent().build();
    }
}
