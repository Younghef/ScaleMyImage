import React, { useState } from 'react'
import { ProcessedImage } from '../App'

interface ResultsDisplayProps {
  processedImages: ProcessedImage[]
  onClearAll: () => void
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ processedImages, onClearAll }) => {
  const [selectedImage, setSelectedImage] = useState<ProcessedImage | null>(null)
  const [showOriginal, setShowOriginal] = useState(false)

  const downloadImage = (imageUrl: string, filename: string) => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `upscaled_${filename}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getImageDimensions = (imageUrl: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight })
      }
      img.src = imageUrl
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Processing Complete! 🎉
          </h2>
          <p className="text-gray-600 mt-1">
            Your images have been successfully enhanced with AI upscaling
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={onClearAll}
            className="btn-secondary"
          >
            Process New Images
          </button>
          <button
            onClick={() => {
              processedImages.forEach(img => {
                downloadImage(img.upscaled, img.original.file.name)
              })
            }}
            className="btn-primary"
          >
            Download All
          </button>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {processedImages.map((processedImage, index) => (
          <div key={processedImage.original.id} className="card">
            <div className="space-y-4">
              {/* Image Comparison */}
              <div className="relative">
                <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={showOriginal && selectedImage?.original.id === processedImage.original.id 
                      ? processedImage.original.preview 
                      : processedImage.upscaled
                    }
                    alt={`Processed image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Toggle Button */}
                <button
                  onClick={() => {
                    setSelectedImage(processedImage)
                    setShowOriginal(!showOriginal)
                  }}
                  className="absolute top-3 right-3 bg-black bg-opacity-50 hover:bg-opacity-70 text-white px-3 py-1 rounded-full text-sm transition-all duration-200"
                >
                  {showOriginal && selectedImage?.original.id === processedImage.original.id ? 'Show Enhanced' : 'Show Original'}
                </button>
              </div>

              {/* Image Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {processedImage.original.file.name}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {processedImage.scaleFactor}x upscaled
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-gray-500">Processing Time</div>
                    <div className="font-semibold text-gray-900">
                      {processedImage.processingTime}s
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-gray-500">File Size</div>
                    <div className="font-semibold text-gray-900">
                      {(processedImage.original.file.size / 1024 / 1024).toFixed(1)} MB
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => downloadImage(processedImage.upscaled, processedImage.original.file.name)}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Download</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setSelectedImage(processedImage)
                      setShowOriginal(!showOriginal)
                    }}
                    className="btn-secondary flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>Compare</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="text-center space-y-4">
          <h3 className="text-xl font-bold text-gray-900">
            Processing Summary
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">
                {processedImages.length}
              </div>
              <div className="text-gray-600">Images Processed</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">
                {processedImages.reduce((acc, img) => acc + img.processingTime, 0).toFixed(1)}s
              </div>
              <div className="text-gray-600">Total Processing Time</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">
                {processedImages[0]?.scaleFactor || 2}x
              </div>
              <div className="text-gray-600">Average Upscale Factor</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultsDisplay
