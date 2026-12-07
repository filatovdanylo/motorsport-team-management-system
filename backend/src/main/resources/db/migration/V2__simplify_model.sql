DROP TABLE race_result;
DROP TABLE race;
DROP TABLE circuit;

ALTER TABLE driver_contract
    DROP COLUMN season_id;

DROP TABLE season;

ALTER TABLE driver_contract
    ADD CONSTRAINT uq_driver_contract_driver_team_start UNIQUE (driver_id, team_id, contract_start);

CREATE INDEX idx_driver_contract_team ON driver_contract (team_id);
