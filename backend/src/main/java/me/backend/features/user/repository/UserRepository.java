package me.backend.features.user.repository;

import me.backend.features.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    @Query("SELECT u FROM User u LEFT JOIN FETCH u.team t WHERE LOWER(u.username) = LOWER(:username)")
    Optional<User> findByUsernameWithTeam(@Param("username") String username);

    @Query("SELECT u FROM User u LEFT JOIN FETCH u.team t WHERE u.id = :id")
    Optional<User> findByIdWithTeam(@Param("id") Long id);

    boolean existsByUsernameIgnoreCase(String username);

    boolean existsByEmailIgnoreCase(String email);

    long countByRole(User.Role role);
}
