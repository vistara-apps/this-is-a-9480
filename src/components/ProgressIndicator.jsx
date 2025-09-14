import React from 'react'
import { CheckCircle, Loader } from 'lucide-react'

const ProgressIndicator = ({ step, totalSteps, title, description }) => {
  const steps = [
    'Connecting to stream...',
    'Analyzing audio patterns...',
    'Detecting scene changes...',
    'Processing chat activity...',
    'Identifying highlight moments...',
    'Generating clips...'
  ]

  const progress = (step / totalSteps) * 100

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="card">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-2">{title}</h2>
          <p className="text-gray-600">{description}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div
            className="bg-primary h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Current Step */}
        <div className="flex items-center justify-center mb-6">
          <Loader className="h-6 w-6 text-primary animate-spin mr-3" />
          <span className="text-lg font-medium text-text">
            {steps[step - 1] || 'Starting analysis...'}
          </span>
        </div>

        {/* Step List */}
        <div className="space-y-3">
          {steps.map((stepText, index) => (
            <div key={index} className="flex items-center">
              <div className="flex-shrink-0 mr-3">
                {index < step ? (
                  <CheckCircle className="h-5 w-5 text-accent" />
                ) : index === step - 1 ? (
                  <Loader className="h-5 w-5 text-primary animate-spin" />
                ) : (
                  <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                )}
              </div>
              <span className={`text-sm ${
                index < step ? 'text-accent font-medium' : 
                index === step - 1 ? 'text-primary font-medium' : 
                'text-gray-500'
              }`}>
                {stepText}
              </span>
            </div>
          ))}
        </div>

        {step === totalSteps && (
          <div className="mt-6 p-4 bg-accent/10 rounded-lg">
            <div className="flex items-center justify-center text-accent">
              <CheckCircle className="h-6 w-6 mr-2" />
              <span className="font-medium">Analysis Complete!</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Redirecting to your clips...
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProgressIndicator