import React from 'react';
import { X, Trash2, ArrowRight, Award, CheckCircle } from 'lucide-react';

export default function ComparisonDrawer({ isOpen, onClose, savedEvaluations, onLoadEvaluation, onDeleteEvaluation }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(5, 10, 20, 0.85)',
      backdropFilter: 'blur(12px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="glass-card" style={{ maxWidth: '900px', width: '100%', maxHeight: '85vh', overflowY: 'auto', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="brand-icon-wrapper">
            <Award size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Saved Venture Evaluations Library</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Compare scores and load past evaluation reports</p>
          </div>
        </div>

        {savedEvaluations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>No evaluations saved yet.</p>
            <p style={{ fontSize: '0.85rem' }}>Evaluate a startup concept and click "Save Evaluation" to store it here.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {savedEvaluations.map((item, idx) => (
              <div 
                key={idx}
                style={{
                  background: 'rgba(13, 20, 34, 0.6)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.startupName}</h4>
                    <span className="preset-pill badge-emerald" style={{ fontWeight: 800 }}>
                      Score: {item.overallScore} / 10
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {item.industry} | {item.overallVerdict}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button 
                    className="btn-primary" 
                    onClick={() => { onLoadEvaluation(item); onClose(); }}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  >
                    <span>View Dashboard</span>
                    <ArrowRight size={14} />
                  </button>

                  <button 
                    className="btn-glass"
                    onClick={() => onDeleteEvaluation(idx)}
                    style={{ color: 'var(--coral-risk)', padding: '0.5rem 0.75rem' }}
                    title="Delete evaluation"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
