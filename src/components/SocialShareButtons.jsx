import React, { useState } from 'react'
import { Share2 } from 'lucide-react'

const SocialShareButtons = ({ clip }) => {
  const [sharing, setSharing] = useState(null)

  const platforms = [
    {
      id: 'tiktok',
      name: 'TikTok',
      color: 'bg-black',
      icon: '🎵'
    },
    {
      id: 'instagram',
      name: 'Instagram Reels',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      icon: '📸'
    },
    {
      id: 'youtube',
      name: 'YouTube Shorts',
      color: 'bg-red-500',
      icon: '📺'
    },
    {
      id: 'twitter',
      name: 'Twitter/X',
      color: 'bg-blue-500',
      icon: '🐦'
    }
  ]

  const handleShare = async (platformId) => {
    setSharing(platformId)
    
    // Simulate sharing process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    alert(`Successfully shared to ${platforms.find(p => p.id === platformId)?.name}!`)
    setSharing(null)
  }

  return (
    <div className="space-y-3">
      {platforms.map((platform) => (
        <button
          key={platform.id}
          onClick={() => handleShare(platform.id)}
          disabled={sharing === platform.id}
          className={`w-full ${platform.color} text-white py-3 px-4 rounded-lg font-medium transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center justify-center`}
        >
          {sharing === platform.id ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Sharing...
            </>
          ) : (
            <>
              <span className="mr-2">{platform.icon}</span>
              Share to {platform.name}
            </>
          )}
        </button>
      ))}
      
      <button className="w-full btn btn-secondary flex items-center justify-center">
        <Share2 className="h-5 w-5 mr-2" />
        Copy Share Link
      </button>
    </div>
  )
}

export default SocialShareButtons