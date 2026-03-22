import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'

// Pages
import Dashboard from './pages/Dashboard'
import TemplateMarketplace from './pages/TemplateMarketplace'
import PixelManager from './pages/PixelManager'
import AIPromptGen from './pages/AIPromptGen'
import LandingBuilder from './pages/LandingBuilder'
import PublishedPage from './pages/PublishedPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="templates" element={<TemplateMarketplace />} />
          <Route path="ai-tools" element={<AIPromptGen />} />
          <Route path="pixel-manager" element={<PixelManager />} />
          <Route path="builder" element={<LandingBuilder />} />
        </Route>
        {/* Public Routes */}
        <Route path="/p/:id" element={<PublishedPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
