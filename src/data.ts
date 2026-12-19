export const profile = {
  name: "Kathiresan Chellappan",
  short: "kathir",
  role: "ACCA · B.Com · FP&A & Valuation",
  location: "Chennai, IN",
  email: "kathiresan.chellappan@gmail.com",
  linkedin: "https://linkedin.com/in/kathiresan-chellappan",
  resume: "/Kathiresan_Resume.pdf",
}

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
]

export const stats = [
  { value: "3", label: "Global Rank", sub: "ACCA UK Taxation" },
  { value: "1", label: "All India Rank", sub: "ACCA UK Taxation" },
  { value: "6", label: "Global Rank", sub: "ACCA Financial Reporting" },
  { value: "8.9", label: "CGPA", sub: "B.Com, DDGD Vaishnav" },
]

export const ticker = [
  "DCF", "WACC", "3-STATEMENT", "IFRS", "FP&A", "LBO", "COMPS",
  "POWER BI", "VBA", "ISA 315", "MONTE CARLO", "SQL", "EXCEL",
]

export const experience = [
  {
    title: "Accounting & Finance Intern",
    org: "Fortune Wealth Management",
    meta: "Stock Broker · NSE, BSE, CDSL Member",
    period: "Apr 2025 – Aug 2025",
    points: [
      "Did market research, posted accounting entries, supported the CRM and processed back-office trades.",
      "Worked with the firm's risk management and SEBI compliance requirements.",
    ],
    tags: ["Accounting", "SEBI Compliance", "Risk Management", "Trade Ops"],
  },
  {
    title: "Finance Intern",
    org: "Otomatics",
    meta: "Robotics Company · Chennai",
    period: "Nov 2024 – Dec 2024",
    points: [
      "Supported budgeting, forecasting and variance analysis, and helped prepare monthly MIS and management reports.",
      "Built and maintained Excel financial models for cost analysis, project profitability and cash-flow tracking.",
    ],
    tags: ["Budgeting", "Forecasting", "MIS", "Excel Modelling"],
  },
]

export type Project = {
  emoji: string
  title: string
  subtitle?: string
  period: string
  points: string[]
  tags: string[]
  metrics?: { value: string; label: string }[]
  wide?: boolean
}

export const projects: Project[] = [
  {
    emoji: "📈",
    title: "Advanced FP&A 3-Statement Model",
    period: "Jul 2025",
    points: [
      "Built an FP&A model with an annual operating plan (AOP), rolling forecasts and integrated 3-statement financials to support management decisions.",
      "Ran variance, scenario and profitability analysis, with Excel MIS dashboards for KPI and cash-flow tracking.",
    ],
    tags: ["AOP", "Rolling Forecast", "MIS Dashboard"],
  },
  {
    emoji: "💰",
    title: "DCF Valuation Model",
    period: "Aug – Oct 2025",
    points: [
      "Built a full DCF valuation of a listed company: operating forecasts, FCFF/FCFE, WACC, terminal value and sensitivity analysis.",
      "Cross-checked with relative valuation (P/E, EV/EBITDA), reconciled intrinsic value with market price and gave an investment recommendation based on IFRS financials.",
    ],
    tags: ["FCFF / FCFE", "WACC", "EV/EBITDA", "IFRS"],
  },
  {
    emoji: "🧾",
    title: "Strategic Business Review & Compliance Audit",
    subtitle: "Integrated case study · mid-cap manufacturing firm",
    period: "Nov – Dec 2025",
    wide: true,
    metrics: [
      { value: "₹450 Cr", label: "revenue reviewed" },
      { value: "12", label: "processes audited" },
      { value: "11.2%", label: "WACC" },
      { value: "₹18 Cr", label: "savings planned" },
      { value: "22.7%", label: "effective tax rate" },
    ],
    points: [
      "Audited internal controls end to end, found SOP gaps across 12 processes and computed an audit risk score under ISA 315.",
      "Analysed capital structure, built a growth strategy from Porter's Five Forces and a cost-reduction plan, reconciled the effective tax rate under IFRS/GAAP, and benchmarked against listed peers on EV/EBITDA.",
    ],
    tags: ["ISA 315", "Internal Controls", "Porter's Five Forces", "Tax Reconciliation"],
  },
]

export const skills = [
  {
    icon: "📐",
    title: "Modelling & Analysis",
    items: ["3-Statement Models", "DCF", "Comparable Companies", "Precedent Transactions", "LBO Analysis", "Monte Carlo Simulation", "WACC & Sensitivity", "Variance Analysis"],
  },
  {
    icon: "🏦",
    title: "Valuation",
    items: ["Business Valuation", "Intangible Assets", "Fixed Income", "Derivative Pricing"],
  },
  {
    icon: "📚",
    title: "Finance Knowledge",
    items: ["Corporate Finance", "IFRS / GAAP Reporting", "Accounting Principles", "Market Risk Assessment", "Audit (ISA 315)", "SEBI Compliance"],
  },
  {
    icon: "🛠️",
    title: "Tools",
    items: ["Advanced Excel", "XLOOKUP", "Pivot Tables", "VBA / Macros", "Power BI", "SQL", "Bloomberg Terminal", "Tally", "Google Sheets", "Word / Docs"],
  },
  {
    icon: "🤖",
    title: "AI Tools",
    items: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Copilot", "Gamma AI"],
  },
]

export const awards = [
  { icon: "🏆", title: "ACCA UK Taxation", detail: "Global Rank 3 · All India Rank 1" },
  { icon: "🥇", title: "ACCA Financial Reporting", detail: "Global Rank 6 · All India Rank 3" },
  { icon: "📊", title: "National Mutual Fund Olympiad", detail: "Top 100 candidates in India" },
  { icon: "🥈", title: "Stock Market Simulation", detail: "Runner-up, school level" },
  { icon: "🧮", title: "National Abacus Competition", detail: "2nd place, national level" },
]

export const education = [
  {
    title: "Association of Chartered Certified Accountants (ACCA)",
    period: "Jan 2024 – Dec 2026",
    detail: "Completed · Top 1% worldwide, best performer",
  },
  {
    title: "B.Com (General)",
    period: "Jul 2023 – May 2026 · Graduated",
    detail: "Dwaraka Doss Goverdhan Doss Vaishnav College, Chennai · CGPA 8.9/10",
  },
]
