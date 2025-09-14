import React, { useState } from 'react'
import { Menu, X, Zap, User, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import AuthModal from './AuthModal'

const NavBar = ({ currentView, onNavigate }) => {
  const { user, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
    onNavigate('dashboard')
  }

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    onNavigate('landing')
  }

  return (
    <>
      <nav className="bg-surface shadow-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => onNavigate(user ? 'dashboard' : 'landing')}
            >
              <Zap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text">StreamClipper AI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {user ? (
                <>
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className={`text-sm font-medium transition-colors ${
                      currentView === 'dashboard' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => onNavigate('create')}
                    className={`text-sm font-medium transition-colors ${
                      currentView === 'create' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    Create Clip
                  </button>
                  <button
                    onClick={() => onNavigate('analytics')}
                    className={`text-sm font-medium transition-colors ${
                      currentView === 'analytics' ? 'text-primary' : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    Analytics
                  </button>
                  
                  {/* User Menu */}
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-primary"
                    >
                      <User className="h-5 w-5" />
                      <span>{user.username}</span>
                    </button>
                    
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-modal border border-gray-200">
                        <div className="py-1">
                          <div className="px-4 py-2 text-sm text-gray-500 border-b">
                            {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)} Plan
                          </div>
                          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                          </button>
                          <button 
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            <LogOut className="h-4 w-4 mr-2" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="text-sm font-medium text-gray-600 hover:text-primary"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="btn btn-primary"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-primary"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {user ? (
                  <>
                    <button
                      onClick={() => {
                        onNavigate('dashboard')
                        setIsMenuOpen(false)
                      }}
                      className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('create')
                        setIsMenuOpen(false)
                      }}
                      className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
                    >
                      Create Clip
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('analytics')
                        setIsMenuOpen(false)
                      }}
                      className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
                    >
                      Analytics
                    </button>
                    <div className="border-t border-gray-200 pt-2">
                      <div className="px-3 py-2 text-sm text-gray-500">
                        {user.username} ({user.subscriptionTier})
                      </div>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
                      >
                        Sign Out
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setShowAuthModal(true)
                        setIsMenuOpen(false)
                      }}
                      className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        setShowAuthModal(true)
                        setIsMenuOpen(false)
                      }}
                      className="block w-full mt-2 btn btn-primary"
                    >
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  )
}

export default NavBar