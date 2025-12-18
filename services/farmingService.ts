import { CropRecommendation } from '../types';

export const getCropRecommendations = (
  location: string,
  season: string,
  soil: string
): CropRecommendation[] => {
  // Simplified Knowledge Base (Rule Engine)
  const recommendations: CropRecommendation[] = [];

  // Logic for Black Soil
  if (soil === 'Black') {
    if (season.includes('Kharif')) {
      recommendations.push({
        cropName: 'Cotton',
        suitability: 95,
        duration: '150-180 days',
        expectedYield: '20-25 quintals/ha',
        notes: 'Requires high moisture retention. Black soil is ideal.'
      });
      recommendations.push({
        cropName: 'Soybean',
        suitability: 85,
        duration: '90-100 days',
        expectedYield: '25-30 quintals/ha',
        notes: 'Good cash crop for short duration.'
      });
    } else if (season.includes('Rabi')) {
      recommendations.push({
        cropName: 'Wheat',
        suitability: 90,
        duration: '120-140 days',
        expectedYield: '40-50 quintals/ha',
        notes: 'Standard staple crop. Needs irrigation.'
      });
    }
  }

  // Logic for Alluvial Soil
  if (soil === 'Alluvial') {
    if (season.includes('Kharif')) {
      recommendations.push({
        cropName: 'Rice (Paddy)',
        suitability: 98,
        duration: '120-150 days',
        expectedYield: '50-60 quintals/ha',
        notes: 'High water requirement.'
      });
    } else if (season.includes('Rabi')) {
      recommendations.push({
        cropName: 'Mustard',
        suitability: 88,
        duration: '100-110 days',
        expectedYield: '15-20 quintals/ha',
        notes: 'Low water requirement.'
      });
      recommendations.push({
        cropName: 'Wheat',
        suitability: 92,
        duration: '120-140 days',
        expectedYield: '45-55 quintals/ha',
        notes: 'Excellent yield in Gangetic plains.'
      });
    }
  }
  
  // Logic for Red Soil
  if (soil === 'Red') {
     if (season.includes('Kharif')) {
        recommendations.push({
            cropName: 'Groundnut',
            suitability: 85,
            duration: '100-120 days',
            expectedYield: '15-20 quintals/ha',
            notes: 'Requires well-drained soil.'
        });
     }
  }

  // Fallback default
  if (recommendations.length === 0) {
    recommendations.push({
      cropName: 'Maize',
      suitability: 60,
      duration: '90-110 days',
      expectedYield: '30-40 quintals/ha',
      notes: 'General purpose crop, suitable for mixed conditions.'
    });
  }

  return recommendations;
};