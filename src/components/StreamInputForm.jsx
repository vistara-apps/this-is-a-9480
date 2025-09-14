import React, { useState } from 'react'
import { ArrowLeft, Upload, Link, Twitch, Youtube } from 'lucide-react'
import { useClips } from '../contexts/ClipContext'
import ProgressIndicator from './ProgressIndicator'

const StreamInputForm = ({ onBack, onNavigate }) => {
  const { createProject, setIsProcessing, isProcessing } = useClips()
  const [inputMethod, setInputMethod] = useState('url') // 'url' or 'upload'
  const [streamUrl, setStreamUrl] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [platform, setPlatform] = useState('twitch')
  const [analysisStep, setAnalysisStep] = useState(0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!streamUrl && !selectedFile) return

    setIsProcessing(true)
    setAnalysisStep(0)

    // Simulate AI analysis process
    const steps = [
      'Connecting to stream...',
      'Analyzing audio patterns...',
      'Detecting scene changes...',
      'Processing chat activity...',
      'Identifying highlight moments...',
      'Generating clips...'
    ]

    const project = createProject(streamUrl || selectedFile.name, platform)

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setAnalysisStep(i + 1)
    }

    // Generate sample highlight clips
    const sampleClips = [
      {
        title: 'Epic Victory Moment',
        startTime: '02:15:30',
        endTime: '02:15:45',
        confidence: 95,
        description: 'High engagement detected - Victory celebration with chat excitement'
      },
      {
        title: 'Funny Reaction',
        startTime: '01:42:12',
        endTime: '01:42:28',
        confidence: 87,
        description: 'Audio spike and chat emote density increase detected'
      },
      {
        title: 'Skill Showcase',
        startTime: '03:08:45',
        endTime: '03:09:15',
        confidence: 92,
        description: 'Scene activity spike with positive chat sentiment'
      }
    ]

    // Add clips to context
    const { addClip } = useClips()
    sampleClips.forEach(clipData => {
      addClip(project.projectId, clipData)
    })

    setIsProcessing(false)
    setTimeout(() => {
      onNavigate('dashboard')
    }, 1000)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      setInputMethod('upload')
    }
  }

  if (isProcessing) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProgressIndicator 
          step={analysisStep}
          totalSteps={6}
          title="Analyzing Your Stream"
          description="Our AI is finding the best moments from your content..."
        />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back
        </button>
        <div>
          <h1 className="text-3xl font-bold text-text">Create New Clip</h1>
          <p className="text-gray-600">Import your stream and let AI find the best moments</p>
        </div>
      </div>

      {/* Input Method Selection */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-text mb-6">Choose Input Method</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setInputMethod('url')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              inputMethod === 'url' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Link className="h-8 w-8 mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-text">Stream URL</h3>
            <p className="text-sm text-gray-600">Paste a link to your stream or VOD</p>
          </button>
          
          <button
            onClick={() => setInputMethod('upload')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              inputMethod === 'upload' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Upload className="h-8 w-8 mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-text">Upload File</h3>
            <p className="text-sm text-gray-600">Upload a video file from your device</p>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {inputMethod === 'url' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform
                </label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setPlatform('twitch')}
                    className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
                      platform === 'twitch' 
                        ? 'border-purple-500 bg-purple-50 text-purple-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Twitch className="h-5 w-5 mr-2" />
                    Twitch
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlatform('youtube')}
                    className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
                      platform === 'youtube' 
                        ? 'border-red-500 bg-red-50 text-red-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Youtube className="h-5 w-5 mr-2" />
                    YouTube
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stream URL
                </label>
                <input
                  type="url"
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  placeholder="https://twitch.tv/username or https://youtube.com/watch?v=..."
                  className="input"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Paste the URL of your live stream or VOD
                </p>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Video File
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <div className="space-y-2">
                  <p className="text-lg font-medium text-gray-700">
                    {selectedFile ? selectedFile.name : 'Drop your video file here'}
                  </p>
                  <p className="text-sm text-gray-500">
                    or click to browse (MP4, MOV, AVI up to 2GB)
                  </p>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="video-upload"
                  />
                  <label
                    htmlFor="video-upload"
                    className="btn btn-secondary inline-block cursor-pointer"
                  >
                    Choose File
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={!streamUrl && !selectedFile}
              className="btn btn-primary"
            >
              Start AI Analysis
            </button>
          </div>
        </form>
      </div>

      {/* Tips */}
      <div className="card">
        <h3 className="font-semibold text-text mb-4">Tips for Best Results</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Ensure your stream has clear audio for better AI detection</li>
          <li>• Streams with active chat provide better highlight suggestions</li>
          <li>• Longer streams (30+ minutes) yield more highlight opportunities</li>
          <li>• Make sure your stream URL is publicly accessible</li>
        </ul>
      </div>
    </div>
  )
}

export default StreamInputForm