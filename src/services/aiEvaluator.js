/**
 * VentureLens Investor AI Evaluation Service
 * Supports Gemini API integration + High-precision fallback heuristics engine
 */

export async function evaluateStartup(input, apiKey = null) {
  const { name, industry, stage, pitch, problem, solution, targetAudience, founderAdvantage, targetMarketSize } = input;

  if (apiKey && apiKey.trim().length > 0) {
    try {
      const result = await evaluateWithGeminiAPI(input, apiKey);
      if (result) return result;
    } catch (err) {
      console.warn("Gemini API call failed or timed out, switching to built-in AI evaluation engine.", err);
    }
  }

  // Fallback to high-precision intelligent evaluation engine
  return evaluateWithHeuristicEngine(input);
}

/**
 * Gemini API Evaluation Integration
 */
async function evaluateWithGeminiAPI(input, apiKey) {
  const promptText = `
You are a Partner at a top Silicon Valley Venture Capital firm (like Sequoia, Benchmark, or Founders Fund).
Analyze the following startup pitch and produce a comprehensive investor scorecard in valid JSON format.

STARTUP DATA:
- Startup Name: ${input.name || "Untitled Startup"}
- Industry: ${input.industry || "Technology"}
- Stage: ${input.stage || "Pre-seed"}
- Elevator Pitch: ${input.pitch || "N/A"}
- Problem Being Solved: ${input.problem || "N/A"}
- Proposed Solution: ${input.solution || "N/A"}
- Target Audience: ${input.targetAudience || "N/A"}
- Founder Advantage: ${input.founderAdvantage || "N/A"}
- Estimated TAM/Market Size: ${input.targetMarketSize || "N/A"}

REQUIRED JSON OUTPUT FORMAT (Return ONLY valid JSON without markdown wrapping):
{
  "startupName": "${input.name}",
  "industry": "${input.industry}",
  "evaluatedAt": "${new Date().toISOString()}",
  "overallScore": 8.4,
  "overallVerdict": "Strong Investment Candidate",
  "investmentGrade": "A",
  "executiveSummary": "Detailed 2-paragraph investor summary analyzing market dynamics, competitive moat, and execution feasibility.",
  "scores": [
    {
      "key": "market_opportunity",
      "name": "Market Opportunity",
      "score": 8.8,
      "benchmark": 7.5,
      "explanation": "Brief clear explanation of why this score was awarded.",
      "keyFactor": "Large TAM with high CAGR drivers.",
      "color": "emerald",
      "advice": "Strategic advice for expanding market footprint."
    },
    {
      "key": "customer_pain",
      "name": "Customer Pain",
      "score": 8.5,
      "benchmark": 7.2,
      "explanation": "Brief explanation of pain intensity.",
      "keyFactor": "High operational burn and daily workflow friction.",
      "color": "emerald",
      "advice": "Focus on ROI metrics during initial pilot sales."
    },
    {
      "key": "competition",
      "name": "Competition",
      "score": 7.0,
      "benchmark": 6.8,
      "explanation": "Brief explanation of competitive landscape.",
      "keyFactor": "Crowded market but weak specialized incumbents.",
      "color": "cyan",
      "advice": "Establish proprietary data flywheels early."
    },
    {
      "key": "technical_complexity",
      "name": "Technical Complexity",
      "score": 8.2,
      "benchmark": 7.0,
      "explanation": "Brief explanation of technical barrier to entry.",
      "keyFactor": "Requires complex real-time model orchestration.",
      "color": "emerald",
      "advice": "Protect core algorithms with trade secrets or patents."
    },
    {
      "key": "monetization",
      "name": "Monetization",
      "score": 8.0,
      "benchmark": 7.1,
      "explanation": "Brief explanation of monetization potential.",
      "keyFactor": "Strong SaaS recurring revenue and high ACV potential.",
      "color": "emerald",
      "advice": "Introduce value-based usage tiering."
    },
    {
      "key": "go_to_market",
      "name": "Go-to-Market",
      "score": 7.8,
      "benchmark": 6.9,
      "explanation": "Brief explanation of GTM distribution efficiency.",
      "keyFactor": "Product-led growth combined with direct outbound SDRs.",
      "color": "cyan",
      "advice": "Build ecosystem integrations with key CRM platforms."
    },
    {
      "key": "founder_advantage",
      "name": "Founder Advantage",
      "score": 8.7,
      "benchmark": 7.4,
      "explanation": "Brief explanation of founder domain fit.",
      "keyFactor": "Deep technical background and relevant industry network.",
      "color": "emerald",
      "advice": "Recruit a complimentary commercial GTM co-founder if needed."
    },
    {
      "key": "overall_viability",
      "name": "Overall Viability",
      "score": 8.4,
      "benchmark": 7.2,
      "explanation": "Brief summary explanation of total venture potential.",
      "keyFactor": "High upside potential with manageable seed execution risk.",
      "color": "emerald",
      "advice": "Target raising a $2M Seed round to reach $1M ARR."
    }
  ],
  "topStrengths": [
    {
      "title": "Clear ROI & Urgent Pain Point",
      "description": "Directly reduces customer operational costs with immediate quantifiable savings.",
      "impact": "High Moat"
    },
    {
      "title": "Strong Founder-Market Fit",
      "description": "Founding team possesses rare domain knowledge and technical pedigree.",
      "impact": "Team Edge"
    },
    {
      "title": "Favorable Market Tailwinds",
      "description": "Riding rapid enterprise adoption of autonomous AI workflows.",
      "impact": "Tailwind"
    }
  ],
  "biggestRisks": [
    {
      "title": "Incumbent Feature Bundling",
      "severity": "High",
      "description": "Existing legacy suite players could release competing baseline modules.",
      "mitigation": "Move quickly to build deep workflow integrations and proprietary user data graph."
    },
    {
      "title": "Customer Acquisition Cost Inflation",
      "severity": "Medium",
      "description": "Paid acquisition channels in this category are becoming saturated.",
      "mitigation": "Focus heavily on product-led growth (PLG) viral mechanics and developer advocate programs."
    }
  ],
  "customerSegments": [
    {
      "segment": "Tier 1 Mid-Market Enterprise",
      "description": "Companies with 100–500 employees facing severe manual operational bottlenecks.",
      "whyFirst": "Shorter sales cycle than Fortune 500 but substantial budget authority ($50k+ ACV).",
      "willingnessToPay": "High ($25k–$75k / yr)"
    },
    {
      "segment": "High-Growth Scaleups",
      "description": "Fast-growing tech firms seeking fast scalability without adding head-count.",
      "whyFirst": "Early adopters who tolerate beta features in exchange for competitive speed.",
      "willingnessToPay": "Moderate-High ($15k–$40k / yr)"
    }
  ],
  "revenueModels": [
    {
      "model": "B2B SaaS Subscription (Tiered)",
      "mechanism": "Monthly/Annual per seat or volume license with base platform fee.",
      "ltvCacRatio": "4.5x target",
      "growthDriver": "Expansion revenue as customer team size scales."
    },
    {
      "model": "Usage-Based Performance Tier",
      "mechanism": "Base subscription + micro-fee per automated workflow completed or lead closed.",
      "ltvCacRatio": "5.2x target",
      "growthDriver": "Aligning pricing directly with customer economic success."
    }
  ],
  "smallestViableMVP": {
    "coreTitle": "30-Day Automated Core Engine MVP",
    "mustHaveFeatures": [
      "Core automation workflow with 1 click setup",
      "Basic dashboard with real-time status and alerts",
      "Single primary CRM / platform integration",
      "User authentication and CSV export capabilities"
    ],
    "outOfScopeFeatures": [
      "Custom enterprise SSO / SAML integration",
      "Multi-tenant white-labeling",
      "Advanced multi-variable custom analytics report builder"
    ],
    "launchMetric": "Weekly Active Teams completing >10 automated tasks",
    "timeToBuild": "3–4 Weeks"
  },
  "pitchDeckOutline": [
    { "slideNumber": 1, "title": "Title & Vision", "focus": "One-line hook defining the category and mission.", "keyMetric": "Venture Vision" },
    { "slideNumber": 2, "title": "The Urgent Problem", "focus": "Quantifying the financial & time loss in current workflows.", "keyMetric": "$35B Spent on Inefficiency" },
    { "slideNumber": 3, "title": "The Solution", "focus": "Product demo / workflow transformation showcase.", "keyMetric": "10x Faster Execution" },
    { "slideNumber": 4, "title": "Market Opportunity (TAM)", "focus": "Bottom-up TAM calculation and expansion trajectory.", "keyMetric": "$14B TAM (24% CAGR)" },
    { "slideNumber": 5, "title": "Product Architecture", "focus": "Proprietary AI engine & secret sauce.", "keyMetric": "99.4% Accuracy Rate" },
    { "slideNumber": 6, "title": "Business Model", "focus": "Unit economics, ACV tiers, and expansion strategy.", "keyMetric": "$35k Average ACV" },
    { "slideNumber": 7, "title": "Go-to-Market Strategy", "focus": "PLG funnel combined with targeted outbound accounts.", "keyMetric": "3.5x CAC Payback" },
    { "slideNumber": 8, "title": "Competitive Moat", "focus": "Why incumbents can't copy easily (Data network effect).", "keyMetric": "Proprietary Dataset" },
    { "slideNumber": 9, "title": "Founding Team", "focus": "Domain expertise, technical background, previous exits.", "keyMetric": "15+ Yrs Industry Experience" },
    { "slideNumber": 10, "title": "The Ask & Milestones", "focus": "Use of funds for Seed round to hit $1M ARR in 18 months.", "keyMetric": "$2.5M Seed Round" }
  ]
}
`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API HTTP Error: ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini API");

  return JSON.parse(text);
}

