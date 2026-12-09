package me.backend.features.user.service;

import me.backend.features.user.User;
import me.backend.features.user.repository.UserRepository;
import me.backend.security.AuthenticatedUser;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;
    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByUsernameWithTeam(username)
                .map(CustomUserDetailsService::toPrincipal)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    @Transactional(readOnly = true)
    public Optional<AuthenticatedUser> loadAuthenticatedUserById(Long id) {
        return userRepository.findByIdWithTeam(id)
                .map(CustomUserDetailsService::toPrincipal);
    }

    private static AuthenticatedUser toPrincipal(User user) {
        return new AuthenticatedUser(
                user.getId(),
                user.getUsername(),
                user.getPasswordHash(),
                user.getRole().name(),
                user.getTeam() == null ? null : user.getTeam().getId()
        );
    }
}
