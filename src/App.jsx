import React, { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import StreamInputForm from './components/StreamInputForm'
import ClipTimelineEditor from './components/ClipTimelineEditor'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ClipProvider } from './contexts/ClipContext'

function AppContent() {
  const { user, loading } = useAuth()
  const [currentView, setCurrentView] = useState('landing')
  const [selectedClip, setSelectedClip] = useState(null)

  useEffect(() => {
    if (user && currentView === 'landing') {
      setCurrentView('dashboard')
    } else if (!user && currentView !== 'landing') {
      setCurrentView('landing')
    }
  }, [user, currentView])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onGetStarted={() => setCurrentView('dashboard')} />
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} onEditClip={setSelectedClip} />
      case 'create':
        return <StreamInputForm onBack={() => setCurrentView('dashboard')} onNavigate={setCurrentView} />
      case 'editor':
        return <ClipTimelineEditor clip={selectedClip} onBack={() => setCurrentView('dashboard')} />
      case 'analytics':
        return <AnalyticsDashboard onBack={() => setCurrentView('dashboard')} />
      default:
        return <Dashboard onNavigate={setCurrentView} onEditClip={setSelectedClip} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <NavBar currentView={currentView} onNavigate={setCurrentView} />
      <main>
        {renderCurrentView()}
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <ClipProvider>
        <AppContent />
      </ClipProvider>
    </AuthProvider>
  )
}

export default App