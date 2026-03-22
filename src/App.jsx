import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'

// Pages
import Dashboard from './pages/Dashboard'
import TemplateMarketplace from './pages/TemplateMarketplace'
import PixelManager from './pages/PixelManager'
import AIPromptGen from './pages/AIPromptGen'
import LandingBuilder from './pages/LandingBuilder'
import PublishedPage from './pages/PublishedPage'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Authentication Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected Dashboard Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="templates" element={<TemplateMarketplace />} />
            <Route path="ai-tools" element={<AIPromptGen />} />
            <Route path="pixel-manager" element={<PixelManager />} />
            <Route path="builder" element={<LandingBuilder />} />
          </Route>
          
          {/* Public View Routes */}
          <Route path="/p/:id" element={<PublishedPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
