package me.backend.features.contract.service;

import me.backend.security.AuthenticatedUser;
import org.springframework.stereotype.Component;

import java.util.Objects;

@Component("contractAuth")
public class ContractAccessPolicy {
    private final DriverContractService service;
    public ContractAccessPolicy(DriverContractService service) {
        this.service = service;
    }

    public boolean canCreate(AuthenticatedUser actor, long teamId) {
        if (actor.isAdmin()) return true;
        return actor.isManager() && Objects.equals(actor.teamId(), teamId);
    }

    public boolean canUpdate(AuthenticatedUser actor, long contractId, long newTeamId) {
        if (actor.isAdmin()) return true;

        var contract = service.getById(contractId);
        return actor.isManager()
                && Objects.equals(actor.teamId(), newTeamId)
                && Objects.equals(newTeamId, contract.team().id());
    }

    public boolean canDelete(AuthenticatedUser actor, long contractId) {
        if (actor.isAdmin()) return true;

        var contract = service.getById(contractId);
        return actor.isManager() && Objects.equals(contract.team().id(), actor.teamId());
    }
}
