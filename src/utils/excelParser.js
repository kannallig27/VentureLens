import * as XLSX from 'xlsx';
import { parseCSV } from './csvParser';

/**
 * Parses an Excel (.xlsx / .xls) file binary array buffer.
 * Returns an object with sheetNames and mapped startup objects for each sheet.
 */
export function parseExcelWorkbook(arrayBuffer) {
  try {
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const sheetNames = workbook.SheetNames || [];
    const sheets = {};

    let totalStartupsFound = 0;

    sheetNames.forEach((sheetName) => {
      const worksheet = workbook.Sheets[sheetName];
      // Convert worksheet to CSV text
      const csvText = XLSX.utils.sheet_to_csv(worksheet);
      const parsedRows = parseCSV(csvText);

      // If the sheet itself is structured as key-value pairs (e.g. single company per tab)
      // Check if key-value detection finds a single company profile
      if (parsedRows.length === 0) {
        const keyValCompany = parseSingleCompanySheet(worksheet, sheetName);
        if (keyValCompany) {
          sheets[sheetName] = [keyValCompany];
          totalStartupsFound += 1;
          return;
        }
      }

      sheets[sheetName] = parsedRows;
      totalStartupsFound += parsedRows.length;
    });

    return {
      sheetNames,
      sheets,
      totalStartupsFound
    };
  } catch (err) {
    console.error("Excel parsing error:", err);
    return { sheetNames: [], sheets: {}, totalStartupsFound: 0 };
  }
}

/**
 * Helper to parse a sheet where 1 company's info is laid out in key-value rows
 * (e.g. Row 1: "Company Name": "PulseAI", Row 2: "Elevator Pitch": "...", etc.)
 */
function parseSingleCompanySheet(worksheet, defaultName) {
  const jsonRows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  if (!jsonRows || jsonRows.length === 0) return null;

  const dataMap = {};
  jsonRows.forEach(row => {
    if (Array.isArray(row) && row.length >= 2) {
      const key = String(row[0] || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const val = String(row[1] || '').trim();
      if (key && val) {
        dataMap[key] = val;
      }
    }
  });

  const name = dataMap.startupname || dataMap.companyname || dataMap.name || defaultName;
  const pitch = dataMap.pitch || dataMap.elevatorpitch || dataMap.description || dataMap.about || '';

  if (!pitch && Object.keys(dataMap).length < 2) return null;

  return {
    id: `excel-tab-${defaultName}-${Date.now()}`,
    name: name || defaultName,
    industry: dataMap.industry || dataMap.category || 'B2B SaaS / Enterprise AI',
    stage: dataMap.stage || 'Pre-seed',
    pitch: pitch || 'Imported from tab profile',
    problem: dataMap.problem || dataMap.painpoint || '',
    solution: dataMap.solution || '',
    targetAudience: dataMap.targetaudience || dataMap.audience || '',
    founderAdvantage: dataMap.founderadvantage || dataMap.team || '',
    targetMarketSize: dataMap.targetmarketsize || dataMap.tam || ''
  };
}
