import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import StartupForm from './components/StartupForm';
import ScoreDashboard from './components/ScoreDashboard';
import DeepInsightsSection from './components/DeepInsightsSection';
import ComparisonDrawer from './components/ComparisonDrawer';
import ApiKeyModal from './components/ApiKeyModal';
import ExportModal from './components/ExportModal';
import SpreadsheetImportModal from './components/SpreadsheetImportModal';
import PitchDeckUploadModal from './components/PitchDeckUploadModal';
import { evaluateStartup } from './services/aiEvaluator';

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('venturelens_gemini_key') || '');
  const [savedEvaluations, setSavedEvaluations] = useState(() => {
    try {
      const stored = localStorage.getItem('venturelens_saved_evals');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [currentEvaluation, setCurrentEvaluation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [importedStartup, setImportedStartup] = useState(null);

  // Modals state
  const [isApiKeyOpen, setIsApiKeyOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isDeckOpen, setIsDeckOpen] = useState(false);

  const handleNewPitch = () => {
    setCurrentEvaluation(null);
    setImportedStartup(null);
    setResetKey(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Save evaluations to localStorage
  useEffect(() => {
    localStorage.setItem('venturelens_saved_evals', JSON.stringify(savedEvaluations));
  }, [savedEvaluations]);

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('venturelens_gemini_key', key);
    } else {
      localStorage.removeItem('venturelens_gemini_key');
    }
  };

  const handleEvaluate = async (formData) => {
    setIsLoading(true);
    try {
      const result = await evaluateStartup(formData, apiKey);
      setCurrentEvaluation(result);
      setIsLoading(false);

      // Trigger confetti if high score
      if (result.overallScore >= 8.0) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // Smooth scroll down to dashboard
      setTimeout(() => {
        window.scrollTo({ top: 380, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error("Evaluation error:", err);
      alert("Evaluation encountered an error. Falling back to built-in evaluation engine.");
      setIsLoading(false);
    }
  };

  const handleSelectImportedStartup = (startup) => {
    setImportedStartup(startup);
    setCurrentEvaluation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBatchEvaluate = async (startups) => {
    setIsLoading(true);
    const newEvaluations = [];
    for (const item of startups) {
      try {
        const evalRes = await evaluateStartup(item, apiKey);
        newEvaluations.push(evalRes);
      } catch (err) {
        console.error("Batch eval error for:", item.name, err);
      }
    }
    setIsLoading(false);
    if (newEvaluations.length > 0) {
      setSavedEvaluations(prev => [...newEvaluations, ...prev]);
      setCurrentEvaluation(newEvaluations[0]);
      setIsHistoryOpen(true);
    }
  };

  const handleSaveCurrentEvaluation = () => {
    if (!currentEvaluation) return;
    const exists = savedEvaluations.some(e => e.startupName === currentEvaluation.startupName && e.evaluatedAt === currentEvaluation.evaluatedAt);
    if (exists) return;
    setSavedEvaluations([currentEvaluation, ...savedEvaluations]);
  };

  const handleDeleteEvaluation = (idx) => {
    setSavedEvaluations(savedEvaluations.filter((_, i) => i !== idx));
  };

  const isCurrentSaved = currentEvaluation && savedEvaluations.some(
    e => e.startupName === currentEvaluation.startupName && e.evaluatedAt === currentEvaluation.evaluatedAt
  );

  return (
    <div className="app-container">
      <Navbar 
        onOpenApiKey={() => setIsApiKeyOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenImport={() => setIsImportOpen(true)}
        onOpenDeckModal={() => setIsDeckOpen(true)}
        savedCount={savedEvaluations.length}
        onResetForm={handleNewPitch}
        hasApiKey={Boolean(apiKey)}
      />

      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Startup Pitch Input Form */}
        <StartupForm 
          onSubmitEvaluation={handleEvaluate}
          isLoading={isLoading}
          resetKey={resetKey}
          onOpenImport={() => setIsImportOpen(true)}
          onOpenDeckModal={() => setIsDeckOpen(true)}
          importedStartup={importedStartup}
        />

        {/* Evaluation Scorecard & Dashboard */}
        {currentEvaluation && (
          <>
            <ScoreDashboard 
              evaluation={currentEvaluation}
              onSaveEvaluation={handleSaveCurrentEvaluation}
              isSaved={isCurrentSaved}
              onExport={() => setIsExportOpen(true)}
            />

            <DeepInsightsSection 
              evaluation={currentEvaluation}
            />
          </>
        )}
      </main>

      {/* Modals & Drawers */}
      <ApiKeyModal 
        isOpen={isApiKeyOpen}
        onClose={() => setIsApiKeyOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      <PitchDeckUploadModal 
        isOpen={isDeckOpen}
        onClose={() => setIsDeckOpen(false)}
        onSelectStartup={handleSelectImportedStartup}
        onEvaluateDirectly={handleEvaluate}
      />

      <SpreadsheetImportModal 
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onSelectStartup={handleSelectImportedStartup}
        onBatchEvaluate={handleBatchEvaluate}
      />

      <ComparisonDrawer 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedEvaluations={savedEvaluations}
        onLoadEvaluation={(item) => setCurrentEvaluation(item)}
        onDeleteEvaluation={handleDeleteEvaluation}
      />

      <ExportModal 
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        evaluation={currentEvaluation}
      />
    </div>
  );
}
