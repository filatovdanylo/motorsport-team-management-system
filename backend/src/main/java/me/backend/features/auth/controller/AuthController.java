package me.backend.features.auth.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import me.backend.features.auth.dto.ChangePasswordRequest;
import me.backend.features.auth.dto.LoginRequest;
import me.backend.features.auth.dto.RegisterRequest;
import me.backend.features.auth.service.AuthService;
import me.backend.features.user.dto.UserResponse;
import me.backend.features.user.service.UserService;
import me.backend.security.AuthenticatedUser;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserService userService;
    private final SecurityContextRepository securityContextRepository;
    private final SecurityContextLogoutHandler logoutHandler
            = new SecurityContextLogoutHandler();

    public AuthController(
            AuthService authService,
            UserService userService,
            SecurityContextRepository securityContextRepository
    ) {
        this.authService = authService;
        this.userService = userService;
        this.securityContextRepository = securityContextRepository;
    }

    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken token) {
        return token;
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(
            @RequestBody @Valid LoginRequest loginRequest,
            HttpServletRequest request,
            HttpServletResponse response
    ) {
        SecurityContext context = authService.authenticate(loginRequest.username(), loginRequest.password());

        if (request.getSession(false) != null) {
            request.changeSessionId();
        }
        securityContextRepository.saveContext(context, request, response);

        var principal = (AuthenticatedUser) context.getAuthentication().getPrincipal();

        return ResponseEntity.ok(userService.getUserById(principal.id()));
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody @Valid RegisterRequest registerRequest) {
        var newUser = userService.register(registerRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(newUser);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            Authentication authentication,
            HttpServletRequest request,
            HttpServletResponse response
    ) {
        logoutHandler.logout(request, response, authentication);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(@AuthenticationPrincipal AuthenticatedUser actor) {
        return ResponseEntity.ok(userService.getUserById(actor.id()));
    }

    @PutMapping("/password")
    public ResponseEntity<Void> changePassword(
            @RequestBody @Valid ChangePasswordRequest changePasswordRequest,
            @AuthenticationPrincipal AuthenticatedUser actor
    ) {
        userService.changePassword(actor.id(), changePasswordRequest);

        return ResponseEntity.noContent().build();
    }
}
