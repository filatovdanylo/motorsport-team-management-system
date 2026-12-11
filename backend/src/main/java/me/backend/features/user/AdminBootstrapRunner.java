package me.backend.features.user;

import lombok.extern.slf4j.Slf4j;
import me.backend.features.user.service.UserService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;

@Slf4j
@Component
public class AdminBootstrapRunner implements ApplicationRunner {
    private final UserService userService;
    private final String username;
    private final String email;
    private final String password;

    public AdminBootstrapRunner(
            UserService userService,
            @Value("${ADMIN_USERNAME:}") String username,
            @Value("${ADMIN_EMAIL:}") String email,
            @Value("${ADMIN_PASSWORD:}") String password
    ) {
        this.userService = userService;
        this.username = username;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (username.isBlank() || email.isBlank() || password.isBlank()) {
            log.info("ADMIN_USERNAME, ADMIN_EMAIL or ADMIN_PASSWORD not set, skipping admin bootstrap");
            return;
        }

        if (username.length() < 3 || username.length() > 50 || password.length() < 8
                || password.getBytes(StandardCharsets.UTF_8).length > 72) {
            log.warn("Admin bootstrap skipped: username must be 3-50 characters and password 8-72 characters (max 72 bytes)");
            return;
        }

        try {
            if (userService.createAdminIfAbsent(username, email, password)) {
                log.info("Created initial admin user '{}'", username);
            }
        } catch (RuntimeException ex) {
            log.warn("Admin bootstrap failed: {}", ex.getMessage());
        }
    }
}
