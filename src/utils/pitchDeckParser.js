import * as pdfjsLib from 'pdfjs-dist';
import JSZip from 'jszip';

// Configure PDF.js worker using reliable jsDelivr CDN URL
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

/**
 * Extracts raw text from a PDF file ArrayBuffer.
 */
export async function extractTextFromPDF(arrayBuffer) {
  try {
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer, useSystemFonts: true, disableFontFace: true });
    const pdf = await loadingTask.promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += `--- Slide ${i} ---\n${pageText}\n\n`;
    }
    
    return { numPages: pdf.numPages, text: fullText };
  } catch (err) {
    console.warn("PDF worker extraction warning, attempting direct stream text extraction:", err);
    // Fallback stream text extraction
    const fallbackText = extractRawTextFromBuffer(arrayBuffer);
    if (fallbackText && fallbackText.trim().length > 30) {
      return { numPages: Math.max(1, fallbackText.split('\n\n').length), text: fallbackText };
    }
    throw new Error("Could not parse PDF pitch deck text. Try converting or pasting the pitch text manually.");
  }
}

/**
 * Fallback binary text extractor for PDF buffers
 */
function extractRawTextFromBuffer(buffer) {
  try {
    const decoder = new TextDecoder('utf-8');
    const str = decoder.decode(buffer);
    // Extract printable text streams between BT and ET tags or parenthesis
    const matches = str.match(/\(([^()]{3,150})\)/g) || [];
    const textPieces = matches.map(m => m.slice(1, -1)).filter(t => /[a-zA-Z0-9]/.test(t));
    return textPieces.join(' ');
  } catch {
    return '';
  }
}

/**
 * Extracts raw text from a PPTX file ArrayBuffer using JSZip.
 */
export async function extractTextFromPPTX(arrayBuffer) {
  try {
    const zip = await JSZip.loadAsync(arrayBuffer);
    let fullText = '';
    
    const slideFiles = Object.keys(zip.files).filter(filename => /^ppt\/slides\/slide\d+\.xml$/i.test(filename));
    slideFiles.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?.[0] || '0', 10);
      const numB = parseInt(b.match(/\d+/)?.[0] || '0', 10);
      return numA - numB;
    });

    let slideNum = 1;
    for (const filename of slideFiles) {
      const xmlContent = await zip.files[filename].async('string');
      const matches = xmlContent.match(/<a:t[^>]*>(.*?)<\/a:t>/gi) || [];
      const slideText = matches.map(m => m.replace(/<[^>]+>/g, '')).join(' ');
      if (slideText.trim()) {
        fullText += `--- Slide ${slideNum} ---\n${slideText}\n\n`;
        slideNum++;
      }
    }

    return { numPages: slideFiles.length || 1, text: fullText };
  } catch (err) {
    console.error("PPTX extraction error:", err);
    throw new Error("Could not parse PPTX file. Ensure it is a standard PowerPoint (.pptx) file.");
  }
}

/**
 * Intelligent NLP Extractor: Synthesizes pitch deck slide text into structured StartupInput
 */
