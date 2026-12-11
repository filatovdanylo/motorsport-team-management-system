package me.backend.features.contract.service;

import jakarta.persistence.EntityManager;
import me.backend.common.PageResponse;
import me.backend.common.Paging;
import me.backend.exception.AlreadyExistsException;
import me.backend.exception.ResourceNotFoundException;
import me.backend.features.contract.DriverContract;
import me.backend.features.contract.dto.CreateDriverContractRequest;
import me.backend.features.contract.dto.DriverContractResponse;
import me.backend.features.contract.dto.UpdateDriverContractRequest;
import me.backend.features.contract.repository.DriverContractRepository;
import me.backend.features.driver.Driver;
import me.backend.features.driver.dto.DriverResponse;
import me.backend.features.driver.service.DriverService;
import me.backend.features.team.Team;
import me.backend.features.team.dto.TeamResponse;
import me.backend.features.team.service.TeamService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class DriverContractService {
    private final DriverContractRepository driverContractRepository;
    private final DriverService driverService;
    private final TeamService teamService;
    private final EntityManager entityManager;

    public DriverContractService(
            DriverContractRepository driverContractRepository,
            DriverService driverService,
            TeamService teamService,
            EntityManager entityManager
    ) {
        this.driverContractRepository = driverContractRepository;
        this.driverService = driverService;
        this.teamService = teamService;
        this.entityManager = entityManager;
    }

    public PageResponse<DriverContractResponse> getAll(Long driverId, Long teamId, int page, int size) {
        Pageable pageable = Paging.of(page, size);

        Page<DriverContract> contracts;
        if (driverId != null && teamId != null) {
            contracts = driverContractRepository.findPageByDriverIdAndTeamIdWithDetails(driverId, teamId, pageable);
        } else if (driverId != null) {
            contracts = driverContractRepository.findPageByDriverIdWithDetails(driverId, pageable);
        } else if (teamId != null) {
            contracts = driverContractRepository.findPageByTeamIdWithDetails(teamId, pageable);
        } else {
            contracts = driverContractRepository.findPageWithDetails(pageable);
        }

        return PageResponse.from(contracts.map(DriverContractService::mapContractToDto));
    }

    public DriverContractResponse getById(long id) {
        return driverContractRepository.findByIdWithDetails(id)
                .map(DriverContractService::mapContractToDto)
                .orElseThrow(() -> new ResourceNotFoundException("Driver contract with id " + id + " not found"));
    }

    @Transactional
    public DriverContractResponse create(CreateDriverContractRequest request) {
        var driverDto = driverService.getDriverById(request.driverId());
        var teamDto = teamService.getTeamById(request.teamId());

        if (driverContractRepository.existsByDriverIdAndTeamIdAndContractStart(
                request.driverId(), request.teamId(), request.contractStart())) {
            throw contractAlreadyExists(request.driverId(), request.teamId(), request.contractStart());
        }

        var newContract = new DriverContract(
                request.driverRole(),
                request.contractStart(),
                request.contractEnd(),
                request.salary(),
                request.status()
        );
        newContract.setDriver(entityManager.getReference(Driver.class, request.driverId()));
        newContract.setTeam(entityManager.getReference(Team.class, request.teamId()));

        driverContractRepository.save(newContract);

        return mapContractToDto(newContract, driverDto, teamDto);
    }

    @Transactional
    public DriverContractResponse update(long id, UpdateDriverContractRequest request) {
        var contract = driverContractRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Driver contract with id " + id + " not found"));

        var driverDto = driverService.getDriverById(request.driverId());
        var teamDto = teamService.getTeamById(request.teamId());

        if (driverContractRepository.existsByDriverIdAndTeamIdAndContractStartAndIdNot(
                request.driverId(), request.teamId(), request.contractStart(), id)) {
            throw contractAlreadyExists(request.driverId(), request.teamId(), request.contractStart());
        }

        contract.setDriverRole(request.driverRole());
        contract.setContractStart(request.contractStart());
        contract.setContractEnd(request.contractEnd());
        contract.setSalary(request.salary());
        contract.setStatus(request.status());
        contract.setDriver(entityManager.getReference(Driver.class, request.driverId()));
        contract.setTeam(entityManager.getReference(Team.class, request.teamId()));

        driverContractRepository.save(contract);

        return mapContractToDto(contract, driverDto, teamDto);
    }

    @Transactional
    public void delete(long id) {
        if (!driverContractRepository.existsById(id)) {
            throw new ResourceNotFoundException("Driver contract with id " + id + " not found");
        }

        driverContractRepository.deleteById(id);
    }

    private static AlreadyExistsException contractAlreadyExists(Long driverId, Long teamId, LocalDate contractStart) {
        return new AlreadyExistsException("Contract for driver with id " + driverId
                + " and team with id " + teamId + " starting on " + contractStart + " already exists");
    }

    private static DriverContractResponse mapContractToDto(
            DriverContract contract,
            DriverResponse driverDto,
            TeamResponse teamDto
    ) {
        return new DriverContractResponse(
                contract.getId(),
                contract.getDriverRole(),
                contract.getContractStart(),
                contract.getContractEnd(),
                contract.getSalary(),
                contract.getStatus(),
                driverDto,
                teamDto
        );
    }

    private static DriverContractResponse mapContractToDto(DriverContract contract) {
        Driver driver = contract.getDriver();
        Team team = contract.getTeam();

        return mapContractToDto(
                contract,
                new DriverResponse(
                        driver.getId(),
                        driver.getFirstName(),
                        driver.getLastName(),
                        driver.getNationality(),
                        driver.getDateOfBirth(),
                        driver.getNumber(),
                        driver.getStatus()
                ),
                new TeamResponse(
                        team.getId(),
                        team.getName(),
                        team.getShortName(),
                        team.getCountry(),
                        team.getFoundedYear(),
                        team.getTeamPrincipal()
                )
        );
    }
}
