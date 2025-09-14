import React from 'react'
import { Zap, Scissors, Share2, BarChart3, CheckCircle, Star } from 'lucide-react'

const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "AI-Powered Highlight Detection",
      description: "Our AI analyzes your streams to automatically identify the most engaging moments worth clipping."
    },
    {
      icon: <Scissors className="h-8 w-8 text-accent" />,
      title: "One-Click Clipping & Editing",
      description: "Trim, edit, and enhance your clips with an intuitive interface. Add captions automatically."
    },
    {
      icon: <Share2 className="h-8 w-8 text-primary" />,
      title: "Multi-Platform Sharing",
      description: "Share directly to TikTok, Instagram Reels, and YouTube Shorts with optimized formatting."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-accent" />,
      title: "Performance Analytics",
      description: "Track views, engagement, and performance across platforms to optimize your content strategy."
    }
  ]

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      features: [
        "5 clips per month",
        "Watermarked clips",
        "Basic editing tools",
        "Community support"
      ],
      cta: "Start Free",
      popular: false
    },
    {
      name: "Creator",
      price: "$15",
      period: "/month",
      features: [
        "50 clips per month",
        "No watermark",
        "Advanced editing tools",
        "Basic analytics",
        "Priority support"
      ],
      cta: "Start Creating",
      popular: true
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      features: [
        "200 clips per month",
        "Advanced analytics",
        "Team collaboration",
        "Custom branding",
        "API access"
      ],
      cta: "Go Pro",
      popular: false
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-text mb-6">
              Effortlessly create and share
              <span className="text-primary"> viral highlights</span> from your live streams
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Let AI find your best moments while you focus on creating amazing content. 
              Turn your streams into engaging clips that grow your audience across all platforms.
            </p>
            <button
              onClick={onGetStarted}
              className="btn btn-primary text-lg px-8 py-3"
            >
              Start Clipping for Free
            </button>
            <p className="text-sm text-gray-500 mt-4">No credit card required</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">
              Everything you need to create viral clips
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform streamlines your entire clipping workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">
              How StreamClipper AI Works
            </h2>
            <p className="text-xl text-gray-600">
              From stream to viral clip in just a few clicks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold mb-3">Connect Your Stream</h3>
              <p className="text-gray-600">
                Link your Twitch, YouTube, or other streaming accounts to start analyzing your content
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold mb-3">AI Finds Your Best Moments</h3>
              <p className="text-gray-600">
                Our AI analyzes engagement, audio peaks, and chat activity to identify highlight-worthy moments
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold mb-3">Edit & Share</h3>
              <p className="text-gray-600">
                Polish your clips with our editor and share directly to TikTok, Instagram, and YouTube
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600">
              Start free and scale as you grow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-text mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-text">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-accent mr-2" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={onGetStarted}
                    className={`w-full btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-text mb-12">
            Trusted by Content Creators Worldwide
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="flex items-center justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "StreamClipper AI has revolutionized how I create content. The AI finds moments I would have missed!"
              </p>
              <p className="font-semibold">@StreamerPro</p>
            </div>
            
            <div className="card">
              <div className="flex items-center justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "My viral clips increased 300% since using this tool. The analytics are incredibly helpful!"
              </p>
              <p className="font-semibold">@GamingQueen</p>
            </div>
            
            <div className="card">
              <div className="flex items-center justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Save hours of editing time. The auto-captions and social sharing features are game-changers."
              </p>
              <p className="font-semibold">@ContentCreator101</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Create Viral Clips?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of creators who are already using AI to grow their audience
          </p>
          <button
            onClick={onGetStarted}
            className="btn bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
          >
            Start Your Free Trial
          </button>
        </div>
      </section>
    </div>
  )
}

export default LandingPage