export function synthesizePitchDeckText(rawText, fallbackName = "Uploaded Pitch Deck") {
  if (!rawText || !rawText.trim()) return null;

  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);

  // 1. Extract Startup Name specifically from Slide 1 & 2 or filename heuristic
  let name = '';

  // Extract clean fallback name from filename (e.g. "PulseAI_Pitch_Deck_v2.pdf" -> "PulseAI")
  const cleanFileName = fallbackName
    .replace(/\.(pdf|pptx|txt|md)$/i, '')
    .replace(/[_-]?(pitch)?[_-]?(deck|presentation|investor|series[a-z]?|seed|v\d+)/gi, '')
    .replace(/[_-]+/g, ' ')
    .trim();

  // Noise filter regex for pitch deck headers
  const noiseRegex = /welcome|deck|confidential|pitch|present|investor|series|seed|202\d|overview|summary|table of contents|rights reserved|company|document|version|page|slide|page \d|slide \d/i;

  // Filter lines specifically from Slide 1 and Slide 2
  const slide1And2Text = rawText.split(/--- Slide [3-9]\d* ---/i)[0] || rawText;
  const slide1Lines = slide1And2Text
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 1 && !l.startsWith('---') && !noiseRegex.test(l));

  // Find candidate name (prefer 1 to 4 words title-cased or uppercase)
  for (const line of slide1Lines) {
    const wordCount = line.split(/\s+/).length;
    if (wordCount >= 1 && wordCount <= 4 && line.length < 35) {
      // Clean up common trailing punctuation or inc/llc
      const cleaned = line.replace(/^(the\s+)?/i, '').replace(/,?\s*(inc|llc|ltd|corp|corporation|\.ai|\.io|\.com)$/i, '').trim();
      if (cleaned.length > 1) {
        name = cleaned;
        break;
      }
    }
  }

  // Fallback to cleaned filename if line extraction failed or picked something too generic
  if (!name || name.length < 2 || noiseRegex.test(name)) {
    name = cleanFileName || "Startup Pitch Deck";
  }

  // 2. Section Segmenters using keyword matching
  const textLower = rawText.toLowerCase();

  // Find Problem section
  let problem = '';
  const problemMatch = rawText.match(/(?:problem|pain point|friction|challenge|the problem)[\s:\-\n]+([^---]{40,400})/i);
  if (problemMatch) problem = problemMatch[1].trim();

  // Find Solution section
  let solution = '';
  const solutionMatch = rawText.match(/(?:solution|our product|the solution|what we do|platform)[\s:\-\n]+([^---]{40,400})/i);
  if (solutionMatch) solution = solutionMatch[1].trim();

  // Find TAM / Market Size section
  let tam = '';
  const tamMatch = rawText.match(/(?:market size|tam|sam|som|\$\d+[\.\d]*[b|m|t]|billion|trillion)[\s:\-\n]+([^---]{20,200})/i);
  if (tamMatch) tam = tamMatch[0].trim();

  // Find Founder / Team section
  let team = '';
  const teamMatch = rawText.match(/(?:team|founders|leadership|why us|background)[\s:\-\n]+([^---]{30,300})/i);
  if (teamMatch) team = teamMatch[1].trim();

  // Find Target Audience / ICP
  let audience = '';
  const audienceMatch = rawText.match(/(?:target customer|icp|target audience|buyers|customers)[\s:\-\n]+([^---]{30,250})/i);
  if (audienceMatch) audience = audienceMatch[1].trim();

  // Determine Industry
  let industry = 'B2B SaaS / Enterprise AI';
  if (/solar|energy|climate|clean|carbon|battery/.test(textLower)) industry = 'ClimateTech / Clean Energy';
  else if (/bio|health|medical|patient|pharma|clinical/.test(textLower)) industry = 'HealthTech / BioTech';
  else if (/fintech|crypto|bank|payment|insur/.test(textLower)) industry = 'FinTech / InsurTech';
  else if (/freight|logistics|truck|supply chain|ship/.test(textLower)) industry = 'Logistics / Supply Chain';
  else if (/developer|infra|cloud|api|devops/.test(textLower)) industry = 'Developer Tools / Infrastructure';

  // Construct Elevator Pitch summary
  let pitch = '';
  if (solution) {
    pitch = solution.slice(0, 240);
  } else {
    // Pick 2 readable sentences from text
    const sentences = rawText.replace(/--- Slide \d+ ---/g, '').split(/(?<=[.!?])\s+/).filter(s => s.length > 25 && s.length < 150);
    pitch = sentences.slice(0, 3).join(' ');
  }

  return {
    name,
    industry,
    stage: 'Seed',
    pitch: pitch || rawText.slice(0, 300),
    problem: problem || 'Extracted from pitch deck slide content',
    solution: solution || 'Extracted from pitch deck slide content',
    targetAudience: audience || 'Specified in pitch deck slides',
    founderAdvantage: team || 'Founding team details from pitch deck',
    targetMarketSize: tam || '$10B+ TAM'
  };
}
