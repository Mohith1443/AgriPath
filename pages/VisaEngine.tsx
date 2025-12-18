import React, { useState } from 'react';
import Card from '../components/Card';
import { runVisaDFA } from '../services/dfaService';
import { DFAState, DFAResult, VisaInput } from '../types';
import { ArrowRight, Check, X, Info } from 'lucide-react';

const VisaEngine: React.FC = () => {
  const [input, setInput] = useState<VisaInput>({
    age: 25,
    hasDegree: false,
    yearsExperience: 2,
    ieltsScore: 6.0,
    healthCheck: true
  });

  const [result, setResult] = useState<DFAResult | null>(null);

  const handleRunDFA = () => {
    const res = runVisaDFA(input);
    setResult(res);
  };

  return (
    <div className="space-y-6">
      <div className="bg-brand-900 text-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Visa Eligibility Automaton</h2>
        <p className="text-brand-200 max-w-3xl">
          This module uses a <strong>Deterministic Finite Automaton (DFA)</strong> to mathematically determine visa eligibility. 
          The system transitions through states based on input symbols (User Attributes) to reach a Final State.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-1">
          <Card title="Candidate Input (Σ)">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-500 uppercase mb-1">Age</label>
                <input 
                  type="number" 
                  className="w-full border border-brand-200 p-2 rounded text-sm"
                  value={input.age}
                  onChange={e => setInput({...input, age: parseInt(e.target.value) || 0})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-500 uppercase mb-1">IELTS Score</label>
                <input 
                  type="number" 
                  step="0.5"
                  className="w-full border border-brand-200 p-2 rounded text-sm"
                  value={input.ieltsScore}
                  onChange={e => setInput({...input, ieltsScore: parseFloat(e.target.value) || 0})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-500 uppercase mb-1">Experience (Yrs)</label>
                <input 
                  type="number" 
                  className="w-full border border-brand-200 p-2 rounded text-sm"
                  value={input.yearsExperience}
                  onChange={e => setInput({...input, yearsExperience: parseInt(e.target.value) || 0})}
                />
              </div>
              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer p-3 border border-brand-100 rounded bg-brand-50 hover:bg-white transition">
                  <input 
                    type="checkbox" 
                    checked={input.hasDegree}
                    onChange={e => setInput({...input, hasDegree: e.target.checked})}
                    className="w-4 h-4 text-brand-900"
                  />
                  <span className="text-sm font-medium text-brand-700">Graduate Degree</span>
                </label>
              </div>

              <button 
                onClick={handleRunDFA}
                className="w-full bg-brand-900 text-white py-3 rounded-md font-bold hover:bg-brand-800 transition mt-2 shadow-md"
              >
                Run DFA δ(q, σ)
              </button>
            </div>
          </Card>
        </div>

        {/* Trace Section */}
        <div className="lg:col-span-1">
          <Card title="Transition Trace" subtitle="Current machine execution">
            {!result ? (
              <div className="flex flex-col items-center justify-center h-64 text-brand-300">
                <Info size={40} strokeWidth={1} />
                <p className="mt-2 text-sm">Awaiting input symbols...</p>
              </div>
            ) : (
              <div className="space-y-4">
                 <div className={`p-4 rounded-lg flex items-center justify-between ${result.isEligible ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <div>
                      <p className="text-xs font-bold text-brand-500 uppercase">Final Status</p>
                      <h4 className={`text-lg font-bold ${result.isEligible ? 'text-green-700' : 'text-red-700'}`}>
                        {result.isEligible ? 'ACCEPTED' : 'REJECTED'}
                      </h4>
                    </div>
                    {result.isEligible ? <Check className="text-green-600" /> : <X className="text-red-600" />}
                 </div>

                 <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-brand-100">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-200 bg-white"></div>
                      <p className="text-xs font-mono font-bold text-brand-400">q0: START</p>
                    </div>
                    {result.trace.map((t, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-900 bg-brand-900"></div>
                        <p className="text-[10px] text-brand-500 leading-none">Input: {t.input}</p>
                        <p className="text-sm font-bold text-brand-800">{t.toState}</p>
                        <p className="text-[11px] text-brand-500 italic mt-0.5 leading-tight">{t.reason}</p>
                      </div>
                    ))}
                 </div>
              </div>
            )}
          </Card>
        </div>

        {/* Diagram Section */}
        <div className="lg:col-span-1">
          <Card title="State Diagram (Formal)" subtitle="Mathematical visualization">
            <div className="w-full flex justify-center py-4">
              <svg width="240" height="380" viewBox="0 0 240 380" className="text-brand-900">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
                  </marker>
                </defs>
                
                {/* States */}
                <circle cx="120" cy="40" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="120" y="45" textAnchor="middle" fontSize="10" fontWeight="bold">START</text>
                
                <circle cx="120" cy="120" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="120" y="125" textAnchor="middle" fontSize="10" fontWeight="bold">AGE</text>
                
                <circle cx="60" cy="200" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="60" y="205" textAnchor="middle" fontSize="10" fontWeight="bold">EDU</text>
                
                <circle cx="180" cy="200" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="180" y="205" textAnchor="middle" fontSize="10" fontWeight="bold">LANG</text>

                {/* Final States (Double Circle) */}
                <circle cx="60" cy="320" r="25" fill="none" stroke="#10B981" strokeWidth="2" />
                <circle cx="60" cy="320" r="21" fill="none" stroke="#10B981" strokeWidth="1" />
                <text x="60" y="325" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#065f46">SKILLED</text>

                <circle cx="180" cy="320" r="25" fill="none" stroke="#F97316" strokeWidth="2" />
                <text x="180" y="325" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">TRAP</text>

                {/* Connectors */}
                <line x1="120" y1="65" x2="120" y2="85" stroke="currentColor" markerEnd="url(#arrowhead)" />
                <line x1="100" y1="140" x2="70" y2="180" stroke="currentColor" markerEnd="url(#arrowhead)" />
                <line x1="140" y1="140" x2="170" y2="180" stroke="currentColor" markerEnd="url(#arrowhead)" />
                <line x1="60" y1="225" x2="60" y2="285" stroke="currentColor" markerEnd="url(#arrowhead)" />
                <line x1="180" y1="225" x2="180" y2="285" stroke="currentColor" markerEnd="url(#arrowhead)" />
              </svg>
            </div>
            <div className="mt-2 text-[11px] text-brand-500 leading-relaxed border-t border-brand-50 pt-3">
              <p><strong>DFA Notation:</strong></p>
              <p>Q = {'{q0, q1, q2, q3, q4, q5}'}</p>
              <p>Σ = {'{age, edu, exp, lang}'}</p>
              <p>F = {'{SKILLED, SEASONAL}'}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VisaEngine;