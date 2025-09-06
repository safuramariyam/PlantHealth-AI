import React from 'react';
import { Loader, Microscope, Leaf } from 'lucide-react';

interface LoadingAnimationProps {
  stage: 'uploading' | 'analyzing' | 'generating';
}

export default function LoadingAnimation({ stage }: LoadingAnimationProps) {
  const getStageInfo = () => {
    switch (stage) {
      case 'uploading':
        return {
          icon: <Loader className="w-8 h-8 text-blue-500 animate-spin" />,
          title: 'Uploading Image...',
          description: 'Processing your image for analysis'
        };
      case 'analyzing':
        return {
          icon: <Microscope className="w-8 h-8 text-green-500 animate-pulse" />,
          title: 'Analyzing Image...',
          description: 'AI is examining your plant/soil condition'
        };
      case 'generating':
        return {
          icon: <Leaf className="w-8 h-8 text-emerald-500 animate-bounce" />,
          title: 'Generating Recommendations...',
          description: 'Creating personalized care suggestions'
        };
    }
  };

  const stageInfo = getStageInfo();

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="mb-6">
          {stageInfo.icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {stageInfo.title}
        </h3>
        <p className="text-gray-600 mb-6">
          {stageInfo.description}
        </p>
        
        <div className="space-y-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full animate-pulse" style={{
              width: stage === 'uploading' ? '30%' : stage === 'analyzing' ? '70%' : '100%'
            }}></div>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span className={stage === 'uploading' ? 'text-green-600 font-medium' : ''}>Upload</span>
            <span className={stage === 'analyzing' ? 'text-green-600 font-medium' : ''}>Analyze</span>
            <span className={stage === 'generating' ? 'text-green-600 font-medium' : ''}>Generate</span>
          </div>
        </div>
      </div>
    </div>
  );
}