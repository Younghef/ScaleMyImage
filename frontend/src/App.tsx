import { useState, useCallback } from 'react'
import Header from './components/Header'
import ImageUpload from './components/ImageUpload'
import ProcessingStatus from './components/ProcessingStatus'
import ResultsDisplay from './components/ResultsDisplay'
import Footer from './components/Footer'

export interface UploadedImage {
  file: File
  preview: string
  id: string
}

export interface ProcessedImage {
  original: UploadedImage
  upscaled: string
  scaleFactor: number
  processingTime: number
}

function App() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)

  const handleImageUpload = useCallback((images: UploadedImage[]) => {
    setUploadedImages(prev => [...prev, ...images])
  }, [])

  const handleProcessImages = useCallback(async () => {
    if (uploadedImages.length === 0) return

    setIsProcessing(true)
    setProcessingProgress(0)

    // Simulate processing with progress updates
    for (let i = 0; i < uploadedImages.length; i++) {
      setProcessingProgress((i / uploadedImages.length) * 100)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock processed result
      const processedImage: ProcessedImage = {
        original: uploadedImages[i],
        upscaled: uploadedImages[i].preview, // In real app, this would be the upscaled image URL
        scaleFactor: 2,
        processingTime: 2.1
      }
      
      setProcessedImages(prev => [...prev, processedImage])
    }

    setProcessingProgress(100)
    setIsProcessing(false)
  }, [uploadedImages])

  const handleClearAll = useCallback(() => {
    setUploadedImages([])
    setProcessedImages([])
    setIsProcessing(false)
    setProcessingProgress(0)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Scale My Image
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transform your images with AI-powered upscaling. Upload your photos and watch them come to life with enhanced detail and clarity.
            </p>
          </div>

          {/* Upload Section */}
          <div className="animate-slide-up">
            <ImageUpload 
              onImageUpload={handleImageUpload}
              disabled={isProcessing}
            />
          </div>

          {/* Processing Status */}
          {isProcessing && (
            <div className="animate-slide-up">
              <ProcessingStatus 
                progress={processingProgress}
                totalImages={uploadedImages.length}
                processedCount={processedImages.length}
              />
            </div>
          )}

          {/* Results Section */}
          {processedImages.length > 0 && (
            <div className="animate-slide-up">
              <ResultsDisplay 
                processedImages={processedImages}
                onClearAll={handleClearAll}
              />
            </div>
          )}

          {/* Action Buttons */}
          {uploadedImages.length > 0 && !isProcessing && processedImages.length === 0 && (
            <div className="flex justify-center space-x-4 animate-slide-up">
              <button 
                onClick={handleProcessImages}
                className="btn-primary text-lg px-8 py-3"
              >
                Start AI Upscaling
              </button>
              <button 
                onClick={handleClearAll}
                className="btn-secondary text-lg px-8 py-3"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
