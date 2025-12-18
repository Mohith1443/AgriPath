import React, { useState } from 'react';
import Card from '../components/Card';
import { MOCK_JOBS } from '../constants';
import { CheckCircle, AlertTriangle, MapPin, DollarSign } from 'lucide-react';
import { Job } from '../types';

const JobPortal: React.FC = () => {
  const [filter, setFilter] = useState('All');

  // Simple scam detection helper for display
  const isSuspicious = (job: Job) => {
    return !job.isVerified || job.email.includes('gmail.com');
  };

  const filteredJobs = filter === 'All' 
    ? MOCK_JOBS 
    : MOCK_JOBS.filter(j => j.country === filter);

  const countries = ['All', ...Array.from(new Set(MOCK_JOBS.map(j => j.country)))];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-brand-900">International Job Portal</h2>
          <p className="text-brand-500">Verified agricultural opportunities abroad.</p>
        </div>
        <select 
          className="bg-white border border-brand-200 px-4 py-2 rounded-md text-sm focus:outline-none"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid gap-4">
        {filteredJobs.map(job => {
          const suspect = isSuspicious(job);
          return (
            <Card key={job.id} className={`border-l-4 ${suspect ? 'border-l-alert-orange' : 'border-l-agri-green'}`}>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-brand-900">{job.title}</h3>
                    {suspect ? (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-200">
                        <AlertTriangle size={12} /> Unverified / Caution
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                        <CheckCircle size={12} /> Verified Employer
                      </span>
                    )}
                  </div>
                  <p className="text-brand-600 font-medium mb-2">{job.employer}</p>
                  
                  <div className="flex gap-4 text-sm text-brand-500">
                    <span className="flex items-center gap-1"><MapPin size={14}/> {job.country}</span>
                    <span className="flex items-center gap-1"><DollarSign size={14}/> {job.salary} / month</span>
                    <span className="px-2 py-0 bg-brand-100 rounded text-brand-600 text-xs flex items-center">{job.visaType}</span>
                  </div>
                </div>
                
                <button className={`px-4 py-2 rounded text-sm font-medium transition ${
                  suspect 
                    ? 'bg-brand-100 text-brand-400 cursor-not-allowed' 
                    : 'bg-brand-900 text-white hover:bg-brand-800'
                }`} disabled={suspect}>
                  {suspect ? 'Flagged for Review' : 'Apply Now'}
                </button>
              </div>
              
              {suspect && (
                <div className="mt-4 p-3 bg-orange-50 text-orange-800 text-sm rounded border border-orange-100">
                  <strong>System Alert:</strong> This job posting has been flagged by our rule-based Scam Detection Module. 
                  Reason: Use of non-corporate email ({job.email}) or salary discrepancy.
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default JobPortal;