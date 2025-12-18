import React, { useState } from 'react';
import Card from '../components/Card';
import { SOIL_TYPES, SEASONS } from '../constants';
import { getCropRecommendations } from '../services/farmingService';
import { CropRecommendation } from '../types';

const SmartFarming: React.FC = () => {
  const [formData, setFormData] = useState({
    location: '',
    soil: SOIL_TYPES[0],
    season: SEASONS[0]
  });

  const [results, setResults] = useState<CropRecommendation[]>([]);

  const handleRecommend = () => {
    const recs = getCropRecommendations(formData.location, formData.season, formData.soil);
    setResults(recs);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4">
        <Card title="Input Parameters" subtitle="Enter field details for analysis">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-1">Region / Location</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-brand-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="e.g. Punjab, Maharashtra"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-700 mb-1">Soil Type</label>
              <select 
                className="w-full px-3 py-2 border border-brand-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.soil}
                onChange={(e) => setFormData({...formData, soil: e.target.value})}
              >
                {SOIL_TYPES.map(s => <option key={s} value={s}>{s} Soil</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-700 mb-1">Current Season</label>
              <select 
                className="w-full px-3 py-2 border border-brand-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.season}
                onChange={(e) => setFormData({...formData, season: e.target.value})}
              >
                {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <button 
              onClick={handleRecommend}
              className="w-full bg-brand-900 text-white py-2 rounded-md hover:bg-brand-800 transition font-medium"
            >
              Analyze & Recommend
            </button>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-8">
        <Card title="Recommendation Engine Output" subtitle="Logic-based suitable crop selection">
          {results.length === 0 ? (
            <div className="text-center py-12 text-brand-400">
              <p>Enter parameters and click Analyze to view results.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-brand-500 uppercase bg-brand-50">
                  <tr>
                    <th className="px-4 py-3">Crop Name</th>
                    <th className="px-4 py-3">Suitability</th>
                    <th className="px-4 py-3">Expected Yield</th>
                    <th className="px-4 py-3">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((crop, idx) => (
                    <tr key={idx} className="border-b border-brand-50 hover:bg-brand-50">
                      <td className="px-4 py-3 font-bold text-brand-800">{crop.cropName}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold">
                          {crop.suitability}% Match
                        </span>
                      </td>
                      <td className="px-4 py-3 text-brand-600">{crop.expectedYield}</td>
                      <td className="px-4 py-3 text-brand-600">{crop.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4 bg-blue-50 p-4 rounded text-sm text-blue-800">
                <strong>Agronomist Note:</strong> {results[0].notes}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default SmartFarming;