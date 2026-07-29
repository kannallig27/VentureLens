import React, { useState } from 'react';
import { 
  Zap, 
  AlertTriangle, 
  Users, 
  DollarSign, 
  Box, 
  Presentation,
  CheckCircle,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Calendar,
  Compass,
  FileText
} from 'lucide-react';

export default function DeepInsightsSection({ evaluation }) {
  const [activeTab, setActiveTab] = useState('strengths');

  if (!evaluation) return null;

  const {
    topStrengths = [],
    biggestRisks = [],
    customerSegments = [],
    revenueModels = [],
    smallestViableMVP = {},
    pitchDeckOutline = []
  } = evaluation;

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Sparkles size={22} color="var(--emerald-primary)" />
          Strategic Investor Insights & Execution Roadmap
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Detailed strategic breakdown derived from multi-dimensional AI market analysis.
        </p>
      </div>

      {/* Tabs Bar */}
      <div className="tabs-nav">
        <button 
          className={`tab-btn ${activeTab === 'strengths' ? 'active' : ''}`}
          onClick={() => setActiveTab('strengths')}
        >
          <Zap size={16} /> Top Strengths ({topStrengths.length})
        </button>

        <button 
          className={`tab-btn ${activeTab === 'risks' ? 'active' : ''}`}
          onClick={() => setActiveTab('risks')}
        >
          <AlertTriangle size={16} /> Biggest Risks & Mitigations ({biggestRisks.length})
        </button>

        <button 
          className={`tab-btn ${activeTab === 'customers' ? 'active' : ''}`}
          onClick={() => setActiveTab('customers')}
        >
          <Users size={16} /> Target Customer Segments ({customerSegments.length})
        </button>

        <button 
          className={`tab-btn ${activeTab === 'revenue' ? 'active' : ''}`}
          onClick={() => setActiveTab('revenue')}
        >
          <DollarSign size={16} /> Revenue Models ({revenueModels.length})
        </button>

        <button 
          className={`tab-btn ${activeTab === 'mvp' ? 'active' : ''}`}
          onClick={() => setActiveTab('mvp')}
        >
          <Box size={16} /> 30-Day MVP Scope
        </button>

        <button 
          className={`tab-btn ${activeTab === 'pitch' ? 'active' : ''}`}
          onClick={() => setActiveTab('pitch')}
        >
          <Presentation size={16} /> Pitch Deck Outline (10 Slides)
        </button>
      </div>

      {/* Tab 1: Top Strengths */}
      {activeTab === 'strengths' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {topStrengths.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                background: 'rgba(13, 20, 34, 0.6)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyLink: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    <CheckCircle size={18} color="var(--emerald-primary)" />
                    <span>{item.title}</span>
                  </div>
                  <span className="preset-pill badge-emerald" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                    {item.impact || 'Advantage'}
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Biggest Risks & Mitigations */}
      {activeTab === 'risks' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {biggestRisks.map((item, idx) => (
            <div 
              key={idx}
              style={{
                background: 'rgba(13, 20, 34, 0.6)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  <ShieldAlert size={18} color="var(--coral-risk)" />
                  <span>{item.title}</span>
                </div>
                <span className={`preset-pill ${item.severity === 'High' ? 'badge-coral' : 'badge-amber'}`} style={{ fontWeight: 700, fontSize: '0.75rem' }}>
                  Severity: {item.severity}
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                {item.description}
              </p>
              <div style={{ background: 'rgba(16, 185, 129, 0.08)', borderLeft: '3px solid var(--emerald-primary)', padding: '0.75rem 1rem', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--emerald-primary)', display: 'block', marginBottom: '0.2rem' }}>
                  Recommended Actionable Mitigation:
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>
                  {item.mitigation}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Customer Segments */}
      {activeTab === 'customers' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {customerSegments.map((item, idx) => (
            <div 
              key={idx}
              style={{
                background: 'rgba(13, 20, 34, 0.6)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem'
              }}
            >
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--cyan-accent)', marginBottom: '0.5rem' }}>
                {item.segment}
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.85rem', lineHeight: 1.5 }}>
                {item.description}
              </p>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                <strong>Why Target First: </strong>
                <span style={{ color: 'var(--text-muted)' }}>{item.whyFirst}</span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--emerald-primary)' }}>
                <strong>Est. Willingness to Pay: </strong>
                <span>{item.willingnessToPay}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Revenue Models */}
      {activeTab === 'revenue' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {revenueModels.map((item, idx) => (
            <div 
              key={idx}
              style={{
                background: 'rgba(13, 20, 34, 0.6)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--emerald-primary)' }}>
                  {item.model}
                </h4>
                <span className="preset-pill badge-emerald" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                  {item.ltvCacRatio}
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.85rem', lineHeight: 1.5 }}>
                {item.mechanism}
              </p>
              <div style={{ fontSize: '0.84rem', color: 'var(--cyan-accent)' }}>
                <strong>Growth Trigger: </strong>
                <span style={{ color: 'var(--text-main)' }}>{item.growthDriver}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Smallest Viable MVP */}
      {activeTab === 'mvp' && (
        <div>
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1))',
            border: '1px solid var(--border-glow)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
              <div>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--emerald-primary)', fontWeight: 800 }}>
                  Smallest Viable Product Blueprint
                </span>
                <h4 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{smallestViableMVP.coreTitle || '30-Day Core MVP'}</h4>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <span className="preset-pill badge-emerald" style={{ fontWeight: 700 }}>
                  <Calendar size={14} /> Est. Build: {smallestViableMVP.timeToBuild || '3-4 Weeks'}
                </span>
              </div>
            </div>
            
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              North Star Launch Metric: <strong style={{ color: 'var(--text-main)' }}>{smallestViableMVP.launchMetric}</strong>
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Must-Have Features */}
            <div style={{ background: 'rgba(13, 20, 34, 0.6)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
              <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--emerald-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} />
                Must-Have Sprint Features (Build First)
              </h5>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                {smallestViableMVP.mustHaveFeatures?.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>

            {/* Defer to v2 */}
            <div style={{ background: 'rgba(13, 20, 34, 0.6)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
              <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--coral-risk)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldAlert size={18} />
                Non-Essential Features (Explicitly Defer to v2)
              </h5>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {smallestViableMVP.outOfScopeFeatures?.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Pitch Deck Outline */}
      {activeTab === 'pitch' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
          {pitchDeckOutline.map((slide) => (
            <div 
              key={slide.slideNumber}
              style={{
                background: 'rgba(13, 20, 34, 0.6)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--emerald-primary)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                    Slide {slide.slideNumber}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--cyan-accent)', fontWeight: 600 }}>
                    {slide.keyMetric}
                  </span>
                </div>
                <h5 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{slide.title}</h5>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {slide.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
