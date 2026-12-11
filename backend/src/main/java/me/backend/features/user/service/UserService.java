package me.backend.features.user.service;

import jakarta.persistence.EntityManager;
import me.backend.common.PageResponse;
import me.backend.common.Paging;
import me.backend.exception.AlreadyExistsException;
import me.backend.exception.ConflictException;
import me.backend.exception.FieldValidationException;
import me.backend.exception.ResourceNotFoundException;
import me.backend.features.auth.dto.ChangePasswordRequest;
import me.backend.features.auth.dto.RegisterRequest;
import me.backend.features.team.Team;
import me.backend.features.team.dto.TeamResponse;
import me.backend.features.team.service.TeamService;
import me.backend.features.user.User;
import me.backend.features.user.dto.UserResponse;
import me.backend.features.user.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TeamService teamService;
    private final EntityManager entityManager;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            TeamService teamService,
            EntityManager entityManager
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.teamService = teamService;
        this.entityManager = entityManager;
    }

    @Transactional(readOnly = true)
    public PageResponse<UserResponse> getUsers(int page, int size) {
        return PageResponse.from(
                userRepository.findPageWithTeam(Paging.of(page, size)).map(UserService::toDto)
        );
    }

    @Transactional(readOnly = true)
    public UserResponse getUserById(long id) {
        return userRepository.findByIdWithTeam(id)
                .map(UserService::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + id + " not found"));
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByUsernameIgnoreCase(request.username())) {
            throw new AlreadyExistsException("User with such username already exists");
        }
        if (userRepository.existsByEmailIgnoreCase(request.email())) {
            throw new AlreadyExistsException("User with such email already exists");
        }

        return toDto(createUser(request.username(), request.email(), request.password(), User.Role.VIEWER));
    }

    @Transactional
    public boolean createAdminIfAbsent(String username, String email, String password) {
        if (userRepository.countByRole(User.Role.ADMIN) > 0) {
            return false;
        }

        createUser(username, email, password, User.Role.ADMIN);
        return true;
    }

    @Transactional
    public void changePassword(long userId, ChangePasswordRequest request) {
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + userId + " not found"));

        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw new FieldValidationException("currentPassword", "Current password is incorrect");
        }

        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
    }

    @Transactional
    public UserResponse changeRole(long id, User.Role newRole) {
        var user = findWithTeamOrThrow(id);

        if (user.getRole() == User.Role.ADMIN && newRole != User.Role.ADMIN) {
            requireAnotherAdmin("Cannot remove the role of the last admin");
        }

        user.setRole(newRole);
        if (newRole != User.Role.MANAGER) {
            user.setTeam(null);
        }

        return toDto(user);
    }

    @Transactional
    public UserResponse assignTeam(long id, Long teamId) {
        var user = findWithTeamOrThrow(id);

        if (teamId == null) {
            user.setTeam(null);
            return toDto(user);
        }

        if (user.getRole() != User.Role.MANAGER) {
            throw new ConflictException("Only users with the MANAGER role can be assigned to a team");
        }

        teamService.getTeamById(teamId);
        user.setTeam(entityManager.getReference(Team.class, teamId));

        return toDto(user);
    }

    @Transactional
    public void deleteUser(long id, long actorId) {
        var user = findWithTeamOrThrow(id);

        if (id == actorId) {
            throw new ConflictException("You cannot delete your own account");
        }
        if (user.getRole() == User.Role.ADMIN) {
            requireAnotherAdmin("Cannot delete the last admin");
        }

        userRepository.delete(user);
    }

    private User findWithTeamOrThrow(long id) {
        return userRepository.findByIdWithTeam(id)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + id + " not found"));
    }

    private void requireAnotherAdmin(String message) {
        if (userRepository.countByRole(User.Role.ADMIN) <= 1) {
            throw new ConflictException(message);
        }
    }

    private User createUser(String username, String email, String password, User.Role role) {
        var user = new User(
                username,
                email,
                passwordEncoder.encode(password),
                role,
                OffsetDateTime.now()
        );

        try {
            return userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException ex) {
            throw new AlreadyExistsException("User with such username or email already exists", ex);
        }
    }

    private static UserResponse toDto(User user) {
        var team = user.getTeam();

        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name(),
                team == null ? null : new TeamResponse(
                        team.getId(),
                        team.getName(),
                        team.getShortName(),
                        team.getCountry(),
                        team.getFoundedYear(),
                        team.getTeamPrincipal()
                ),
                user.getCreatedAt()
        );
    }
}
