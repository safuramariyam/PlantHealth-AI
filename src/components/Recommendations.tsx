import React from 'react';
import { Lightbulb, Clock, Droplets, Leaf, Sun, AlertCircle } from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  timeline: string;
  icon: React.ReactNode;
}

interface RecommendationsProps {
  type: 'plant' | 'soil';
  issues: string[];
}

export default function Recommendations({ type, issues }: RecommendationsProps) {
  const generateRecommendations = (): Recommendation[] => {
    const recommendations: Recommendation[] = [];
    
    if (type === 'plant') {
      if (issues.some(issue => issue.includes('water') || issue.includes('moisture'))) {
        recommendations.push({
          id: '1',
          title: 'Adjust Watering Schedule',
          description: 'Water your plant 2-3 times per week, allowing soil to dry slightly between waterings. Check moisture level by inserting finger 2 inches into soil.',
          priority: 'high',
          timeline: 'Immediate',
          icon: <Droplets className="w-5 h-5 text-blue-500" />
        });
      }
      
      if (issues.some(issue => issue.includes('light') || issue.includes('sun'))) {
        recommendations.push({
          id: '2',
          title: 'Improve Light Conditions',
          description: 'Move your plant to a location with bright, indirect sunlight. Consider using grow lights if natural light is insufficient.',
          priority: 'high',
          timeline: '1-2 days',
          icon: <Sun className="w-5 h-5 text-yellow-500" />
        });
      }
      
      if (issues.some(issue => issue.includes('nutrient') || issue.includes('fertilizer'))) {
        recommendations.push({
          id: '3',
          title: 'Nutrient Supplementation',
          description: 'Apply balanced liquid fertilizer (10-10-10 NPK) diluted to half strength every 2 weeks during growing season.',
          priority: 'medium',
          timeline: '1 week',
          icon: <Leaf className="w-5 h-5 text-green-500" />
        });
      }
    } else {
      if (issues.some(issue => issue.includes('pH') || issue.includes('acidic') || issue.includes('alkaline'))) {
        recommendations.push({
          id: '4',
          title: 'pH Balance Correction',
          description: 'Add lime to raise pH or sulfur to lower pH. Test soil pH weekly after treatment until optimal range (6.0-7.0) is achieved.',
          priority: 'high',
          timeline: '2-3 weeks',
          icon: <AlertCircle className="w-5 h-5 text-red-500" />
        });
      }
      
      if (issues.some(issue => issue.includes('drainage') || issue.includes('water'))) {
        recommendations.push({
          id: '5',
          title: 'Improve Drainage',
          description: 'Mix in perlite, coarse sand, or compost to improve soil structure. Consider raised beds if drainage issues persist.',
          priority: 'medium',
          timeline: '1 week',
          icon: <Droplets className="w-5 h-5 text-blue-500" />
        });
      }
      
      if (issues.some(issue => issue.includes('organic') || issue.includes('nutrient'))) {
        recommendations.push({
          id: '6',
          title: 'Organic Matter Enhancement',
          description: 'Add compost, well-rotted manure, or leaf mold to increase organic matter content and improve soil fertility.',
          priority: 'medium',
          timeline: '2-4 weeks',
          icon: <Leaf className="w-5 h-5 text-green-500" />
        });
      }
    }

    // Add general recommendations
    recommendations.push({
      id: 'general1',
      title: 'Regular Monitoring',
      description: 'Check your plant/soil condition weekly and maintain a care log to track improvements and identify patterns.',
      priority: 'low',
      timeline: 'Ongoing',
      icon: <Clock className="w-5 h-5 text-gray-500" />
    });

    return recommendations.slice(0, 4); // Limit to 4 recommendations
  };

  const recommendations = generateRecommendations();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h3 className="text-2xl font-bold text-gray-800">Personalized Recommendations</h3>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {rec.icon}
                  <h4 className="text-lg font-semibold text-gray-800">{rec.title}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(rec.priority)}`}>
                    {rec.priority.toUpperCase()}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                    {rec.timeline}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{rec.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-gray-800 mb-1">Pro Tip</h5>
              <p className="text-sm text-gray-600">
                {type === 'plant' 
                  ? 'Take progress photos weekly to track your plant\'s recovery and growth. Consistency in care is key to plant health!'
                  : 'Soil improvements take time. Be patient and test your soil monthly to monitor progress and adjust treatments as needed.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}