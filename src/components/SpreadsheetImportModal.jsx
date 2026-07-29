import React, { useState } from 'react';
import { FileSpreadsheet, Upload, Download, X, CheckCircle, ArrowRight, Play, FileText, Clipboard, Layers } from 'lucide-react';
import { parseCSV, generateCSVTemplate } from '../utils/csvParser';
import { parseExcelWorkbook } from '../utils/excelParser';

export default function SpreadsheetImportModal({ isOpen, onClose, onSelectStartup, onBatchEvaluate }) {
  const [activeTab, setActiveTab] = useState('upload');
  const [pastedText, setPastedText] = useState('');
  
  // Sheet state for multi-tab Excel files
  const [sheetNames, setSheetNames] = useState([]);
  const [sheetsData, setSheetsData] = useState({});
  const [selectedSheet, setSelectedSheet] = useState('');

  const [parsedStartups, setParsedStartups] = useState([]);
  const [fileName, setFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setErrorMsg('');
    setSheetNames([]);
    setSheetsData({});

    const reader = new FileReader();

    // Check if file is binary Excel (.xlsx, .xls)
    if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
      reader.onload = (evt) => {
        const buffer = evt.target?.result;
        if (buffer) {
          const workbookData = parseExcelWorkbook(buffer);
          if (workbookData.sheetNames.length === 0 || workbookData.totalStartupsFound === 0) {
            setErrorMsg('No valid startup rows found in Excel workbook. Please verify column headers match (e.g. Startup Name, Elevator Pitch).');
          } else {
            setSheetNames(workbookData.sheetNames);
            setSheetsData(workbookData.sheets);
            const firstSheet = workbookData.sheetNames[0];
            setSelectedSheet(firstSheet);
            setParsedStartups(workbookData.sheets[firstSheet] || []);
          }
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      // CSV or TXT text file
      reader.onload = (evt) => {
        const content = evt.target?.result;
        if (typeof content === 'string') {
          const results = parseCSV(content);
          if (results.length === 0) {
            setErrorMsg('Could not parse valid startup rows from file. Please verify column headers match (e.g. Startup Name, Elevator Pitch).');
          } else {
            setParsedStartups(results);
          }
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSheetChange = (sheetName) => {
    setSelectedSheet(sheetName);
    if (sheetName === 'ALL_SHEETS') {
      let combined = [];
      Object.values(sheetsData).forEach(arr => {
        combined = combined.concat(arr);
      });
      setParsedStartups(combined);
    } else {
      setParsedStartups(sheetsData[sheetName] || []);
    }
  };

  const handleParsePasted = () => {
    setErrorMsg('');
    if (!pastedText.trim()) {
      setErrorMsg('Please paste some CSV or tab-separated spreadsheet rows first.');
      return;
    }
    const results = parseCSV(pastedText);
    if (results.length === 0) {
      setErrorMsg('Could not parse valid startup rows. Ensure the first line contains headers (e.g. Startup Name, Pitch).');
    } else {
      setParsedStartups(results);
    }
  };

  const handleDownloadTemplate = () => {
    const template = generateCSVTemplate();
    const blob = new Blob([template], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'venturelens_startups_template.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSelectRow = (startup) => {
    onSelectStartup(startup);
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
      <div className="glass-card" style={{ maxWidth: '920px', width: '100%', maxHeight: '88vh', overflowY: 'auto', position: 'relative' }}>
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
          <div className="brand-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
            <FileSpreadsheet size={22} color="var(--emerald-primary)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Import Startups from Spreadsheet</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Supports Excel (.xlsx, .xls) multi-tab workbooks, CSV files, or copied table cells.
            </p>
          </div>
        </div>

        {/* Action Tabs & Template Download */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div className="tabs-nav" style={{ margin: 0, border: 'none', padding: 0 }}>
            <button 
              className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              <Upload size={16} /> Upload Excel / CSV
            </button>
            <button 
              className={`tab-btn ${activeTab === 'paste' ? 'active' : ''}`}
              onClick={() => setActiveTab('paste')}
            >
              <Clipboard size={16} /> Paste Copied Cells
            </button>
          </div>

          <button className="btn-glass" onClick={handleDownloadTemplate} style={{ fontSize: '0.82rem', padding: '0.45rem 0.85rem' }}>
            <Download size={14} color="var(--cyan-accent)" />
            <span>Download CSV Template</span>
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
            <FileSpreadsheet size={40} color="var(--emerald-primary)" style={{ marginBottom: '0.75rem', opacity: 0.8 }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>
              Upload Excel (.xlsx) or CSV File
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <strong>Single Tab or Multi-Tab:</strong> Companies can be listed in separate rows on 1 sheet, or organized across multiple Excel tabs!
            </p>

            <label className="btn-primary" style={{ display: 'inline-flex', cursor: 'pointer' }}>
              <Upload size={18} />
              <span>Choose Excel or CSV File</span>
              <input type="file" accept=".xlsx, .xls, .csv, .tsv, .txt" onChange={handleFileUpload} style={{ display: 'none' }} />
            </label>

            {fileName && (
              <p style={{ marginTop: '0.75rem', fontSize: '0.88rem', color: 'var(--emerald-primary)', fontWeight: 600 }}>
                Loaded file: {fileName}
              </p>
            )}
          </div>
        )}

        {/* Tab 2: Paste Copied Rows */}
        {activeTab === 'paste' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <textarea 
                className="form-textarea"
                placeholder={`Paste your copied Excel or Google Sheets cells here...
e.g.
Startup Name\tIndustry\tElevator Pitch
PulseAI\tB2B SaaS / Enterprise AI\tAutonomous AI Sales SDR for B2B deals`}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                rows={6}
              />
            </div>
            <button className="btn-primary" onClick={handleParsePasted} style={{ width: '100%' }}>
              <FileText size={18} />
              <span>Parse Pasted Data</span>
            </button>
          </div>
        )}

        {errorMsg && (
          <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', color: '#fb7185', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
            {errorMsg}
          </div>
        )}

        {/* Multi-Tab Excel Workbook Switcher */}
        {sheetNames.length > 1 && (
          <div style={{ background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.25)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem', fontSize: '0.88rem', fontWeight: 700, color: 'var(--cyan-accent)' }}>
              <Layers size={18} />
              <span>Multiple Excel Tabs Detected ({sheetNames.length} Sheets)</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {sheetNames.map(name => (
                <button
                  key={name}
                  type="button"
                  className={`preset-pill ${selectedSheet === name ? 'badge-cyan' : ''}`}
                  onClick={() => handleSheetChange(name)}
                  style={{ fontWeight: selectedSheet === name ? 700 : 500 }}
                >
                  Tab: {name} ({(sheetsData[name] || []).length})
                </button>
              ))}
              <button
                type="button"
                className={`preset-pill ${selectedSheet === 'ALL_SHEETS' ? 'badge-emerald' : ''}`}
                onClick={() => handleSheetChange('ALL_SHEETS')}
                style={{ fontWeight: selectedSheet === 'ALL_SHEETS' ? 700 : 500 }}
              >
                All Tabs Combined ({Object.values(sheetsData).reduce((a, b) => a + b.length, 0)})
              </button>
            </div>
          </div>
        )}

        {/* Parsed Results Data Grid */}
        {parsedStartups.length > 0 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--emerald-primary)" />
                Parsed {parsedStartups.length} Startup {parsedStartups.length === 1 ? 'Entry' : 'Entries'}
              </h4>

              {onBatchEvaluate && (
                <button 
                  className="btn-primary" 
                  onClick={() => { onBatchEvaluate(parsedStartups); onClose(); }}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
                >
                  <Play size={16} />
                  <span>Batch Evaluate All ({parsedStartups.length})</span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {parsedStartups.map((item, idx) => (
                <div 
                  key={item.id || idx}
                  style={{
                    background: 'rgba(13, 20, 34, 0.6)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{item.name}</strong>
                      <span className="preset-pill badge-cyan" style={{ fontSize: '0.75rem' }}>{item.industry}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.pitch || 'No pitch summary provided'}
                    </p>
                  </div>

                  <button 
                    className="btn-glass"
                    onClick={() => handleSelectRow(item)}
                    style={{ fontSize: '0.84rem', padding: '0.45rem 0.9rem' }}
                  >
                    <span>Import to Pitch Form</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
