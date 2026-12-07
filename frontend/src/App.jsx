import './App.css'
import { Navigate, NavLink, Route, Routes } from 'react-router'
import DriverListPage from './features/drivers/pages/DriverListPage.jsx'
import DriverDetailPage from './features/drivers/pages/DriverDetailPage.jsx'
import DriverFormPage from './features/drivers/pages/DriverFormPage.jsx'
import TeamListPage from './features/teams/pages/TeamListPage.jsx'
import TeamDetailPage from './features/teams/pages/TeamDetailPage.jsx'
import TeamFormPage from './features/teams/pages/TeamFormPage.jsx'
import ContractListPage from './features/contracts/pages/ContractListPage.jsx'
import ContractDetailPage from './features/contracts/pages/ContractDetailPage.jsx'
import ContractFormPage from './features/contracts/pages/ContractFormPage.jsx'

function App() {
  return (
      <div className="main-container">
        <nav className="main-nav">
          <NavLink to="/drivers">Drivers</NavLink>
          <NavLink to="/teams">Teams</NavLink>
          <NavLink to="/contracts">Contracts</NavLink>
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

          <Route path="/contracts" element={<ContractListPage />} />
          <Route path="/contracts/new" element={<ContractFormPage />} />
          <Route path="/contracts/:id" element={<ContractDetailPage />} />
          <Route path="/contracts/:id/edit" element={<ContractFormPage />} />

          <Route path="*" element={<p className="message">Page not found.</p>} />
        </Routes>
      </div>
  )
}

export default App
