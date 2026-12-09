package me.backend.features.user.service;

import me.backend.exception.AlreadyExistsException;
import me.backend.exception.ResourceNotFoundException;
import me.backend.features.auth.dto.ChangePasswordRequest;
import me.backend.features.auth.dto.RegisterRequest;
import me.backend.features.team.dto.TeamResponse;
import me.backend.features.user.User;
import me.backend.features.user.dto.UserResponse;
import me.backend.features.user.repository.UserRepository;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse getUserByUsername(String username) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User with username " + username + " not found"));

        return toDto(user);
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {
        String username = request.username();

        if (userRepository.existsByUsernameIgnoreCase(username)) {
            throw new AlreadyExistsException("User with such username already exists");
        }

        String passwordHash = passwordEncoder.encode(request.password());

        var newUser = new User(
                username,
                request.email(),
                passwordHash,
                User.Role.VIEWER,
                OffsetDateTime.now()
        );

        userRepository.save(newUser);

        return toDto(newUser);
    }

    @Transactional
    public void changePassword(ChangePasswordRequest changePasswordRequest, String username) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User with username " + username + " not found"));

        if (!passwordEncoder.matches(
                changePasswordRequest.currentPassword(),
                user.getPasswordHash())) {
            throw new BadCredentialsException("Current password is incorrect");
        }

        String newPasswordHash = passwordEncoder.encode(changePasswordRequest.newPassword());

        user.setPasswordHash(newPasswordHash);
        userRepository.save(user);
    }

    private static UserResponse toDto(User user) {
        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().toString(),
                new TeamResponse(
                        user.getTeam().getId(),
                        user.getTeam().getName(),
                        user.getTeam().getShortName(),
                        user.getTeam().getCountry(),
                        user.getTeam().getFoundedYear(),
                        user.getTeam().getTeamPrincipal()
                ),
                user.getCreatedAt()
        );
    }
}
