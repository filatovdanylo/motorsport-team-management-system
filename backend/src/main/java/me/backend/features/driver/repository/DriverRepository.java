package me.backend.features.driver.repository;

import me.backend.features.driver.Driver;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface DriverRepository extends JpaRepository<Driver, Long> {
    Optional<Driver> findByNumber(Integer number);

    boolean existsByNumber(Integer number);

    boolean existsByNumberAndIdNot(Integer number, Long id);

    @Query(value = """
            SELECT d FROM Driver d
            ORDER BY d.lastName, d.firstName, d.id
            """,
            countQuery = "SELECT COUNT(d) FROM Driver d")
    Page<Driver> findPage(Pageable pageable);

    @Query("""
            SELECT d FROM Driver d
            ORDER BY d.lastName, d.firstName, d.id
            """)
    List<Driver> findAllSorted();
}
