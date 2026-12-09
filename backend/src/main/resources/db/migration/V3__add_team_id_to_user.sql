ALTER TABLE users
    ADD COLUMN team_id BIGINT NULL,
    ADD CONSTRAINT fk_users_team FOREIGN KEY (team_id)
        REFERENCES team (id) ON DELETE SET NULL;

CREATE INDEX idx_users_team ON users (team_id);