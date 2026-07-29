import React, { useState } from 'react';
import { Sparkles, Rocket, Zap, HelpCircle, UserCheck, Layers, TrendingUp, FileSpreadsheet, Presentation } from 'lucide-react';
import { PRESET_STARTUPS } from '../data/presetStartups';

const INITIAL_FORM_DATA = {
  name: '',
  industry: 'B2B SaaS / Enterprise AI',
  stage: 'Pre-seed',
  pitch: '',
  problem: '',
  solution: '',
  targetAudience: '',
  founderAdvantage: '',
  targetMarketSize: ''
};

export default function StartupForm({ onSubmitEvaluation, isLoading, resetKey, onOpenImport, importedStartup, onOpenDeckModal }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [loadingStep, setLoadingStep] = useState(0);

  // Update form when imported startup is selected
  React.useEffect(() => {
    if (importedStartup) {
      handlePresetSelect(importedStartup);
    }
  }, [importedStartup]);

  // Reset form when resetKey prop changes
  React.useEffect(() => {
    setFormData(INITIAL_FORM_DATA);
  }, [resetKey]);

  const handleResetForm = () => {
    setFormData(INITIAL_FORM_DATA);
  };

  const handlePresetSelect = (preset) => {
    setFormData({
      name: preset.name || '',
      industry: preset.industry || 'B2B SaaS / Enterprise AI',
      stage: preset.stage || 'Pre-seed',
      pitch: preset.pitch || '',
      problem: preset.problem || '',
      solution: preset.solution || '',
      targetAudience: preset.targetAudience || '',
      founderAdvantage: preset.founderAdvantage || '',
      targetMarketSize: preset.targetMarketSize || ''
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.pitch.trim()) {
      alert('Please fill in at least the Startup Name and Elevator Pitch.');
      return;
    }

    // Trigger step loading animation sequence
    setLoadingStep(1);
    const t1 = setTimeout(() => setLoadingStep(2), 700);
    const t2 = setTimeout(() => setLoadingStep(3), 1400);

    onSubmitEvaluation(formData).finally(() => {
      clearTimeout(t1);
      clearTimeout(t2);
      setLoadingStep(0);
    });
  };

  const stepsText = [
    "Analyzing Business Concept & Pitch...",
    "Evaluating Market Opportunity & Technical Feasibility...",
    "Synthesizing Investor Scorecard & 30-Day MVP Scope..."
  ];

  if (isLoading) {
    return (
      <div className="glass-card eval-loading-overlay">
        <div className="spinner-ring"></div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--emerald-primary)' }}>
          Evaluating Venture Concept
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '480px' }}>
          {stepsText[loadingStep] || stepsText[0]}
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Sparkles className="icon-glow" size={24} color="var(--emerald-primary)" />
            Evaluate Your Startup Concept
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Get an instant VC-grade scorecard across 8 dimensions, risk analysis, and MVP roadmap.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button 
            type="button" 
            className="btn-glass"
            onClick={onOpenDeckModal}
            style={{ background: 'rgba(99, 102, 241, 0.12)', borderColor: 'rgba(99, 102, 241, 0.3)', color: '#a5b4fc' }}
            title="Upload founder PDF or PPTX pitch deck presentation"
          >
            <Presentation size={16} />
            <span>Upload Pitch Deck</span>
          </button>

          <button 
            type="button" 
            className="btn-glass"
            onClick={onOpenImport}
            style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)', color: '#34d399' }}
            title="Import pitch data from CSV or Excel"
          >
            <FileSpreadsheet size={16} />
            <span>Import CSV</span>
          </button>

          <button 
            type="button" 
            className="btn-glass"
            onClick={handleResetForm}
            style={{ color: 'var(--text-muted)' }}
            title="Clear all input fields"
          >
            <span>Clear Form</span>
          </button>

          <button 
            type="button" 
            className="btn-glass"
            onClick={() => handlePresetSelect(PRESET_STARTUPS[Math.floor(Math.random() * PRESET_STARTUPS.length)])}
            style={{ background: 'rgba(6, 182, 212, 0.1)', borderColor: 'rgba(6, 182, 212, 0.3)' }}
          >
            <Zap size={16} color="var(--cyan-accent)" />
            <span>Randomize Sample</span>
          </button>
        </div>
      </div>

      {/* Preset Pills */}
      <div className="preset-section">
        <div className="preset-title">Or choose a sample startup pitch:</div>
        <div className="preset-grid">
          {PRESET_STARTUPS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="preset-pill"
              onClick={() => handlePresetSelect(preset)}
            >
              <Rocket size={14} color="var(--emerald-primary)" />
              <strong>{preset.name}</strong> — {preset.industry}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label className="form-label">
            <Rocket size={16} /> Startup Name *
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. VentureLens"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Layers size={16} /> Industry / Category
          </label>
          <select 
            className="form-select"
            value={formData.industry}
            onChange={(e) => handleChange('industry', e.target.value)}
          >
            <option value="B2B SaaS / Enterprise AI">B2B SaaS / Enterprise AI</option>
            <option value="ClimateTech / Clean Energy">ClimateTech / Clean Energy</option>
            <option value="HealthTech / BioTech">HealthTech / BioTech</option>
            <option value="FinTech / InsurTech">FinTech / InsurTech</option>
            <option value="Logistics / Supply Chain">Logistics / Supply Chain</option>
            <option value="Consumer / Marketplaces">Consumer / Marketplaces</option>
            <option value="Developer Tools / Infrastructure">Developer Tools / Infrastructure</option>
            <option value="EdTech / HR Tech">EdTech / HR Tech</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label">
            <Sparkles size={16} /> Elevator Pitch (What does the startup do?) *
          </label>
          <textarea 
            className="form-textarea"
            placeholder="Describe the startup vision in 2-3 sentences..."
            value={formData.pitch}
            onChange={(e) => handleChange('pitch', e.target.value)}
            rows={3}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <HelpCircle size={16} /> The Problem
          </label>
          <textarea 
            className="form-textarea"
            placeholder="What customer friction, high cost, or inefficiency are you solving?"
            value={formData.problem}
            onChange={(e) => handleChange('problem', e.target.value)}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Zap size={16} /> Proposed Solution
          </label>
          <textarea 
            className="form-textarea"
            placeholder="How does your product uniquely solve this problem?"
            value={formData.solution}
            onChange={(e) => handleChange('solution', e.target.value)}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <UserCheck size={16} /> Target Audience / Ideal Customer Profile
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. Enterprise B2B Sales Teams (100-500 employees)"
            value={formData.targetAudience}
            onChange={(e) => handleChange('targetAudience', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <TrendingUp size={16} /> Founder Advantage / Secret Sauce
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. Ex-Gong VP Sales + Stanford AI PhD with 10yrs domain experience"
            value={formData.founderAdvantage}
            onChange={(e) => handleChange('founderAdvantage', e.target.value)}
          />
        </div>

        <div className="form-group full-width" style={{ marginTop: '0.5rem', textAlign: 'right' }}>
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem' }}>
            <Sparkles size={20} />
            <span>Generate Investor Scorecard</span>
          </button>
        </div>
      </form>
    </div>
  );
}
