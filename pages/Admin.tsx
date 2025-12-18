import React from 'react';
import Card from '../components/Card';
import { MOCK_JOBS } from '../constants';
import { Check, X, MoreHorizontal } from 'lucide-react';

const Admin: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-900">Administration Console</h2>
          <p className="text-brand-500">Manage employer verifications and content moderation.</p>
        </div>
        <button className="bg-brand-900 text-white px-4 py-2 rounded text-sm hover:bg-brand-800">
          Export Reports
        </button>
      </div>

      <Card title="Pending Job Approvals" subtitle="Queue length: 4 items">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b border-brand-200">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Employer</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Risk Score</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_JOBS.map(job => (
                <tr key={job.id} className="border-b border-brand-50 hover:bg-brand-50">
                  <td className="px-4 py-3 font-mono text-xs text-brand-400">{job.id}</td>
                  <td className="px-4 py-3 font-medium text-brand-900">{job.employer}</td>
                  <td className="px-4 py-3 text-brand-600">{job.title}</td>
                  <td className="px-4 py-3">
                    {job.isVerified ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Low Risk</span>
                    ) : (
                      <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">High Risk</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded" title="Approve">
                        <Check size={16} />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded" title="Reject">
                        <X size={16} />
                      </button>
                      <button className="p-1 text-brand-400 hover:bg-brand-50 rounded">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Admin;