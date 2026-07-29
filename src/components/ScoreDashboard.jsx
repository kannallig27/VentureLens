import React, { useState } from 'react';
import { 
  Award, 
  TrendingUp, 
  Target, 
  ShieldAlert, 
  Cpu, 
  DollarSign, 
  Compass, 
  UserCheck, 
  ChevronDown, 
  ChevronUp, 
  Info,
  CheckCircle2,
  Bookmark,
  Share2,
  Printer
} from 'lucide-react';
import RadarChart from './RadarChart';

export default function ScoreDashboard({ evaluation, onSaveEvaluation, isSaved, onExport }) {
  const [expandedCard, setExpandedCard] = useState(null);

  if (!evaluation) return null;

  const {
    startupName,
    industry,
    stage,
    overallScore,
    overallVerdict,
    investmentGrade,
    executiveSummary,
    scores
  } = evaluation;

  // Icon mapping for 8 dimensions
  const iconMap = {
    market_opportunity: TrendingUp,
    customer_pain: Target,
    competition: ShieldAlert,
    technical_complexity: Cpu,
    monetization: DollarSign,
    go_to_market: Compass,
    founder_advantage: UserCheck,
    overall_viability: Award
  };

  const getBadgeClass = (score) => {
    if (score >= 8.2) return 'badge-emerald';
    if (score >= 7.0) return 'badge-cyan';
    if (score >= 5.8) return 'badge-amber';
    return 'badge-coral';
  };

  const getProgressColor = (score) => {
    if (score >= 8.2) return 'linear-gradient(90deg, #10b981, #34d399)';
    if (score >= 7.0) return 'linear-gradient(90deg, #06b6d4, #22d3ee)';
    if (score >= 5.8) return 'linear-gradient(90deg, #f59e0b, #fbbf24)';
    return 'linear-gradient(90deg, #f43f5e, #fb7185)';
  };

  const toggleExpand = (key) => {
    setExpandedCard(expandedCard === key ? null : key);
  };

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* Top Banner & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{startupName}</h1>
            <span className={`brand-badge ${getBadgeClass(overallScore)}`}>
              Grade {investmentGrade || 'A'}
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Industry: <strong>{industry}</strong> | Stage: <strong>{stage}</strong> | Evaluated on {new Date(evaluation.evaluatedAt).toLocaleDateString()}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-glass" onClick={onSaveEvaluation}>
            <Bookmark size={16} color={isSaved ? 'var(--emerald-primary)' : 'currentColor'} />
            <span>{isSaved ? 'Saved in Library' : 'Save Evaluation'}</span>
          </button>

          <button className="btn-glass" onClick={onExport}>
            <Share2 size={16} />
            <span>Export / Print</span>
          </button>
        </div>
      </div>

      {/* Executive Summary Grid & Radar Chart */}
      <div className="exec-summary-wrapper">
        {/* Left Column: Verdict & Narrative */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Award size={22} color="var(--emerald-primary)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>VC Investor Verdict</h3>
              </div>
              <span className={`preset-pill ${getBadgeClass(overallScore)}`} style={{ fontWeight: 700 }}>
                {overallVerdict}
              </span>
            </div>

            <div style={{ color: 'var(--text-main)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
              {executiveSummary}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', background: 'rgba(13, 20, 34, 0.6)', padding: '0.9rem 1.2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
            <Info size={18} color="var(--cyan-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <strong>Investment Committee Note:</strong> Scores above 8.0 represent top 10% venture performance metrics. Scores below 6.0 highlight critical risk vectors requiring immediate founder attention.
            </div>
          </div>
        </div>

        {/* Right Column: Overall Gauge & Radar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="overall-gauge-box">
            <span style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
              Overall Viability Index
            </span>
            <div className="overall-circle" style={{ '--score-pct': overallScore * 10 }}>
              <span className="overall-circle-score">{overallScore}</span>
              <span className="overall-circle-max">out of 10</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--emerald-primary)', fontWeight: 600 }}>
              {overallScore >= 8.0 ? '⚡ Tier-1 VC Ready' : overallScore >= 7.0 ? '✓ High Seed Viability' : '⚠ High Risk / Needs Refinement'}
            </span>
          </div>

          <RadarChart scores={scores} />
        </div>
      </div>

      {/* 8 Dimension Scorecards Header */}
      <div style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Target size={22} color="var(--emerald-primary)" />
          Investor Scorecard (8 Dimensions)
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Click any scorecard for deep analysis, benchmark comparison, and strategic founder advice.
        </p>
      </div>

      {/* Scorecards Grid */}
      <div className="scorecard-grid">
        {scores.map((item) => {
          const IconComp = iconMap[item.key] || Target;
          const isExpanded = expandedCard === item.key;
          const diff = Math.round((item.score - (item.benchmark || 7.0)) * 10) / 10;

          return (
            <div 
              key={item.key} 
              className="score-card"
              style={{
                borderColor: isExpanded ? 'var(--emerald-primary)' : 'var(--border-light)',
                cursor: 'pointer'
              }}
              onClick={() => toggleExpand(item.key)}
            >
              <div>
                <div className="score-header">
                  <div className="score-title">
                    <IconComp size={18} color="var(--emerald-primary)" />
                    <span>{item.name}</span>
                  </div>
                  <span className={`score-number ${getBadgeClass(item.score).replace('badge-', 'text-')}`} style={{
                    color: item.score >= 8.2 ? '#34d399' : item.score >= 7.0 ? '#22d3ee' : item.score >= 5.8 ? '#fbbf24' : '#fb7185'
                  }}>
                    {item.score}
                  </span>
                </div>

                <div className="score-progress-bar">
                  <div 
                    className="score-progress-fill" 
                    style={{ 
                      width: `${item.score * 10}%`,
                      background: getProgressColor(item.score)
                    }}
                  />
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0.5rem 0', lineHeight: 1.5 }}>
                  {item.explanation}
                </p>
              </div>

              <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: diff >= 0 ? 'var(--emerald-primary)' : 'var(--amber-warning)' }}>
                  {diff >= 0 ? `+${diff}` : `${diff}`} vs Benchmark
                </span>
                <span style={{ color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  {isExpanded ? 'Less' : 'Details'} {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </span>
              </div>

              {/* Expandable Drawer */}
              {isExpanded && (
                <div style={{
                  marginTop: '0.85rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px dashed var(--border-light)',
                  fontSize: '0.84rem',
                  lineHeight: 1.6
                }}>
                  <div style={{ marginBottom: '0.6rem' }}>
                    <strong style={{ color: 'var(--cyan-accent)' }}>Key Factor: </strong>
                    <span style={{ color: 'var(--text-main)' }}>{item.keyFactor}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--emerald-primary)' }}>VC Recommendation: </strong>
                    <span style={{ color: 'var(--text-muted)' }}>{item.advice}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
