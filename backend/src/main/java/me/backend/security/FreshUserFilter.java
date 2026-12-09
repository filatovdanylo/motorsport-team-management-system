package me.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Optional;
import java.util.function.Function;

public class FreshUserFilter extends OncePerRequestFilter {

    private final Function<Long, Optional<AuthenticatedUser>> userLoader;

    public FreshUserFilter(Function<Long, Optional<AuthenticatedUser>> userLoader) {
        this.userLoader = userLoader;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        Authentication current = SecurityContextHolder.getContext().getAuthentication();

        if (current != null && current.getPrincipal() instanceof AuthenticatedUser principal) {
            Optional<AuthenticatedUser> fresh = userLoader.apply(principal.id());

            if (fresh.isPresent()) {
                AuthenticatedUser user = fresh.get();
                user.eraseCredentials();

                SecurityContext context = SecurityContextHolder.createEmptyContext();
                context.setAuthentication(
                        UsernamePasswordAuthenticationToken.authenticated(user, null, user.getAuthorities())
                );
                SecurityContextHolder.setContext(context);
            } else {
                SecurityContextHolder.clearContext();
                HttpSession session = request.getSession(false);
                if (session != null) {
                    session.invalidate();
                }
            }
        }

        filterChain.doFilter(request, response);
    }
}
