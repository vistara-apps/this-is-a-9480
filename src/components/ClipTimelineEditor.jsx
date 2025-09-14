import React, { useState } from 'react'
import { ArrowLeft, Play, Pause, Scissors, Download, Share2, Type, Volume2 } from 'lucide-react'
import SocialShareButtons from './SocialShareButtons'

const ClipTimelineEditor = ({ clip, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [startTime, setStartTime] = useState(0)
  const [endTime, setEndTime] = useState(15)
  const [showCaptions, setShowCaptions] = useState(true)
  const [clipTitle, setClipTitle] = useState(clip?.title || 'My Epic Clip')
  const [clipDescription, setClipDescription] = useState(clip?.description || '')

  const duration = 30 // Simulated clip duration in seconds

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleTimelineClick = (e) => {
    const rect = e.target.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    const newTime = percentage * duration
    setCurrentTime(newTime)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleExport = () => {
    alert('Clip exported successfully! In a real app, this would process and download the video.')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back to Dashboard
        </button>
        <div>
          <h1 className="text-3xl font-bold text-text">Clip Editor</h1>
          <p className="text-gray-600">Trim and enhance your highlight clip</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video Player */}
        <div className="lg:col-span-2">
          <div className="card">
            {/* Video Preview */}
            <div className="aspect-video bg-gray-900 rounded-lg mb-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">🎮</div>
                  <p className="text-lg">Video Preview</p>
                  <p className="text-sm opacity-75">{formatTime(currentTime)} / {formatTime(duration)}</p>
                </div>
              </div>
              
              {/* Play button overlay */}
              <button
                onClick={handlePlayPause}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-20 transition-opacity"
              >
                {isPlaying ? (
                  <Pause className="h-16 w-16 text-white" />
                ) : (
                  <Play className="h-16 w-16 text-white" />
                )}
              </button>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePlayPause}
                  className="btn btn-primary"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <span className="text-sm text-gray-600">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              {/* Timeline Scrubber */}
              <div
                className="relative h-12 bg-gray-200 rounded-lg cursor-pointer"
                onClick={handleTimelineClick}
              >
                {/* Full timeline */}
                <div className="absolute inset-0 bg-gray-300 rounded-lg" />
                
                {/* Selected region */}
                <div
                  className="absolute top-0 h-full bg-primary/30 rounded-lg"
                  style={{
                    left: `${(startTime / duration) * 100}%`,
                    width: `${((endTime - startTime) / duration) * 100}%`
                  }}
                />
                
                {/* Current time indicator */}
                <div
                  className="absolute top-0 w-1 h-full bg-primary rounded-sm"
                  style={{ left: `${(currentTime / duration) * 100}%` }}
                />
                
                {/* Start handle */}
                <div
                  className="absolute top-0 w-4 h-full bg-primary rounded-l-lg cursor-ew-resize"
                  style={{ left: `${(startTime / duration) * 100}%` }}
                />
                
                {/* End handle */}
                <div
                  className="absolute top-0 w-4 h-full bg-primary rounded-r-lg cursor-ew-resize"
                  style={{ left: `${(endTime / duration) * 100}%`, transform: 'translateX(-100%)' }}
                />
              </div>

              {/* Time controls */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Time
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={duration - 1}
                    value={startTime}
                    onChange={(e) => setStartTime(Number(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-600">{formatTime(startTime)}</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Time
                  </label>
                  <input
                    type="range"
                    min={startTime + 1}
                    max={duration}
                    value={endTime}
                    onChange={(e) => setEndTime(Number(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-600">{formatTime(endTime)}</span>
                </div>
              </div>

              <div className="text-center text-sm text-gray-600">
                Clip Duration: {formatTime(endTime - startTime)}
              </div>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="space-y-6">
          {/* Clip Info */}
          <div className="card">
            <h3 className="font-semibold text-text mb-4">Clip Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={clipTitle}
                  onChange={(e) => setClipTitle(e.target.value)}
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={clipDescription}
                  onChange={(e) => setClipDescription(e.target.value)}
                  rows={3}
                  className="input resize-none"
                  placeholder="Add a description for your clip..."
                />
              </div>
            </div>
          </div>

          {/* Editing Tools */}
          <div className="card">
            <h3 className="font-semibold text-text mb-4">Editing Tools</h3>
            <div className="space-y-3">
              <button className="w-full btn btn-secondary flex items-center justify-center">
                <Type className="h-5 w-5 mr-2" />
                Add Captions
              </button>
              <button className="w-full btn btn-secondary flex items-center justify-center">
                <Volume2 className="h-5 w-5 mr-2" />
                Adjust Audio
              </button>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Show Captions</span>
                <button
                  onClick={() => setShowCaptions(!showCaptions)}
                  className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
                    showCaptions ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transform transition-transform translate-y-1 ${
                      showCaptions ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="card">
            <h3 className="font-semibold text-text mb-4">Export & Share</h3>
            <div className="space-y-3">
              <button
                onClick={handleExport}
                className="w-full btn btn-primary flex items-center justify-center"
              >
                <Download className="h-5 w-5 mr-2" />
                Export Clip
              </button>
              
              <div className="text-center text-sm text-gray-600">or share directly to</div>
              
              <SocialShareButtons 
                clip={{
                  title: clipTitle,
                  description: clipDescription,
                  duration: endTime - startTime
                }}
              />
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="card">
            <h3 className="font-semibold text-text mb-4">AI Suggestions</h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-accent/10 rounded-lg">
                <p className="font-medium text-accent">Engagement Peak Detected</p>
                <p className="text-gray-600">High chat activity at 0:12-0:18</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <p className="font-medium text-primary">Audio Enhancement</p>
                <p className="text-gray-600">Consider boosting audio levels by 15%</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <p className="font-medium text-yellow-700">Platform Optimization</p>
                <p className="text-gray-600">Current length perfect for TikTok/Reels</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClipTimelineEditor