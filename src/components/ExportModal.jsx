import React, { useState } from 'react';
import { X, Printer, FileText, Download, Check, Copy } from 'lucide-react';

export default function ExportModal({ isOpen, onClose, evaluation }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !evaluation) return null;

  const generateMarkdown = () => {
    return `# VentureLens Investor Scorecard: ${evaluation.startupName}
**Industry:** ${evaluation.industry} | **Stage:** ${evaluation.stage || 'Pre-seed'} | **Date:** ${new Date(evaluation.evaluatedAt).toLocaleDateString()}
**Overall Viability Score:** ${evaluation.overallScore} / 10 (${evaluation.investmentGrade})
**Verdict:** ${evaluation.overallVerdict}

## Executive Summary
${evaluation.executiveSummary}

## 8-Dimension Investor Scorecard
${evaluation.scores.map(s => `- **${s.name}**: ${s.score}/10 — ${s.explanation}`).join('\n')}

## Top Strengths
${evaluation.topStrengths.map(s => `- **${s.title}** (${s.impact}): ${s.description}`).join('\n')}

## Biggest Risks & Mitigations
${evaluation.biggestRisks.map(r => `- **${r.title}** (Severity: ${r.severity}): ${r.description}\n  *Mitigation:* ${r.mitigation}`).join('\n')}

## Target Customer Segments (ICP)
${evaluation.customerSegments.map(c => `- **${c.segment}**: ${c.description} (Willingness to Pay: ${c.willingnessToPay})`).join('\n')}

## Suggested Revenue Models
${evaluation.revenueModels.map(m => `- **${m.model}**: ${m.mechanism} (LTV/CAC Target: ${m.ltvCacRatio})`).join('\n')}

## Smallest Viable MVP Blueprint (30 Days)
**Title:** ${evaluation.smallestViableMVP.coreTitle}
**Time to Build:** ${evaluation.smallestViableMVP.timeToBuild}
**North Star Metric:** ${evaluation.smallestViableMVP.launchMetric}
**Must-Have Features:**
${evaluation.smallestViableMVP.mustHaveFeatures.map(f => `  * ${f}`).join('\n')}
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(evaluation, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${evaluation.startupName.toLowerCase().replace(/\s+/g, '_')}_scorecard.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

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
      <div className="glass-card" style={{ maxWidth: '650px', width: '100%', position: 'relative' }}>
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
            <FileText size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Export & Share Scorecard</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Generate Markdown report, download JSON, or print to PDF</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn-glass" onClick={handlePrint} style={{ justifyContent: 'flex-start', padding: '1rem', fontSize: '0.95rem' }}>
            <Printer size={20} color="var(--emerald-primary)" />
            <div style={{ textAlign: 'left' }}>
              <strong style={{ display: 'block', color: 'var(--text-main)' }}>Print / Save as PDF</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Opens browser print window formatted for executive reports.</span>
            </div>
          </button>

          <button className="btn-glass" onClick={handleCopyMarkdown} style={{ justifyContent: 'flex-start', padding: '1rem', fontSize: '0.95rem' }}>
            {copied ? <Check size={20} color="var(--emerald-primary)" /> : <Copy size={20} color="var(--cyan-accent)" />}
            <div style={{ textAlign: 'left' }}>
              <strong style={{ display: 'block', color: 'var(--text-main)' }}>{copied ? 'Copied Markdown to Clipboard!' : 'Copy Markdown Report'}</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Formatted for Notion, Slack, or GitHub pitch docs.</span>
            </div>
          </button>

          <button className="btn-glass" onClick={handleDownloadJSON} style={{ justifyContent: 'flex-start', padding: '1rem', fontSize: '0.95rem' }}>
            <Download size={20} color="var(--indigo-accent)" />
            <div style={{ textAlign: 'left' }}>
              <strong style={{ display: 'block', color: 'var(--text-main)' }}>Download Full JSON Data</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Export raw structured evaluation data for programmatic analysis.</span>
            </div>
          </button>
        </div>

        <div style={{ textAlign: 'right' }}>
          <button className="btn-glass" onClick={onClose}>Close Window</button>
        </div>
      </div>
    </div>
  );
}
