package me.backend.features.contract.controller;

import jakarta.validation.Valid;
import me.backend.common.PageResponse;
import me.backend.common.Paging;
import me.backend.features.contract.dto.CreateDriverContractRequest;
import me.backend.features.contract.dto.DriverContractResponse;
import me.backend.features.contract.dto.UpdateDriverContractRequest;
import me.backend.features.contract.service.DriverContractService;
import me.backend.security.AuthenticatedUser;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api/driver-contracts")
public class DriverContractController {
    private final DriverContractService driverContractService;
    public DriverContractController(DriverContractService driverContractService) {
        this.driverContractService = driverContractService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<DriverContractResponse>> getAll(
            @RequestParam(required = false) Long driverId,
            @RequestParam(required = false) Long teamId,
            @RequestParam(defaultValue = "" + Paging.DEFAULT_PAGE) int page,
            @RequestParam(defaultValue = "" + Paging.DEFAULT_SIZE) int size
    ) {
        return ResponseEntity.ok(driverContractService.getAll(driverId, teamId, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DriverContractResponse> getById(@PathVariable long id) {
        return ResponseEntity.ok(driverContractService.getById(id));
    }

    @PostMapping
    @PreAuthorize("@contractAuth.canCreate(authentication.principal, request.teamId())")
    public ResponseEntity<DriverContractResponse> create(@Valid @RequestBody CreateDriverContractRequest request) {
        DriverContractResponse newContract = driverContractService.create(request);

        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(newContract.id())
                .toUri();

        return ResponseEntity.created(location).body(newContract);
    }

    @PutMapping("/{id}")
    @PreAuthorize("@contractAuth.canUpdate(authentication.principal, id, request.teamId())")
    public ResponseEntity<DriverContractResponse> update(
            @PathVariable long id,
            @Valid @RequestBody UpdateDriverContractRequest request
    ) {
        return ResponseEntity.ok(driverContractService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@contractAuth.canDelete(actor, id)")
    public ResponseEntity<Void> delete(@PathVariable long id, @AuthenticationPrincipal AuthenticatedUser actor) {
        driverContractService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
