package me.backend.features.contract.repository;

import me.backend.features.contract.DriverContract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Optional;

public interface DriverContractRepository extends JpaRepository<DriverContract, Long> {
    @Query(value = """
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team t
            ORDER BY dc.contractStart DESC, d.lastName, dc.id
            """,
            countQuery = "SELECT COUNT(dc) FROM DriverContract dc")
    Page<DriverContract> findPageWithDetails(Pageable pageable);

    @Query(value = """
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team t
            WHERE d.id = :driverId
            ORDER BY dc.contractStart DESC, d.lastName, dc.id
            """,
            countQuery = "SELECT COUNT(dc) FROM DriverContract dc WHERE dc.driver.id = :driverId")
    Page<DriverContract> findPageByDriverIdWithDetails(@Param("driverId") Long driverId, Pageable pageable);

    @Query(value = """
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team t
            WHERE t.id = :teamId
            ORDER BY dc.contractStart DESC, d.lastName, dc.id
            """,
            countQuery = "SELECT COUNT(dc) FROM DriverContract dc WHERE dc.team.id = :teamId")
    Page<DriverContract> findPageByTeamIdWithDetails(@Param("teamId") Long teamId, Pageable pageable);

    @Query(value = """
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team t
            WHERE d.id = :driverId AND t.id = :teamId
            ORDER BY dc.contractStart DESC, d.lastName, dc.id
            """,
            countQuery = """
                    SELECT COUNT(dc) FROM DriverContract dc
                    WHERE dc.driver.id = :driverId AND dc.team.id = :teamId
                    """)
    Page<DriverContract> findPageByDriverIdAndTeamIdWithDetails(
            @Param("driverId") Long driverId,
            @Param("teamId") Long teamId,
            Pageable pageable
    );

    @Query("""
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver
            JOIN FETCH dc.team
            WHERE dc.id = :id
            """)
    Optional<DriverContract> findByIdWithDetails(@Param("id") Long id);

    boolean existsByDriverIdAndTeamIdAndContractStart(Long driverId, Long teamId, LocalDate contractStart);

    boolean existsByDriverIdAndTeamIdAndContractStartAndIdNot(
            Long driverId, Long teamId, LocalDate contractStart, Long id);
}
