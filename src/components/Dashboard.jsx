import React from 'react'
import { Plus, Play, Calendar, TrendingUp, Users, Eye } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useClips } from '../contexts/ClipContext'

const Dashboard = ({ onNavigate, onEditClip }) => {
  const { user } = useAuth()
  const { clips, projects } = useClips()

  const recentClips = clips.slice(0, 6)

  const stats = {
    totalClips: clips.length,
    totalViews: clips.reduce((sum, clip) => sum + clip.analytics.views, 0),
    totalShares: clips.reduce((sum, clip) => sum + clip.analytics.shares, 0),
    avgEngagement: clips.length > 0 
      ? Math.round(clips.reduce((sum, clip) => sum + clip.analytics.engagement, 0) / clips.length)
      : 0
  }

  const getClipLimit = () => {
    switch (user.subscriptionTier) {
      case 'creator': return 50
      case 'pro': return 200
      case 'enterprise': return 'Unlimited'
      default: return 5
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Welcome back, {user.username}!</h1>
          <p className="text-gray-600">
            {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)} Plan • 
            {clips.length}/{getClipLimit()} clips used this month
          </p>
        </div>
        <button
          onClick={() => onNavigate('create')}
          className="btn btn-primary mt-4 sm:mt-0"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create New Clip
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Clips</p>
              <p className="text-2xl font-bold text-text">{stats.totalClips}</p>
            </div>
            <Play className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Views</p>
              <p className="text-2xl font-bold text-text">{stats.totalViews.toLocaleString()}</p>
            </div>
            <Eye className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Shares</p>
              <p className="text-2xl font-bold text-text">{stats.totalShares.toLocaleString()}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Engagement</p>
              <p className="text-2xl font-bold text-text">{stats.avgEngagement}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Recent Clips */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-text">Recent Clips</h2>
          <button
            onClick={() => onNavigate('analytics')}
            className="text-primary hover:underline"
          >
            View All Analytics
          </button>
        </div>

        {recentClips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentClips.map((clip) => (
              <div key={clip.clipId} className="card hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <Play className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="font-semibold text-text mb-2">{clip.title || 'Untitled Clip'}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  {new Date(clip.createdAt).toLocaleDateString()}
                </p>
                
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <span>{clip.analytics.views.toLocaleString()} views</span>
                  <span>{clip.analytics.shares} shares</span>
                  <span>{clip.analytics.engagement}% engagement</span>
                </div>
                
                <button
                  onClick={() => onEditClip(clip)}
                  className="w-full btn btn-secondary text-sm"
                >
                  Edit Clip
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text mb-2">No clips yet</h3>
            <p className="text-gray-600 mb-4">
              Create your first clip to start building your highlight library
            </p>
            <button
              onClick={() => onNavigate('create')}
              className="btn btn-primary"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Your First Clip
            </button>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-semibold text-text mb-3">Quick Create</h3>
          <p className="text-gray-600 text-sm mb-4">
            Start creating clips from your latest streams
          </p>
          <button
            onClick={() => onNavigate('create')}
            className="btn btn-primary w-full"
          >
            Create Clip
          </button>
        </div>
        
        <div className="card">
          <h3 className="font-semibold text-text mb-3">View Analytics</h3>
          <p className="text-gray-600 text-sm mb-4">
            See detailed performance metrics for all your clips
          </p>
          <button
            onClick={() => onNavigate('analytics')}
            className="btn btn-secondary w-full"
          >
            View Analytics
          </button>
        </div>
        
        <div className="card">
          <h3 className="font-semibold text-text mb-3">Upgrade Plan</h3>
          <p className="text-gray-600 text-sm mb-4">
            Get more clips and advanced features
          </p>
          <button className="btn btn-accent w-full">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard