import React from 'react';
import Card from '../components/Card';
import { HelpCircle, Database, FileText, Share2, Layers } from 'lucide-react';

const VivaPrep: React.FC = () => {
  const vivaQuestions = [
    { q: "What is the primary role of Automata Theory in this project?", a: "It provides a deterministic framework for visa eligibility checking. Using a DFA (Deterministic Finite Automaton) ensures that for any set of user credentials, the system follows a predefined path to a decision (Accept/Reject), making the legal logic transparent and bug-free." },
    { q: "Why use a DFA instead of a simple IF-ELSE condition?", a: "In an academic/engineering context, a DFA allows for formal verification. It can be visually represented as a state transition diagram, making it easier to audit and explain to regulatory bodies compared to nested code blocks." },
    { q: "How does the Scam Detection module work?", a: "It uses a rule-based engine. It checks for 'Red Flags' like non-corporate email domains (Gmail/Yahoo), salary outliers (e.g., $10k/month for fruit picking), and verification of business registration IDs against mock government databases." },
    { q: "Explain the System Architecture.", a: "It follows a 3-tier architecture: 1. Presentation Layer (React/Tailwind), 2. Logic Layer (Rule Engines and DFA services), 3. Data Layer (Mock JSON databases and state constants)." },
    { q: "What are the limitations of this system?", a: "Currently, it relies on rule-based logic. In a real-world scenario, it would need integration with official embassy APIs and real-time soil sensor data for the farming module." },
    { q: "How is 'Smart Farming' implemented?", a: "It uses a localized knowledge base that maps soil types (Black, Alluvial, Red) and seasons (Kharif, Rabi) to optimal crop varieties based on historical Indian agricultural data." },
    { q: "What is the 'Trap State' in your DFA?", a: "The 'REJECTED' state acts as a trap state. Once a candidate fails a mandatory requirement (like age or health check), they transition to this state from which no 'Acceptance' is possible." },
    { q: "Can this system handle international scaling?", a: "Yes, the modular design allows adding new countries to the Job Portal and new DFA transition tables for different visa categories (e.g., student vs. worker)." },
    { q: "Describe the ER Diagram structure.", a: "The core entities are: User (candidate details), Jobs (employer & role details), and Applications (mapping users to jobs with status tags)." },
    { q: "What is the future scope of AgriPath?", a: "Integration with IoT soil sensors, AI-based pest detection using image recognition, and blockchain-verified employer certificates to eliminate fraud entirely." }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-brand-900">Project Documentation & Viva Prep</h2>
          <p className="text-brand-500">Academic resources for final year project evaluation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card title="Module: Technical Q&A (Viva Preparation)">
            <div className="space-y-6">
              {vivaQuestions.map((item, idx) => (
                <div key={idx} className="border-b border-brand-50 pb-4 last:border-none">
                  <div className="flex gap-3">
                    <HelpCircle className="text-agri-green shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="font-bold text-brand-900 text-sm">Q: {item.q}</h4>
                      <p className="text-sm text-brand-600 mt-2 leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="System Design Specs">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-brand-50 rounded">
                <Layers className="text-brand-900" size={20} />
                <div>
                  <p className="text-xs font-bold text-brand-900">Architecture</p>
                  <p className="text-[11px] text-brand-500">Modular Monolith (MVC)</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-brand-50 rounded">
                <Database className="text-brand-900" size={20} />
                <div>
                  <p className="text-xs font-bold text-brand-900">Data Management</p>
                  <p className="text-[11px] text-brand-500">Static Deterministic Objects</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-brand-50 rounded">
                <FileText className="text-brand-900" size={20} />
                <div>
                  <p className="text-xs font-bold text-brand-900">Logic Framework</p>
                  <p className="text-[11px] text-brand-500">Automata (DFA) / Rules</p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="ER Diagram Explanation">
            <div className="text-[11px] text-brand-600 space-y-2">
              <p><strong>USER TABLE:</strong> uid(PK), name, age, degree_status, exp_years, ielts_score.</p>
              <p><strong>JOBS TABLE:</strong> jid(PK), title, country, salary, email, verification_status.</p>
              <p><strong>CROP_RECS:</strong> cid(PK), soil_type, season, crop_name, yield_estimate.</p>
            </div>
          </Card>

          <Card title="Theory Highlights">
            <ul className="list-disc list-inside text-xs text-brand-600 space-y-2">
              <li>Formal Language Theory Integration</li>
              <li>Rule-based Fraud Detection logic</li>
              <li>Data-driven farming advisories</li>
              <li>Cross-border job mapping</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VivaPrep;