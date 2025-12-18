import React from 'react';
import Card from '../components/Card';
import { MOCK_JOBS } from '../constants';
import { Globe, Sprout, ShieldCheck, TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-lg border border-brand-100 shadow-sm flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
    <div>
      <p className="text-brand-500 text-xs font-medium uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-brand-900">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-brand-900">System Overview</h2>
        <p className="text-brand-500">Real-time agricultural intelligence and job market metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Globe} label="Active Jobs" value={MOCK_JOBS.length} color="bg-blue-600" />
        <StatCard icon={Sprout} label="Crops Indexed" value="45" color="bg-agri-green" />
        <StatCard icon={ShieldCheck} label="Verified Employers" value="128" color="bg-indigo-600" />
        <StatCard icon={TrendingUp} label="User Visas Approved" value="1,204" color="bg-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Verified Job Postings">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-brand-500 uppercase bg-brand-50">
                <tr>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Country</th>
                  <th className="px-4 py-3">Salary</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_JOBS.filter(j => j.isVerified).slice(0, 3).map(job => (
                  <tr key={job.id} className="border-b border-brand-50 last:border-none">
                    <td className="px-4 py-3 font-medium text-brand-900">{job.title}</td>
                    <td className="px-4 py-3 text-brand-600">{job.country}</td>
                    <td className="px-4 py-3 text-brand-600">${job.salary}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Farming Season Advisory">
          <div className="space-y-4">
            <div className="p-4 bg-agri-light border border-green-100 rounded-md">
              <h4 className="font-semibold text-green-800">Current Season: Rabi</h4>
              <p className="text-sm text-green-700 mt-1">Optimal time for sowing Wheat and Mustard in Northern regions. Ensure soil moisture testing before sowing.</p>
            </div>
            <div className="flex items-center justify-between text-sm text-brand-600">
              <span>Avg. Temperature</span>
              <span className="font-semibold">22°C</span>
            </div>
            <div className="flex items-center justify-between text-sm text-brand-600">
              <span>Rainfall Probability</span>
              <span className="font-semibold">Low (12%)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;