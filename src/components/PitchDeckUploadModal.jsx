import React, { useState } from 'react';
import { Presentation, Upload, X, CheckCircle, ArrowRight, FileText, Sparkles, AlertCircle, Layers } from 'lucide-react';
import { extractTextFromPDF, extractTextFromPPTX, synthesizePitchDeckText } from '../utils/pitchDeckParser';

export default function PitchDeckUploadModal({ isOpen, onClose, onSelectStartup, onEvaluateDirectly }) {
  const [activeTab, setActiveTab] = useState('upload');
  const [pastedText, setPastedText] = useState('');
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [extractedStartup, setExtractedStartup] = useState(null);
  const [numSlides, setNumSlides] = useState(0);

  if (!isOpen) return null;

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setErrorMsg('');
    setIsLoading(true);
    setExtractedStartup(null);

    try {
      let rawText = '';
      let slidesCount = 1;

      if (file.name.toLowerCase().endsWith('.pdf')) {
        const buffer = await file.arrayBuffer();
        const res = await extractTextFromPDF(buffer);
        rawText = res.text;
        slidesCount = res.numPages;
      } else if (file.name.toLowerCase().endsWith('.pptx')) {
        const buffer = await file.arrayBuffer();
        const res = await extractTextFromPPTX(buffer);
        rawText = res.text;
        slidesCount = res.numPages;
      } else {
        // Plain text file (.txt, .md)
        rawText = await file.text();
        slidesCount = Math.max(1, rawText.split('\n\n').length);
      }

      setNumSlides(slidesCount);
      const synthesized = synthesizePitchDeckText(rawText, file.name);
      if (!synthesized) {
        setErrorMsg('Could not extract readable text from pitch deck file. Try pasting the pitch text manually.');
      } else {
        setExtractedStartup(synthesized);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Error processing pitch deck file.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleParsePasted = () => {
    setErrorMsg('');
    if (!pastedText.trim()) {
      setErrorMsg('Please paste your pitch deck text or transcript first.');
      return;
    }
    const synthesized = synthesizePitchDeckText(pastedText, 'Pasted Pitch Deck');
    if (!synthesized) {
      setErrorMsg('Could not parse valid pitch details from text.');
    } else {
      setNumSlides(Math.max(1, pastedText.split('---').length - 1));
      setExtractedStartup(synthesized);
    }
  };

  const handleImportToForm = () => {
    if (!extractedStartup) return;
    onSelectStartup(extractedStartup);
    onClose();
  };

  const handleDirectEvaluate = () => {
    if (!extractedStartup) return;
    onEvaluateDirectly(extractedStartup);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(5, 10, 20, 0.88)',
      backdropFilter: 'blur(14px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="glass-card" style={{ maxWidth: '820px', width: '100%', maxHeight: '88vh', overflowY: 'auto', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div className="brand-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--indigo-accent)' }}>
            <Presentation size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Upload Founder Pitch Deck</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Upload PDF or PowerPoint pitch deck files (.pdf, .pptx) for automated AI scorecard analysis.
            </p>
          </div>
        </div>

        {/* Action Tabs */}
        <div className="tabs-nav" style={{ marginBottom: '1.25rem' }}>
          <button 
            className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            <Upload size={16} /> Upload PDF / PPTX Deck
          </button>
          <button 
            className={`tab-btn ${activeTab === 'paste' ? 'active' : ''}`}
            onClick={() => setActiveTab('paste')}
          >
            <FileText size={16} /> Paste Deck Text / Transcript
          </button>
        </div>

        {/* Tab 1: Upload File */}
        {activeTab === 'upload' && (
          <div style={{
            border: '2px dashed var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            background: 'rgba(13, 20, 34, 0.4)',
            marginBottom: '1.5rem'
          }}>
            <Presentation size={44} color="var(--indigo-accent)" style={{ marginBottom: '0.75rem', opacity: 0.8 }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>
              Upload Founder Presentation Deck
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Supports Adobe PDF (.pdf) and Microsoft PowerPoint (.pptx) pitch decks.
            </p>

            <label className="btn-primary" style={{ display: 'inline-flex', cursor: 'pointer', background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>
              <Upload size={18} />
              <span>{isLoading ? 'Processing Pitch Deck...' : 'Choose Deck File'}</span>
              <input type="file" accept=".pdf, .pptx, .txt, .md" onChange={handleFileUpload} style={{ display: 'none' }} disabled={isLoading} />
            </label>

            {fileName && (
              <p style={{ marginTop: '0.75rem', fontSize: '0.88rem', color: 'var(--cyan-accent)', fontWeight: 600 }}>
                Loaded file: {fileName}
              </p>
            )}
          </div>
        )}

        {/* Tab 2: Paste Transcript */}
        {activeTab === 'paste' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <textarea 
                className="form-textarea"
                placeholder={`Paste your pitch deck slide text or executive summary transcript here...
e.g.
Slide 1: PulseAI - Autonomous SDR for B2B Sales
Slide 2: Problem - B2B sales reps burn 65% of their time on manual prospecting...
Slide 3: Solution - Autonomous AI SDR integrated into CRMs...`}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                rows={6}
              />
            </div>
            <button className="btn-primary" onClick={handleParsePasted} style={{ width: '100%', background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>
              <Sparkles size={18} />
              <span>Analyze Pasted Pitch Deck</span>
            </button>
          </div>
        )}

        {errorMsg && (
          <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', color: '#fb7185', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
            {errorMsg}
          </div>
        )}

        {/* AI Extracted Pitch Deck Preview Card */}
        {extractedStartup && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(6, 182, 212, 0.1))',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={20} color="var(--emerald-primary)" />
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--emerald-primary)' }}>AI Extracted Deck Summary</span>
              </div>

              <span className="preset-pill badge-emerald" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                Extracted from {numSlides} Slide Deck
              </span>
            </div>

            {/* Editable Startup Name Input */}
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label" style={{ color: 'var(--cyan-accent)' }}>
                Startup Name (Verify or Edit below if needed):
              </label>
              <input 
                type="text" 
                className="form-input"
                style={{ fontWeight: 800, fontSize: '1.1rem', borderColor: 'var(--indigo-accent)' }}
                value={extractedStartup.name}
                onChange={(e) => setExtractedStartup(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter startup name..."
              />
            </div>

            {/* Editable Pitch */}
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">
                Elevator Pitch:
              </label>
              <textarea 
                className="form-textarea"
                rows={2}
                value={extractedStartup.pitch}
                onChange={(e) => setExtractedStartup(prev => ({ ...prev, pitch: e.target.value }))}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <div><strong>Problem: </strong>{extractedStartup.problem}</div>
              <div><strong>Solution: </strong>{extractedStartup.solution}</div>
              <div><strong>Founder Edge: </strong>{extractedStartup.founderAdvantage}</div>
              <div><strong>Market Size: </strong>{extractedStartup.targetMarketSize}</div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button className="btn-glass" onClick={handleImportToForm} style={{ fontSize: '0.88rem' }}>
                <span>Populate Input Form</span>
              </button>

              <button className="btn-primary" onClick={handleDirectEvaluate} style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                <Sparkles size={16} />
                <span>Evaluate Scorecard Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