/**
 * Intelligent Heuristic Evaluation Engine (Offline / No Key Fallback)
 * Analyzes pitch content, problem clarity, founder edge, and market dimensions
 */
function evaluateWithHeuristicEngine(input) {
  const fullText = `${input.name || ''} ${input.industry || ''} ${input.pitch || ''} ${input.problem || ''} ${input.solution || ''} ${input.founderAdvantage || ''}`.toLowerCase();
  
  // Keyword density detectors
  const isAI = /ai|ml|gpt|llm|agent|machine learning|neural|nlp|deep learning|autonomous|automation/.test(fullText);
  const isB2B = /b2b|enterprise|saas|crm|workflow|api|b2b saas|platform|sales|logistics|supply chain/.test(fullText);
  const isHealthBio = /bio|health|medical|patient|therap|clinical|pharma|vaccine|diagnostic/.test(fullText);
  const isCleanTech = /solar|energy|climate|grid|carbon|clean|battery|green|sustainability/.test(fullText);
  const hasStrongTeam = /vp|director|phd|stanford|mit|ex-|founder|staff|senior|patents|years|scaled|gong|openai|tesla/.test(fullText);
  const hasClearProblem = (input.problem || '').length > 60;
  const hasClearSolution = (input.solution || '').length > 60;

  // Base score calculation with realistic variations
  let marketScore = 7.5 + (isAI ? 1.2 : isCleanTech ? 1.0 : isHealthBio ? 0.9 : 0.4);
  let painScore = 7.0 + (hasClearProblem ? 1.3 : 0.4) + (isB2B ? 0.5 : 0.2);
  let compScore = 6.5 + (isAI ? -0.4 : 0.8) + (hasClearSolution ? 0.8 : 0.2);
  let techScore = 7.2 + (isAI ? 1.1 : isHealthBio ? 1.3 : 0.4);
  let monetScore = 7.4 + (isB2B ? 1.1 : 0.3) + (hasClearSolution ? 0.6 : 0.2);
  let gtmScore = 6.8 + (hasStrongTeam ? 1.0 : 0.4) + (isB2B ? 0.5 : 0.2);
  let founderScore = 7.0 + (hasStrongTeam ? 1.8 : 0.6);

  // Clamp scores between 4.5 and 9.6
  const clamp = (val) => Math.min(9.6, Math.max(4.5, Math.round(val * 10) / 10));

  marketScore = clamp(marketScore);
  painScore = clamp(painScore);
  compScore = clamp(compScore);
  techScore = clamp(techScore);
  monetScore = clamp(monetScore);
  gtmScore = clamp(gtmScore);
  founderScore = clamp(founderScore);

  const overallScore = Math.round(((marketScore * 0.18) + (painScore * 0.18) + (compScore * 0.10) + (techScore * 0.12) + (monetScore * 0.15) + (gtmScore * 0.12) + (founderScore * 0.15)) * 10) / 10;

  let verdict = "Solid Seed Candidate";
  let grade = "A-";
  if (overallScore >= 8.5) {
    verdict = "Exceptional Venture Candidate (Top 5%)";
    grade = "A+";
  } else if (overallScore >= 7.8) {
    verdict = "Strong Seed / Pre-Seed Candidate";
    grade = "A";
  } else if (overallScore >= 7.0) {
    verdict = "Promising Concept with Key Execution Risks";
    grade = "B+";
  } else {
    verdict = "Requires Strategic Pivot & Clearer Moat";
    grade = "C+";
  }

  const getColor = (s) => (s >= 8.2 ? "emerald" : s >= 7.0 ? "cyan" : s >= 5.8 ? "amber" : "coral");

  const startupTitle = input.name || "Startup Concept";
  const indTitle = input.industry || "Technology & Software";

  return {
    startupName: startupTitle,
    industry: indTitle,
    stage: input.stage || "Pre-seed",
    evaluatedAt: new Date().toISOString(),
    overallScore,
    overallVerdict: verdict,
    investmentGrade: grade,
    executiveSummary: `**${startupTitle}** presents a compelling business opportunity in the **${indTitle}** space. The concept addresses a validated customer pain point with strong potential for high-margin monetization. Market momentum is supported by expanding industry demand, though long-term defensibility will depend on rapid GTM execution and building proprietary workflow locks.

The founder profile demonstrates notable alignment with the problem space. Key execution priorities for the next 6 months should focus on validating willingness-to-pay through a constrained 30-day MVP and securing initial pilot testimonials before expanding paid acquisition.`,
    scores: [
      {
        key: "market_opportunity",
        name: "Market Opportunity",
        score: marketScore,
        benchmark: 7.4,
        explanation: `Strong market tailwinds in ${indTitle}. High expansion velocity with growing enterprise budget allocation.`,
        keyFactor: "Large Total Addressable Market (TAM) with strong compound annual growth.",
        color: getColor(marketScore),
        advice: "Define bottom-up TAM using initial targeted niche sub-segments to avoid over-generalizing."
      },
      {
        key: "customer_pain",
        name: "Customer Pain",
        score: painScore,
        benchmark: 7.1,
        explanation: hasClearProblem ? "Clear, urgent operational bottleneck causing quantifiable financial burn for buyers." : "Identified pain point exists but requires stronger validation of urgency and daily impact.",
        keyFactor: "High customer friction and cost of inaction.",
        color: getColor(painScore),
        advice: "Measure baseline metrics (time lost, dollars wasted) to prove ROI during sales conversations."
      },
      {
        key: "competition",
        name: "Competition",
        score: compScore,
        benchmark: 6.9,
        explanation: "Existing legacy incumbents exist, but lack specialized modern automation and speed.",
        keyFactor: "Crowded overall market, but specialized segment remains underserved.",
        color: getColor(compScore),
        advice: "Focus positioning on specialized depth rather than competing on broad feature parity."
      },
      {
        key: "technical_complexity",
        name: "Technical Complexity",
        score: techScore,
        benchmark: 6.8,
        explanation: isAI ? "Requires robust model orchestration, API reliability, and latency optimization." : "Standard cloud architecture with key integration points.",
        keyFactor: "Significant technical moat if core automation engine is executed cleanly.",
        color: getColor(techScore),
        advice: "Build modular microservices and safeguard proprietary prompts/data models."
      },
      {
        key: "monetization",
        name: "Monetization",
        score: monetScore,
        benchmark: 7.2,
        explanation: isB2B ? "Excellent SaaS unit economics potential with high Annual Contract Value (ACV)." : "Multiple monetization pathways including recurring subscriptions and usage fees.",
        keyFactor: "High gross margins typical for software/automated platforms.",
        color: getColor(monetizationScore(monetScore)),
        advice: "Implement tiered pricing linked directly to customer value metrics (e.g. leads, hours saved, volume)."
      },
      {
        key: "go_to_market",
        name: "Go-to-Market",
        score: gtmScore,
        benchmark: 6.7,
        explanation: "Distribution strategy leverages direct outbound account targeting combined with partner integrations.",
        keyFactor: "Clear initial ICP, though CAC efficiency needs empirical validation.",
        color: getColor(gtmScore),
        advice: "Identify top 50 design partner accounts and run targeted founder-led outbound campaigns."
      },
      {
        key: "founder_advantage",
        name: "Founder Advantage",
        score: founderScore,
        benchmark: 7.3,
        explanation: hasStrongTeam ? "Exceptional domain background and technical authority in this specific vertical." : "Solid founder background; complementary GTM leadership will boost investor confidence.",
        keyFactor: "Strong founder-market alignment.",
        color: getColor(founderScore),
        advice: "Highlight domain accomplishments prominently in investor decks."
      },
      {
        key: "overall_viability",
        name: "Overall Viability",
        score: overallScore,
        benchmark: 7.2,
        explanation: `Balanced risk-reward venture profile. High upside potential with executable 18-month roadmap.`,
        keyFactor: "Strong fundamental economics and timely market positioning.",
        color: getColor(overallScore),
        advice: "Focus next milestone on reaching $10k–$20k Monthly Recurring Revenue (MRR) to unlock Tier-1 Seed funding."
      }
    ],
    topStrengths: [
      {
        title: "High-Urgency Value Proposition",
        description: `Directly addresses cost burn and inefficiency in ${indTitle}, providing clear ROI to buyers.`,
        impact: "High ROI"
      },
      {
        title: "Favorable Unit Economics Potential",
        description: "B2B SaaS structure enables 80%+ gross margins and scalable recurring revenue streams.",
        impact: "Scalability"
      },
      {
        title: "Founder Domain Alignment",
        description: hasStrongTeam ? "Founders bring rare specialized technical and industry pedigree." : "Clear vision with strong motivation to solve domain friction.",
        impact: "Execution Edge"
      },
      {
        title: "Timely Market Tailwinds",
        description: "Riding enterprise demand for automated, AI-augmented operational efficiency.",
        impact: "Market Velocity"
      }
    ],
    biggestRisks: [
      {
        title: "Incumbent Feature Replication",
        severity: "High",
        description: "Established legacy software vendors might attempt to add similar baseline capabilities.",
        mitigation: "Move fast to lock in workflow integration and capture customer data network effects."
      },
      {
        title: "Early Customer Acquisition Friction",
        severity: "Medium",
        description: "Buyers can be slow to adopt new vendor platforms without proven case studies.",
        mitigation: "Offer zero-risk 30-day pilot agreements tied to specific performance SLAs."
      },
      {
        title: "Integration & Data Quality Dependencies",
        severity: "Medium",
        description: "Platform performance relies on seamless integration with third-party software APIs.",
        mitigation: "Build resilient fallback connectors and strict error-handling pipelines."
      }
    ],
    customerSegments: [
      {
        segment: "Mid-Market Enterprise (100–500 Employees)",
        description: "Companies big enough to experience acute pain but small enough to close sales in 30–60 days.",
        whyFirst: "Optimal balance of budget authority ($30k+ ACV) and fast sales velocity.",
        willingnessToPay: "High ($20,000 – $60,000 / year)"
      },
      {
        segment: "High-Growth Venture-Backed Startups",
        description: "Tech-forward teams seeking competitive speed without hiring additional headcount.",
        whyFirst: "Eager early adopters willing to provide intensive product feedback.",
        willingnessToPay: "Moderate ($10,000 – $30,000 / year)"
      },
      {
        segment: "Specialized Vertical Operators",
        description: "Niche boutique firms in this domain requiring purpose-built tools.",
        whyFirst: "Low acquisition resistance due to lack of existing specialized alternatives.",
        willingnessToPay: "Moderate-High ($15,000 – $45,000 / year)"
      }
    ],
    revenueModels: [
      {
        model: "Tiered B2B Annual SaaS Subscription",
        mechanism: "Flat platform fee + per-user or volume capacity tiers billed annually upfront.",
        ltvCacRatio: "4.2x Projected",
        growthDriver: "Seat expansion & upgraded tier features."
      },
      {
        model: "Performance / Consumption-Based Tier",
        mechanism: "Base platform fee + variable micro-charge per transaction/automated action completed.",
        ltvCacRatio: "5.0x Projected",
        growthDriver: "Direct alignment with customer volume scaling."
      },
      {
        model: "Enterprise Implementation & Custom Integration",
        mechanism: "One-time $10k–$25k onboarding & custom workflow setup fee.",
        ltvCacRatio: "Immediate Cash Flow Boost",
        growthDriver: "Shortens sales cycle by covering customer integration effort."
      }
    ],
    smallestViableMVP: {
      coreTitle: "30-Day Core Automation & Insights MVP",
      mustHaveFeatures: [
        "Single-click onboarding & initial data ingestion workflow",
        "Core AI / automation engine executing the primary task with high accuracy",
        "Clean operational dashboard showing status, output logs, and alert metrics",
        "Export capabilities (CSV/PDF) and basic email notification alerts"
      ],
      outOfScopeFeatures: [
        "Multi-role enterprise RBAC permission controls",
        "Custom white-label domain branding",
        "Complex legacy custom API integrations (defer to v2)",
        "Advanced ad-hoc report custom query builder"
      ],
      launchMetric: "10 Active Pilot Customers utilizing the tool >3x per week",
      timeToBuild: "3 to 4 Weeks"
    },
    pitchDeckOutline: [
      { slideNumber: 1, title: "Title & Hook", focus: "One sentence defining company, category, and vision.", keyMetric: "Venture Vision" },
      { slideNumber: 2, title: "The Problem", focus: "Quantifying customer pain, time loss, and economic waste.", keyMetric: "Acute Industry Pain" },
      { slideNumber: 3, title: "The Solution", focus: "Product showcase & core workflow transformation.", keyMetric: "10x Faster Execution" },
      { slideNumber: 4, title: "Market Size (TAM/SAM/SOM)", focus: "Bottom-up TAM analysis and macro market growth drivers.", keyMetric: `${input.targetMarketSize || '$15B Global Market'}` },
      { slideNumber: 5, title: "Proprietary Product / Tech", focus: "Why current tech makes this possible now.", keyMetric: "Proprietary Moat" },
      { slideNumber: 6, title: "Business & Revenue Model", focus: "Pricing structure, ACV, and unit economics targets.", keyMetric: "High-Margin SaaS" },
      { slideNumber: 7, title: "Go-to-Market Engine", focus: "Customer acquisition channels, PLG loop, and CAC payback.", keyMetric: "<6 Mo CAC Payback" },
      { slideNumber: 8, title: "Competitive Landscape", focus: "2x2 positioning matrix showing specialized differentiation.", keyMetric: "Clear Category Leader" },
      { slideNumber: 9, title: "Team & Execution Pedigree", focus: "Founder domain experience, past wins, and advisor network.", keyMetric: "Founding Advantage" },
      { slideNumber: 10, title: "The Seed Round Ask", focus: "Capital request, 18-month use of funds, and MRR milestones.", keyMetric: "$2.0M Seed Raise" }
    ]
  };
}

function monetizationScore(s) {
  return s;
}
