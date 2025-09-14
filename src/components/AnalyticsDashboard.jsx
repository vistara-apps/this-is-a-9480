import React, { useState } from 'react'
import { ArrowLeft, TrendingUp, Eye, Users, Heart, Calendar, Filter } from 'lucide-react'
import { useClips } from '../contexts/ClipContext'

const AnalyticsDashboard = ({ onBack }) => {
  const { clips } = useClips()
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('views')

  const timeRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' },
    { value: 'all', label: 'All Time' }
  ]

  const metrics = [
    { id: 'views', label: 'Views', icon: Eye, color: 'text-blue-600' },
    { id: 'shares', label: 'Shares', icon: Users, color: 'text-green-600' },
    { id: 'engagement', label: 'Engagement', icon: Heart, color: 'text-red-600' },
    { id: 'retention', label: 'Retention', icon: TrendingUp, color: 'text-purple-600' }
  ]

  // Calculate aggregate stats
  const totalViews = clips.reduce((sum, clip) => sum + clip.analytics.views, 0)
  const totalShares = clips.reduce((sum, clip) => sum + clip.analytics.shares, 0)
  const avgEngagement = clips.length > 0 
    ? Math.round(clips.reduce((sum, clip) => sum + clip.analytics.engagement, 0) / clips.length)
    : 0
  const avgRetention = clips.length > 0 
    ? Math.round(clips.reduce((sum, clip) => sum + clip.analytics.retention, 0) / clips.length)
    : 0

  const topPerformingClips = clips
    .sort((a, b) => b.analytics.views - a.analytics.views)
    .slice(0, 5)

  // Generate mock chart data
  const chartData = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    value: Math.floor(Math.random() * 1000) + 100
  }))

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back to Dashboard
        </button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-text">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your clip performance and audience engagement</p>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-gray-400" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input w-auto"
          >
            {timeRanges.map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Views</p>
              <p className="text-2xl font-bold text-text">{totalViews.toLocaleString()}</p>
              <p className="text-sm text-green-600">+12% from last period</p>
            </div>
            <Eye className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Shares</p>
              <p className="text-2xl font-bold text-text">{totalShares.toLocaleString()}</p>
              <p className="text-sm text-green-600">+8% from last period</p>
            </div>
            <Users className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Engagement</p>
              <p className="text-2xl font-bold text-text">{avgEngagement}%</p>
              <p className="text-sm text-green-600">+3% from last period</p>
            </div>
            <Heart className="h-8 w-8 text-red-600" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Retention</p>
              <p className="text-2xl font-bold text-text">{avgRetention}%</p>
              <p className="text-sm text-red-600">-2% from last period</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Performance Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text">Performance Trends</h3>
            <div className="flex space-x-2">
              {metrics.map(metric => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`text-sm px-3 py-1 rounded-lg transition-colors ${
                    selectedMetric === metric.id
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Simple Bar Chart */}
          <div className="h-64 flex items-end space-x-2">
            {chartData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-primary rounded-t-sm transition-all duration-300"
                  style={{ height: `${(data.value / maxValue) * 200}px` }}
                />
                <span className="text-xs text-gray-600 mt-2">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Breakdown */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-6">Platform Performance</h3>
          <div className="space-y-4">
            {[
              { platform: 'TikTok', views: Math.floor(totalViews * 0.4), color: 'bg-black' },
              { platform: 'Instagram Reels', views: Math.floor(totalViews * 0.35), color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
              { platform: 'YouTube Shorts', views: Math.floor(totalViews * 0.25), color: 'bg-red-500' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-3`} />
                  <span className="font-medium text-text">{item.platform}</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text">{item.views.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">
                    {Math.round((item.views / totalViews) * 100)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Clips */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Top Performing Clips</h3>
          <button className="flex items-center text-primary hover:underline">
            <Filter className="h-4 w-4 mr-1" />
            Filter
          </button>
        </div>

        {topPerformingClips.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2">Clip</th>
                  <th className="text-left py-3 px-2">Views</th>
                  <th className="text-left py-3 px-2">Shares</th>
                  <th className="text-left py-3 px-2">Engagement</th>
                  <th className="text-left py-3 px-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {topPerformingClips.map((clip, index) => (
                  <tr key={clip.clipId} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2">
                      <div className="flex items-center">
                        <div className="w-12 h-8 bg-gray-200 rounded mr-3 flex items-center justify-center">
                          <span className="text-xs">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-text">{clip.title || 'Untitled Clip'}</p>
                          <p className="text-sm text-gray-600">{clip.description?.slice(0, 50)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2 font-medium text-text">
                      {clip.analytics.views.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 font-medium text-text">
                      {clip.analytics.shares.toLocaleString()}
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-green-600 font-medium">
                        {clip.analytics.engagement}%
                      </span>
                    </td>
                    <td className="py-3 px-2 text-gray-600">
                      {new Date(clip.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No clips to analyze yet</p>
            <p className="text-sm text-gray-500">Create some clips to see analytics here</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AnalyticsDashboard