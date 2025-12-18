import React from 'react';
import Card from '../components/Card';
import { SCAM_RED_FLAGS } from '../constants';
import { ShieldAlert, AlertTriangle, FileWarning } from 'lucide-react';

const ScamAlert: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-alert-orange/10 border border-alert-orange/20 p-6 rounded-lg flex gap-4">
        <div className="bg-alert-orange text-white p-3 rounded-full h-fit">
          <ShieldAlert size={32} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Fraud Prevention System</h2>
          <p className="text-gray-700 mt-1">
            The agricultural job market is a high-risk sector for scams. Our system employs rule-based logic to detect and flag suspicious listings. 
            Students and workers must review these common indicators.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Active Red Flags Detected" subtitle="Rule-based patterns">
          <ul className="space-y-4">
            {SCAM_RED_FLAGS.map((flag, idx) => (
              <li key={idx} className="flex gap-3 items-start p-3 bg-brand-50 rounded-md">
                <AlertTriangle className="text-alert-orange shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-brand-700">{flag}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Safe Practices" subtitle="Guidelines for applicants">
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold shrink-0">1</div>
              <div>
                <h4 className="font-semibold text-brand-900 text-sm">Verify the License</h4>
                <p className="text-xs text-brand-500 mt-1">Always ask for the employer's business registration number (ABN for Australia, NZBN for NZ).</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold shrink-0">2</div>
              <div>
                <h4 className="font-semibold text-brand-900 text-sm">Never Pay Upfront</h4>
                <p className="text-xs text-brand-500 mt-1">Legitimate employers deduct visa costs from salary or pay for them. They never ask for Western Union transfers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold shrink-0">3</div>
              <div>
                <h4 className="font-semibold text-brand-900 text-sm">Check Email Domain</h4>
                <p className="text-xs text-brand-500 mt-1">Official correspondence comes from @company.com, not @gmail.com.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <FileWarning className="text-brand-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-brand-900">Report a Suspicious Posting</h3>
          <p className="text-sm text-brand-500 max-w-md mt-2 mb-6">
            Help us keep the community safe. If you encounter a job listing that violates our safety rules, submit it for manual review by our admin team.
          </p>
          <button className="bg-brand-900 text-white px-6 py-2 rounded-md hover:bg-brand-800 transition text-sm font-medium">
            Open Reporting Form
          </button>
        </div>
      </Card>
    </div>
  );
};

export default ScamAlert;