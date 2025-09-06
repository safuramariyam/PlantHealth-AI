import React from 'react';
import { AlertTriangle, CheckCircle, XCircle, Bug, Microscope, Clock, Shield, Zap } from 'lucide-react';
import  { DiseaseResult } from '../services/plantAnalysis';

interface PlantDiseaseResultsProps {
  diseases: DiseaseResult[];
  healthScore: number;
  status: 'healthy' | 'warning' | 'critical';
  imageUrl: string;
}

export default function PlantDiseaseResults({ diseases, healthScore, status, imageUrl }: PlantDiseaseResultsProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      case 'critical':
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 bg-green-100 border-green-200';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'critical':
        return 'text-red-600 bg-red-100 border-red-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-start space-x-6">
          <img
            src={imageUrl}
            alt="Plant analysis"
            className="w-32 h-32 object-cover rounded-lg shadow-md"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              {getStatusIcon(status)}
              <h2 className="text-2xl font-bold text-gray-800">
                Plant Disease Analysis Complete
              </h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)}`}>
                {(status ? status.toUpperCase() : 'UNKNOWN')}
              </span>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-gray-600">Overall Health Score:</span>
                <span className={`text-3xl font-bold ${
                  healthScore >= 80 ? 'text-green-600' : 
                  healthScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {healthScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${
                    healthScore >= 80 ? 'bg-green-500' : 
                    healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${healthScore}%` }}
                ></div>
              </div>
            </div>

            {diseases.length === 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-green-700 font-medium">No diseases detected! Your plant appears healthy.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Disease Details */}
      {diseases.map((disease, index) => (
        <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Bug className="w-6 h-6 text-red-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{disease.diseaseName}</h3>
                  {disease.scientificName && (
                    <p className="text-sm text-gray-600 italic">{disease.scientificName}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(disease.severity ?? '')}`}>
                  {(disease.severity ? disease.severity.toUpperCase() : 'UNKNOWN')} SEVERITY
                </span>
                <div className="flex items-center space-x-2">
                  <Zap className={`w-4 h-4 ${getUrgencyColor(disease.urgency ?? '').replace('bg-', 'text-')}`} />
                  <span className="text-sm font-medium text-gray-600">
                    {(disease.urgency ? disease.urgency.toUpperCase() : 'UNKNOWN')} URGENCY
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Confidence</div>
                  <div className="text-lg font-bold text-gray-800">{disease.confidence}%</div>
                </div>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{disease.description}</p>
          </div>

          <div className="p-6 space-y-6">
            {/* Symptoms */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Microscope className="w-5 h-5 text-blue-500" />
                <h4 className="text-lg font-semibold text-gray-800">Key Symptoms</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {(disease.symptoms ?? []).map((symptom: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-2 p-2 bg-blue-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{symptom}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Causes */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                <h4 className="text-lg font-semibold text-gray-800">Causes</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {(disease.causes ?? []).map((cause: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-2 p-2 bg-orange-50 rounded-lg">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{cause}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Effects */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <XCircle className="w-5 h-5 text-red-500" />
                <h4 className="text-lg font-semibold text-gray-800">Effects on Plant</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {(disease.effects ?? []).map((effect: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-2 p-2 bg-red-50 rounded-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{effect}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Treatments */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Shield className="w-5 h-5 text-green-500" />
                <h4 className="text-lg font-semibold text-gray-800">Treatment Options</h4>
              </div>
              <div className="space-y-2">
                {(disease.treatments ?? []).map((treatment: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-sm text-gray-700">{treatment}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prevention */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Shield className="w-5 h-5 text-purple-500" />
                <h4 className="text-lg font-semibold text-gray-800">Prevention Strategies</h4>
              </div>
              <div className="space-y-2">
                {(disease.prevention ?? []).map((prevention: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-400">
                    <div className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-sm text-gray-700">{prevention}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Action Timeline */}
      {diseases.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="w-6 h-6 text-blue-500" />
            <h3 className="text-xl font-bold text-gray-800">Recommended Action Timeline</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
              <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
              <div>
                <div className="font-semibold text-gray-800">Immediate (Today)</div>
                <div className="text-sm text-gray-600">Remove infected plant material and isolate affected plants</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <div className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
              <div>
                <div className="font-semibold text-gray-800">Within 24-48 Hours</div>
                <div className="text-sm text-gray-600">Apply appropriate treatments and improve growing conditions</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
              <div>
                <div className="font-semibold text-gray-800">Ongoing (Weekly)</div>
                <div className="text-sm text-gray-600">Monitor progress and implement prevention strategies</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}