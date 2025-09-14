import React, { createContext, useContext, useState } from 'react'

const ClipContext = createContext()

export const useClips = () => {
  const context = useContext(ClipContext)
  if (!context) {
    throw new Error('useClips must be used within a ClipProvider')
  }
  return context
}

export const ClipProvider = ({ children }) => {
  const [clips, setClips] = useState([])
  const [projects, setProjects] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)

  const createProject = (streamUrl, platform) => {
    const project = {
      projectId: 'proj_' + Date.now(),
      streamSourceUrl: streamUrl,
      platform,
      status: 'analyzing',
      createdAt: new Date().toISOString(),
      clips: []
    }
    
    setProjects(prev => [project, ...prev])
    return project
  }

  const addClip = (projectId, clipData) => {
    const clip = {
      clipId: 'clip_' + Date.now(),
      projectId,
      ...clipData,
      createdAt: new Date().toISOString(),
      analytics: {
        views: Math.floor(Math.random() * 10000),
        shares: Math.floor(Math.random() * 500),
        engagement: Math.floor(Math.random() * 100),
        retention: Math.floor(Math.random() * 100)
      }
    }
    
    setClips(prev => [clip, ...prev])
    
    // Update project
    setProjects(prev => prev.map(project => 
      project.projectId === projectId 
        ? { ...project, clips: [...project.clips, clip.clipId] }
        : project
    ))
    
    return clip
  }

  const updateClip = (clipId, updates) => {
    setClips(prev => prev.map(clip => 
      clip.clipId === clipId ? { ...clip, ...updates } : clip
    ))
  }

  const deleteClip = (clipId) => {
    setClips(prev => prev.filter(clip => clip.clipId !== clipId))
  }

  const value = {
    clips,
    projects,
    isProcessing,
    setIsProcessing,
    createProject,
    addClip,
    updateClip,
    deleteClip
  }

  return (
    <ClipContext.Provider value={value}>
      {children}
    </ClipContext.Provider>
  )
}