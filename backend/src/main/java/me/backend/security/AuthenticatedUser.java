package me.backend.security;

import org.springframework.security.core.CredentialsContainer;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public final class AuthenticatedUser implements UserDetails, CredentialsContainer {
    private static final long serialVersionUID = 1L;

    private final Long id;
    private final String username;
    private final String role;
    private final Long teamId;
    private String password;

    public AuthenticatedUser(Long id, String username, String password, String role, Long teamId) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.role = role;
        this.teamId = teamId;
    }

    public Long id() {
        return id;
    }

    public String role() {
        return role;
    }

    public Long teamId() {
        return teamId;
    }

    public boolean isAdmin() {
        return "ADMIN".equalsIgnoreCase(role);
    }

    public boolean isManager() {
        return "MANAGER".equalsIgnoreCase(role);
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role));
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public void eraseCredentials() {
        this.password = null;
    }
}
