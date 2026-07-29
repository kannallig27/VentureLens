import React from 'react';
import { Target, Key, BookmarkCheck, PlusCircle, FileSpreadsheet, Presentation } from 'lucide-react';

export default function Navbar({ onOpenApiKey, onOpenHistory, savedCount, onResetForm, hasApiKey, onOpenImport, onOpenDeckModal }) {
  return (
    <header className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <a href="#" className="brand-logo" onClick={(e) => { e.preventDefault(); onResetForm(); }}>
          <div className="brand-icon-wrapper">
            <Target size={22} />
          </div>
          <span>VentureLens</span>
          <span className="brand-badge">AI Scorecard</span>
        </a>
      </div>

      <div className="nav-actions">
        <button className="btn-glass" onClick={onResetForm} title="Start new startup evaluation">
          <PlusCircle size={16} />
          <span>New Pitch</span>
        </button>

        <button className="btn-glass" onClick={onOpenDeckModal} title="Upload founder PDF or PPTX pitch deck">
          <Presentation size={16} color="var(--indigo-accent)" />
          <span>Upload Pitch Deck</span>
        </button>

        <button className="btn-glass" onClick={onOpenImport} title="Import startup pitches from CSV or Excel">
          <FileSpreadsheet size={16} color="var(--emerald-primary)" />
          <span>Import Spreadsheet</span>
        </button>

        <button className="btn-glass" onClick={onOpenHistory} title="View saved evaluations">
          <BookmarkCheck size={16} />
          <span>Saved ({savedCount})</span>
        </button>

        <button 
          className={`btn-glass ${hasApiKey ? 'btn-secondary' : ''}`} 
          onClick={onOpenApiKey}
          title="Configure Gemini API key"
        >
          <Key size={16} />
          <span>{hasApiKey ? 'Gemini API Active' : 'API Key'}</span>
        </button>
      </div>
    </header>
  );
}
