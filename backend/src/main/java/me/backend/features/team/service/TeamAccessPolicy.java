package me.backend.features.team.service;

import me.backend.security.AuthenticatedUser;
import org.springframework.stereotype.Component;

import java.util.Objects;

@Component("teamAuth")
public class TeamAccessPolicy {
    public boolean canUpdate(AuthenticatedUser actor, long teamId) {
        if (actor.isAdmin()) return true;
        return actor.isManager() && Objects.equals(actor.teamId(), teamId);
    }

}
