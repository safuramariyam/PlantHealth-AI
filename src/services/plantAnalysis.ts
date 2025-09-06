// API service for connecting to PlantHealth AI Backend

const API_BASE_URL = 'http://localhost:5000/api';

// Type definitions
interface ApiResponse {
  error?: string;
  [key: string]: any;
}

export interface DiseaseResult {
  disease: string;
  confidence: number;
  severity: string;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  affected_area: string;

  diseaseName?: string;
  scientificName?: string;
  urgency?: string;
  effects?: string[];
  prevention?: string[];
  description?: string;
}

interface Recommendations {
  immediate_actions: string[];
  treatments: string[];
  prevention: string[];
  long_term_care: string[];
  priority: string;
}

export interface PlantAnalysisResult {
  type: 'plant';
  healthScore: number;
  status: string;
  imageUrl: string;
  diseaseResults: DiseaseResult[];
  recommendations: Recommendations;
  timestamp: string;
}

interface NutrientLevel {
  value: number;
  unit: string;
  status: string;
  optimal_range: string;
}

interface SoilResults {
  soil_type: string;
  color_analysis: {
    dominant_color: string;
    red_component: number;
    green_component: number;
    blue_component: number;
    saturation: number;
  };
  texture_analysis: {
    roughness: number;
    particle_size: string;
  };
  nutrient_levels: {
    [key: string]: NutrientLevel;
  };
  physical_properties: {
    structure: string;
    compaction: string;
    drainage: string;
    aeration: string;
    root_penetration: string;
  };
}

interface SoilRecommendations {
  immediate_actions: string[];
  amendments: string[];
  long_term_improvement: string[];
  maintenance: string[];
  priority: string;
}

export interface SoilAnalysisResult {
  type: 'soil';
  healthScore: number;
  status: string;
  imageUrl: string;
  soilResults: SoilResults;
  recommendations: SoilRecommendations;
  timestamp: string;
}

// Helper function for handling API errors
const handleApiError = async (response: Response): Promise<Response> => {
  if (!response.ok) {
    const errorData: ApiResponse = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }
  return response;
};

// Helper function for creating FormData from file
const createFormData = (file: File): FormData => {
  const formData = new FormData();
  formData.append('image', file);
  return formData;
};

/**
 * Analyze plant image for diseases and health issues
 */
export const analyzePlantImage = async (file: File): Promise<PlantAnalysisResult> => {
  try {
    console.log('🌱 Sending plant image for analysis...');
    
    const formData = createFormData(file);
    
    const response = await fetch(`${API_BASE_URL}/analyze/plant`, {
      method: 'POST',
      body: formData,
    });
    
    await handleApiError(response);
    const result: PlantAnalysisResult = await response.json();
    
    console.log('✅ Plant analysis completed:', result);
    return result;
    
  } catch (error) {
    console.error('❌ Plant analysis failed:', error);
    
    // Return mock data as fallback for development
    console.log('🔄 Using fallback mock data...');
    return getMockPlantData(file);
  }
};

/**
 * Analyze soil image for composition and health
 */
export const analyzeSoilImage = async (file: File): Promise<SoilAnalysisResult> => {
  try {
    console.log('🌍 Sending soil image for analysis...');
    
    const formData = createFormData(file);
    
    const response = await fetch(`${API_BASE_URL}/analyze/soil`, {
      method: 'POST',
      body: formData,
    });
    
    await handleApiError(response);
    const result: SoilAnalysisResult = await response.json();
    
    console.log('✅ Soil analysis completed:', result);
    return result;
    
  } catch (error) {
    console.error('❌ Soil analysis failed:', error);
    
    // Return mock data as fallback for development
    console.log('🔄 Using fallback mock data...');
    return getMockSoilData(file);
  }
};

/**
 * Get list of detectable plant diseases
 */
export const getPlantDiseases = async (): Promise<{ diseases: string[]; total: number }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/plants/diseases`);
    await handleApiError(response);
    return response.json();
  } catch (error) {
    console.error('❌ Failed to fetch plant diseases:', error);
    return { diseases: [], total: 0 };
  }
};

/**
 * Get list of analyzable soil parameters
 */
export const getSoilParameters = async (): Promise<{ parameters: string[]; total: number }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/soil/parameters`);
    await handleApiError(response);
    return response.json();
  } catch (error) {
    console.error('❌ Failed to fetch soil parameters:', error);
    return { parameters: [], total: 0 };
  }
};

/**
 * Check if backend is healthy
 */
