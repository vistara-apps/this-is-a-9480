import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('streamclipper_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login - in real app this would be API call
    const userData = {
      userId: 'user_' + Date.now(),
      username: email.split('@')[0],
      email,
      subscriptionTier: 'free',
      linkedStreamingAccounts: [],
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    localStorage.setItem('streamclipper_user', JSON.stringify(userData))
    return userData
  }

  const signup = async (email, password, username) => {
    // Simulate signup
    const userData = {
      userId: 'user_' + Date.now(),
      username,
      email,
      subscriptionTier: 'free',
      linkedStreamingAccounts: [],
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    localStorage.setItem('streamclipper_user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('streamclipper_user')
  }

  const upgradePlan = (newTier) => {
    const updatedUser = { ...user, subscriptionTier: newTier }
    setUser(updatedUser)
    localStorage.setItem('streamclipper_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    upgradePlan
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}