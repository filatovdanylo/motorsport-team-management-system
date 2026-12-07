package me.backend.features.contract.repository;

import me.backend.features.contract.DriverContract;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DriverContractRepository extends JpaRepository<DriverContract, Long> {
    @Query("""
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver
            JOIN FETCH dc.team
            """)
    List<DriverContract> findAllWithDetails();

    @Query("""
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team
            WHERE d.id = :driverId
            """)
    List<DriverContract> findAllByDriverIdWithDetails(@Param("driverId") Long driverId);

    @Query("""
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver
            JOIN FETCH dc.team t
            WHERE t.id = :teamId
            """)
    List<DriverContract> findAllByTeamIdWithDetails(@Param("teamId") Long teamId);

    @Query("""
            SELECT dc FROM DriverContract dc
            JOIN FETCH dc.driver d
            JOIN FETCH dc.team t
            WHERE d.id = :driverId AND t.id = :teamId
            """)
    List<DriverContract> findAllByDriverIdAndTeamIdWithDetails(
            @Param("driverId") Long driverId,
            @Param("teamId") Long teamId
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
