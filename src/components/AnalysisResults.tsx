import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Leaf, Droplets, Sun, Thermometer } from 'lucide-react';

interface AnalysisData {
  type: 'plant' | 'soil';
  healthScore: number;
  status: 'healthy' | 'warning' | 'critical';
  issues: string[];
  metrics: {
    moisture?: number;
    nutrients?: number;
    ph?: number;
    temperature?: number;
    sunlight?: number;
  };
  imageUrl: string;
}

interface AnalysisResultsProps {
  data: AnalysisData;
}

export default function AnalysisResults({ data }: AnalysisResultsProps) {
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
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const MetricCard = ({ icon, label, value, max = 100 }: { icon: React.ReactNode, label: string, value: number, max?: number }) => (
    <div className="bg-white rounded-lg p-4 shadow-md">
      <div className="flex items-center mb-3">
        {icon}
        <span className="ml-2 font-medium text-gray-700">{label}</span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Level</span>
          <span className="font-semibold">{value}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-1000 ${
              value >= 70 ? 'bg-green-500' : value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${value}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-start space-x-6">
          <img
            src={data.imageUrl}
            alt="Uploaded analysis"
            className="w-32 h-32 object-cover rounded-lg shadow-md"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              {getStatusIcon(data.status)}
              <h2 className="text-2xl font-bold text-gray-800 capitalize">
                {data.type} Analysis Complete
              </h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(data.status)}`}>
                {data.status.toUpperCase()}
              </span>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-gray-600">Health Score:</span>
                <span className={`text-3xl font-bold ${getHealthScoreColor(data.healthScore)}`}>
                  {data.healthScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${getHealthScoreColor(data.healthScore).includes('green') ? 'bg-green-500' : getHealthScoreColor(data.healthScore).includes('yellow') ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${data.healthScore}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.metrics.moisture !== undefined && (
          <MetricCard
            icon={<Droplets className="w-5 h-5 text-blue-500" />}
            label="Moisture"
            value={data.metrics.moisture}
          />
        )}
        {data.metrics.nutrients !== undefined && (
          <MetricCard
            icon={<Leaf className="w-5 h-5 text-green-500" />}
            label="Nutrients"
            value={data.metrics.nutrients}
          />
        )}
        {data.metrics.sunlight !== undefined && (
          <MetricCard
            icon={<Sun className="w-5 h-5 text-yellow-500" />}
            label="Sunlight"
            value={data.metrics.sunlight}
          />
        )}
        {data.metrics.temperature !== undefined && (
          <MetricCard
            icon={<Thermometer className="w-5 h-5 text-red-500" />}
            label="Temperature"
            value={data.metrics.temperature}
          />
        )}
      </div>

      {/* Issues */}
      {data.issues.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Identified Issues</h3>
          <div className="space-y-3">
            {data.issues.map((issue, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-red-700">{issue}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}