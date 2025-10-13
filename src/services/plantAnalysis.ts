// API service for connecting to PlantHealth AI Backend

const API_BASE_URL = 'http://localhost:5000/api';

// Type definitions
interface ApiResponse {
  error?: string;
  [key: string]: any;
}

export interface DiseaseResult {
  name: string;  // Disease name
  plant?: string;  // Plant name (from CNN model)
  scientificName?: string;
  confidence: number;
  severity?: string;
  urgency?: string;
  description?: string;
  symptoms?: string[];
  causes?: string[];
  treatments?: string[];
  prevention?: string[];
  effects?: string[];
}

export interface PlantAnalysisResult {
  type: 'plant';
  healthScore: number;
  status: 'healthy' | 'warning' | 'critical';
  imageUrl: string;
  diseaseResults: DiseaseResult[];
  recommendations: string[];
  timestamp: string;
  warning?: string;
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
  recommendations?: string[];
}

export interface SoilAnalysisResult {
  type: 'soil';
  healthScore: number;
  status: string;
  imageUrl: string;
  soilResults: SoilResults;
  recommendations: string[];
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
    const result = await response.json();
    
    console.log('✅ Plant analysis completed:', result);
    
    // Backend already sends the correct format, just pass it through
    // The backend sends: diseaseResults: [{ name, plant, scientificName, confidence, ... }]
    // ✅ NEW - Just pass through, backend already formatted correctly
return {
  type: 'plant',
  healthScore: result.healthScore,
  status: result.status,
  imageUrl: result.imageUrl,
  diseaseResults: result.diseaseResults || [],  // Already correct!
  recommendations: result.recommendations || [],
  timestamp: result.timestamp,
  warning: result.warning
};
    
  } catch (error: any) {
    console.error('❌ Plant analysis failed:', error);
    throw error;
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
    throw error;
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