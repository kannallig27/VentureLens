/**
 * CSV / TSV Parsing utility for VentureLens batch spreadsheet imports
 */

export function parseCSV(csvText) {
  if (!csvText || !csvText.trim()) return [];

  // Normalize line endings
  const lines = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  // Determine delimiter (comma or tab)
  const firstLine = lines[0];
  const delimiter = firstLine.includes('\t') ? '\t' : ',';

  // Helper to split CSV row handling quoted fields
  const parseRow = (rowStr) => {
    const fields = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < rowStr.length; i++) {
      const char = rowStr[i];
      if (char === '"') {
        if (inQuotes && rowStr[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === delimiter && !inQuotes) {
        fields.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    fields.push(current.trim());
    return fields;
  };

  const rawHeaders = parseRow(lines[0]);
  const normalizedHeaders = rawHeaders.map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));

  // Map header indexes
  const findHeaderIndex = (aliases) => {
    for (const alias of aliases) {
      const normAlias = alias.toLowerCase().replace(/[^a-z0-9]/g, '');
      const index = normalizedHeaders.findIndex(h => h.includes(normAlias));
      if (index !== -1) return index;
    }
    return -1;
  };

  const idxName = findHeaderIndex(['startupname', 'startup', 'company', 'name', 'title']);
  const idxIndustry = findHeaderIndex(['industry', 'category', 'sector', 'domain']);
  const idxStage = findHeaderIndex(['stage', 'fundingstage', 'round']);
  const idxPitch = findHeaderIndex(['pitch', 'elevatorpitch', 'description', 'summary', 'about']);
  const idxProblem = findHeaderIndex(['problem', 'painpoint', 'friction']);
  const idxSolution = findHeaderIndex(['solution', 'product']);
  const idxAudience = findHeaderIndex(['targetaudience', 'audience', 'customer', 'icp']);
  const idxFounder = findHeaderIndex(['founderadvantage', 'founder', 'team', 'secretsauce', 'edge']);
  const idxMarketSize = findHeaderIndex(['targetmarketsize', 'marketsize', 'tam']);

  const results = [];

  for (let i = 1; i < lines.length; i++) {
    const row = parseRow(lines[i]);
    if (row.length === 0 || (row.length === 1 && !row[0])) continue;

    const nameVal = idxName !== -1 ? row[idxName] : row[0] || `Startup #${i}`;
    const pitchVal = idxPitch !== -1 ? row[idxPitch] : (row[1] || nameVal);

    if (!nameVal && !pitchVal) continue;

    results.push({
      id: `csv-row-${i}-${Date.now()}`,
      name: nameVal || `Startup #${i}`,
      industry: (idxIndustry !== -1 && row[idxIndustry]) ? row[idxIndustry] : 'B2B SaaS / Enterprise AI',
      stage: (idxStage !== -1 && row[idxStage]) ? row[idxStage] : 'Pre-seed',
      pitch: pitchVal || '',
      problem: idxProblem !== -1 ? (row[idxProblem] || '') : '',
      solution: idxSolution !== -1 ? (row[idxSolution] || '') : '',
      targetAudience: idxAudience !== -1 ? (row[idxAudience] || '') : '',
      founderAdvantage: idxFounder !== -1 ? (row[idxFounder] || '') : '',
      targetMarketSize: idxMarketSize !== -1 ? (row[idxMarketSize] || '') : ''
    });
  }

  return results;
}

export function generateCSVTemplate() {
  return `Startup Name,Industry,Stage,Elevator Pitch,Problem,Solution,Target Audience,Founder Advantage,Target Market Size
PulseAI,B2B SaaS / Enterprise AI,Pre-seed,"Autonomous AI Sales SDR for B2B deals","Manual sales prospecting burns 65% of rep time","AI SDR crafts personalized outreach and books calls","Mid-market B2B SaaS","Ex-Gong VP Sales & OpenAI AI Staff","$14B TAM"
SolarYield,ClimateTech / Clean Energy,Seed,"AI microgrid orchestration for commercial real estate","Commercial solar panels lose 35% ROI on static dispatch","Predictive AI dispatches battery power to peak grid markets","Commercial REITs & warehouses","Ex-Tesla Energy Director & MIT PhD","$28B TAM"
BioTrace Health,HealthTech / BioTech,Idea Stage,"IoT monitoring for cold-chain vaccine transit","Over $35B biopharmaceuticals lost in shipping yearly","Cellular IoT predicts temp decay 4hrs in advance","Global pharma manufacturers & bio-logistics","DHL logistics lead with 3 thermal patents","$19B TAM"`;
}
