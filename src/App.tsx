import React, { useState } from 'react';

import { Leaf, ArrowLeft, RotateCcw } from 'lucide-react';
import UploadArea from './components/UploadArea';
import PlantDiseaseResults from './components/PlantDiseaseResults';
import SoilAnalysisResults from './components/SoilAnalysisResults';
import LoadingAnimation from './components/LoadingAnimation';
import { analyzePlantImage, analyzeSoilImage } from './services/plantAnalysis';

type AnalysisData = 
  | Awaited<ReturnType<typeof analyzePlantImage>>
  | Awaited<ReturnType<typeof analyzeSoilImage>>;

function App() {
  const [analysisType, setAnalysisType] = useState<'plant' | 'soil'>('plant');
  const [currentView, setCurrentView] = useState<'upload' | 'loading' | 'results'>('upload');
  const [loadingStage, setLoadingStage] = useState<'uploading' | 'analyzing' | 'generating'>('uploading');
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);

  // ✅ Add missing state variables
  const [diseases, setDiseases] = useState<any[]>([]);
  const [soilData, setSoilData] = useState<any | null>(null);
  const [healthScore, setHealthScore] = useState<number>(0);
  const [status, setStatus] = useState<'healthy' | 'warning' | 'critical'>('healthy');
  const [imageUrl, setImageUrl] = useState<string>('');

  const handleImageUpload = async (file: File, type: 'plant' | 'soil') => {
  try {
    setCurrentView('loading');
    
    // Simulate upload stage
    setLoadingStage('uploading');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate analysis stage
    setLoadingStage('analyzing');
    
    if (type === 'plant') {
      const result = await analyzePlantImage(file);
      
      // Set the data directly - no transformation needed
      setAnalysisType('plant');
      setDiseases(result.diseaseResults); // Already in correct format
      setHealthScore(result.healthScore);
      setStatus(result.status);
      setImageUrl(result.imageUrl);
      setAnalysisData(result); // Store full result
      
      // Switch to results view
      setCurrentView('results');
      
    } else if (type === 'soil') {
      const result = await analyzeSoilImage(file);
      
      // Set soil data
      setAnalysisType('soil');
      setSoilData(result.soilResults);
      setHealthScore(result.healthScore);
      setStatus(result.status as any);
      setImageUrl(result.imageUrl);
      setAnalysisData(result); // Store full result
      
      // Switch to results view
      setCurrentView('results');
    }
    
  } catch (error: any) {
    console.error('Analysis failed:', error);
    
    // Show error to user
    setCurrentView('upload'); // Go back to upload view
    alert(`Analysis failed: ${error.message || 'Unknown error'}`);
  }
};

const resetApp = () => {
  setCurrentView('upload');
  setDiseases([]);
  setSoilData(null);
  setHealthScore(0);
  setStatus('healthy');
  setImageUrl('');
  
  // Clean up object URL if exists
  if (imageUrl) {
    try {
      URL.revokeObjectURL(imageUrl);
    } catch (e) {
      // Ignore cleanup errors
    }
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">PlantCare AI</h1>
                <p className="text-sm text-gray-600">Plant Health & Soil Analysis System</p>
              </div>
            </div>
            
            {currentView === 'results' && (
              <div className="flex space-x-3">
                <button
                  onClick={() => setCurrentView('upload')}
                  className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </button>
                <button
                  onClick={resetApp}
                  className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  New Analysis
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {currentView === 'upload' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                AI-Powered Plant & Soil Analysis
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Upload a photo of your plant or soil sample and get instant health assessments 
                with personalized recommendations to help your garden thrive.
              </p>
            </div>
            
            <UploadArea 
              onImageUpload={handleImageUpload}
              isAnalyzing={currentView as String === 'loading'}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Upload Photo</h3>
                <p className="text-gray-600 text-sm">Take a clear photo of your plant or soil sample</p>
              </div>
              <div className="text-center p-6">
                <div className="bg-gradient-to-r from-green-500 to-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Our AI examines health indicators and identifies issues</p>
              </div>
              <div className="text-center p-6">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Get Recommendations</h3>
                <p className="text-gray-600 text-sm">Receive personalized care instructions and solutions</p>
              </div>
            </div>
          </div>
        )}

        {currentView === 'loading' && (
          <div className="flex items-center justify-center min-h-[400px]">
            <LoadingAnimation stage={loadingStage} />
          </div>
        )}

        {currentView === 'results' && (
  <div className="space-y-8">
    {analysisData?.type === 'plant' ? (
      <PlantDiseaseResults 
        diseases={diseases}
        healthScore={healthScore}
        status={status}
        imageUrl={imageUrl}
      />
    ) : (
      <SoilAnalysisResults 
        soilData={soilData}
        healthScore={healthScore}
        status={status as any}
        imageUrl={imageUrl}
      />
    )}
  </div>
)}
      </main>
    </div>
  );
}

export default App;