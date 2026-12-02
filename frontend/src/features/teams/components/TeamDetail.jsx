function TeamDetail({ team }) {
  return (
      <dl className="detail-grid">
        <dt>Short name</dt>
        <dd>{team.shortName}</dd>

        <dt>Name</dt>
        <dd>{team.name}</dd>

        <dt>Country</dt>
        <dd>{team.country}</dd>

        <dt>Founded year</dt>
        <dd>{team.foundedYear ?? '—'}</dd>

        <dt>Team principal</dt>
        <dd>{team.teamPrincipal ?? '—'}</dd>
      </dl>
  )
}

export default TeamDetail