export const checkBackendHealth = async (): Promise<{ status: string; error?: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/`);
    await handleApiError(response);
    return response.json();
  } catch (error) {
    console.error('❌ Backend health check failed:', error);
    return { status: 'unhealthy', error: (error as Error).message };
  }
};

// Mock data functions for fallback during development
const getMockPlantData = (file: File): PlantAnalysisResult => {
  const diseases: DiseaseResult[] = [
    {
      disease: 'Leaf Spot Disease',
      confidence: 0.85,
      severity: 'moderate',
      symptoms: ['Dark spots on leaves', 'Yellowing around spots', 'Leaf wilting'],
      causes: ['Fungal infection', 'High humidity', 'Poor air circulation'],
      treatments: ['Remove affected leaves', 'Apply fungicide', 'Improve ventilation'],
      affected_area: '25%'
    },
    {
      disease: 'Nutrient Deficiency',
      confidence: 0.72,
      severity: 'mild',
      symptoms: ['Yellowing leaves', 'Slow growth'],
      causes: ['Poor soil nutrition', 'pH imbalance'],
      treatments: ['Balanced fertilizer', 'Soil pH adjustment'],
      affected_area: '15%'
    }
  ];

  const healthScore = Math.floor(Math.random() * 40) + 50; // 50-90
  
  return {
    type: 'plant',
    healthScore,
    status: healthScore >= 80 ? 'healthy' : healthScore >= 60 ? 'warning' : 'critical',
    imageUrl: URL.createObjectURL(file),
    diseaseResults: diseases.slice(0, Math.floor(Math.random() * 2) + 1),
    recommendations: {
      immediate_actions: [
        'Remove affected leaves immediately',
        'Isolate plant if disease is contagious'
      ],
      treatments: [
        'Apply copper-based fungicide spray',
        'Improve air circulation around plant'
      ],
      prevention: [
        'Water at soil level, avoid wetting leaves',
        'Ensure proper plant spacing',
        'Monitor humidity levels'
      ],
      long_term_care: [
        'Regular health inspections',
        'Maintain proper nutrition schedule'
      ],
      priority: healthScore < 60 ? 'high' : healthScore < 80 ? 'medium' : 'low'
    },
    timestamp: new Date().toISOString()
  };
};

const getMockSoilData = (file: File): SoilAnalysisResult => {
  const healthScore = Math.floor(Math.random() * 50) + 40; // 40-90
  
  return {
    type: 'soil',
    healthScore,
    status: healthScore >= 80 ? 'excellent' : healthScore >= 60 ? 'good' : healthScore >= 40 ? 'fair' : 'poor',
    imageUrl: URL.createObjectURL(file),
    soilResults: {
      soil_type: 'loam',
      color_analysis: {
        dominant_color: 'dark-brown',
        red_component: 120,
        green_component: 85,
        blue_component: 60,
        saturation: 0.6
      },
      texture_analysis: {
        roughness: 0.6,
        particle_size: 'medium'
      },
      nutrient_levels: {
        ph: {
          value: 6.8,
          unit: 'pH',
          status: 'optimal',
          optimal_range: '6.0-7.5 pH'
        },
        nitrogen: {
          value: 28.5,
          unit: 'ppm',
          status: 'optimal',
          optimal_range: '20-40 ppm'
        },
        phosphorus: {
          value: 22.1,
          unit: 'ppm',
          status: 'optimal',
          optimal_range: '15-30 ppm'
        },
        potassium: {
          value: 180.3,
          unit: 'ppm',
          status: 'low',
          optimal_range: '150-300 ppm'
        },
        organic_matter: {
          value: 4.2,
          unit: '%',
          status: 'good',
          optimal_range: '3-8 %'
        },
        moisture: {
          value: 35.8,
          unit: '%',
          status: 'optimal',
          optimal_range: '25-60 %'
        },
        temperature: {
          value: 21.5,
          unit: '°C',
          status: 'optimal',
          optimal_range: '18-24 °C'
        }
      },
      physical_properties: {
        structure: 'granular',
        compaction: 'light',
        drainage: 'good',
        aeration: 'good',
        root_penetration: 'easy'
      }
    },
    recommendations: {
      immediate_actions: [
        'Add potassium-rich fertilizer',
        'Continue current soil management practices'
      ],
      amendments: [
        'Apply compost monthly',
        'Add kelp meal for potassium'
      ],
      long_term_improvement: [
        'Maintain organic matter levels',
        'Monitor pH regularly'
      ],
      maintenance: [
        'Test soil every 6 months',
        'Keep soil covered with mulch'
      ],
      priority: healthScore < 60 ? 'high' : healthScore < 80 ? 'medium' : 'low'
    },
    timestamp: new Date().toISOString()
  };
};