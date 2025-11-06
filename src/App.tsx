// src/App.tsx
import { Routes, Route } from 'react-router-dom'
import WelcomePage from './pages/WelcomePages'
import AddMetricsPage from './pages/AddMetricsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/add-metrics" element={<AddMetricsPage />} />
    </Routes>
  )
}
export default App