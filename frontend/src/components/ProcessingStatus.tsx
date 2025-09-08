import React from 'react'

interface ProcessingStatusProps {
  progress: number
  totalImages: number
  processedCount: number
}

const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ 
  progress, 
  totalImages, 
  processedCount 
}) => {
  return (
    <div className="card">
      <div className="text-center space-y-6">
        {/* AI Processing Animation */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-primary-200 rounded-full animate-spin border-t-primary-600"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary-600 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Status Text */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">
            AI Processing Your Images
          </h3>
          <p className="text-gray-600">
            Our advanced AI is enhancing your images with superior detail and clarity
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm text-gray-500">
            <span>{processedCount} of {totalImages} images processed</span>
            <span>Estimated time: {Math.max(0, totalImages - processedCount) * 2}s</span>
          </div>
        </div>

        {/* Processing Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">Image Analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${progress > 33 ? 'bg-green-500' : progress > 0 ? 'bg-primary-500 animate-pulse' : 'bg-gray-300'}`}></div>
            <span className="text-gray-600">AI Enhancement</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${progress > 66 ? 'bg-green-500' : progress > 33 ? 'bg-primary-500 animate-pulse' : 'bg-gray-300'}`}></div>
            <span className="text-gray-600">Quality Optimization</span>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Did you know?</span> Our AI can enhance images up to 4x their original resolution while preserving natural details and reducing artifacts.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProcessingStatus
