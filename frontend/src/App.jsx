import './App.css'
import { Navigate, NavLink, Route, Routes } from 'react-router'
import DriverListPage from './features/drivers/pages/DriverListPage.jsx'
import DriverDetailPage from './features/drivers/pages/DriverDetailPage.jsx'
import DriverFormPage from './features/drivers/pages/DriverFormPage.jsx'
import TeamListPage from './features/teams/pages/TeamListPage.jsx'
import TeamDetailPage from './features/teams/pages/TeamDetailPage.jsx'
import TeamFormPage from './features/teams/pages/TeamFormPage.jsx'
import SeasonListPage from './features/seasons/pages/SeasonListPage.jsx'
import SeasonDetailPage from './features/seasons/pages/SeasonDetailPage.jsx'
import SeasonFormPage from './features/seasons/pages/SeasonFormPage.jsx'
import CircuitListPage from './features/circuits/pages/CircuitListPage.jsx'
import CircuitDetailPage from './features/circuits/pages/CircuitDetailPage.jsx'
import CircuitFormPage from './features/circuits/pages/CircuitFormPage.jsx'
import ContractListPage from './features/contracts/pages/ContractListPage.jsx'
import ContractDetailPage from './features/contracts/pages/ContractDetailPage.jsx'
import ContractFormPage from './features/contracts/pages/ContractFormPage.jsx'
import RaceListPage from './features/races/pages/RaceListPage.jsx'
import RaceDetailPage from './features/races/pages/RaceDetailPage.jsx'
import RaceFormPage from './features/races/pages/RaceFormPage.jsx'
import RaceResultListPage from './features/raceResults/pages/RaceResultListPage.jsx'
import RaceResultDetailPage from './features/raceResults/pages/RaceResultDetailPage.jsx'
import RaceResultFormPage from './features/raceResults/pages/RaceResultFormPage.jsx'

function App() {
  return (
      <div className="main-container">
        <nav className="main-nav">
          <NavLink to="/drivers">Drivers</NavLink>
          <NavLink to="/teams">Teams</NavLink>
          <NavLink to="/seasons">Seasons</NavLink>
          <NavLink to="/circuits">Circuits</NavLink>
          <NavLink to="/contracts">Contracts</NavLink>
          <NavLink to="/races">Races</NavLink>
          <NavLink to="/race-results">Race results</NavLink>
        </nav>

        <Routes>
          <Route index element={<Navigate to="/drivers" replace />} />

          <Route path="/drivers" element={<DriverListPage />} />
          <Route path="/drivers/new" element={<DriverFormPage />} />
          <Route path="/drivers/:id" element={<DriverDetailPage />} />
          <Route path="/drivers/:id/edit" element={<DriverFormPage />} />

          <Route path="/teams" element={<TeamListPage />} />
          <Route path="/teams/new" element={<TeamFormPage />} />
          <Route path="/teams/:id" element={<TeamDetailPage />} />
          <Route path="/teams/:id/edit" element={<TeamFormPage />} />

          <Route path="/seasons" element={<SeasonListPage />} />
          <Route path="/seasons/new" element={<SeasonFormPage />} />
          <Route path="/seasons/:id" element={<SeasonDetailPage />} />
          <Route path="/seasons/:id/edit" element={<SeasonFormPage />} />

          <Route path="/circuits" element={<CircuitListPage />} />
          <Route path="/circuits/new" element={<CircuitFormPage />} />
          <Route path="/circuits/:id" element={<CircuitDetailPage />} />
          <Route path="/circuits/:id/edit" element={<CircuitFormPage />} />

          <Route path="/contracts" element={<ContractListPage />} />
          <Route path="/contracts/new" element={<ContractFormPage />} />
          <Route path="/contracts/:id" element={<ContractDetailPage />} />
          <Route path="/contracts/:id/edit" element={<ContractFormPage />} />

          <Route path="/races" element={<RaceListPage />} />
          <Route path="/races/new" element={<RaceFormPage />} />
          <Route path="/races/:id" element={<RaceDetailPage />} />
          <Route path="/races/:id/edit" element={<RaceFormPage />} />

          <Route path="/race-results" element={<RaceResultListPage />} />
          <Route path="/race-results/new" element={<RaceResultFormPage />} />
          <Route path="/race-results/:id" element={<RaceResultDetailPage />} />
          <Route path="/race-results/:id/edit" element={<RaceResultFormPage />} />

          <Route path="*" element={<p className="message">Page not found.</p>} />
        </Routes>
      </div>
  )
}

export default App
