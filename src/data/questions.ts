export interface Question {
  id: number;
  text: string;
  options: { id: string; text: string }[];
  correct: string;
  explanation: string;
  topic: string;
}

export interface TestSeries {
  id: string;
  name: string;
  description: string;
  totalQuestions: number;
  duration: number;
  passingPercentage: number;
  marksPerQuestion: number;
  negativeMarking: number;
  questions: Question[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "What is the primary role of a Research Analyst?",
    options: [{ id: "A", text: "To only collect company data" }, { id: "B", text: "To help clients take informed investment decisions" }, { id: "C", text: "To guarantee stock market returns" }, { id: "D", text: "To execute client trades" }],
    correct: "B",
    explanation: "A research analyst collects and analyses information to support investment decisions.",
    topic: "Research Analyst Profession"
  },
  {
    id: 2,
    text: "Which analyst generally prepares research for internal use by fund managers?",
    options: [{ id: "A", text: "Sell-side analyst" }, { id: "B", text: "Buy-side analyst" }, { id: "C", text: "Credit rating analyst" }, { id: "D", text: "Depository participant" }],
    correct: "B",
    explanation: "Buy-side analysts usually work for asset managers and support internal investment decisions.",
    topic: "Research Analyst Profession"
  },
  {
    id: 3,
    text: "Which quality is most important for a research analyst while interacting with company management?",
    options: [{ id: "A", text: "Biased optimism" }, { id: "B", text: "Independence and neutrality" }, { id: "C", text: "Avoiding cross-checking" }, { id: "D", text: "Sharing unpublished price-sensitive information" }],
    correct: "B",
    explanation: "Analysts must remain unbiased and base views on facts.",
    topic: "Research Analyst Profession"
  },
  {
    id: 4,
    text: "The market where already issued securities are bought and sold is called:",
    options: [{ id: "A", text: "Primary market" }, { id: "B", text: "Secondary market" }, { id: "C", text: "IPO market" }, { id: "D", text: "Private placement market" }],
    correct: "B",
    explanation: "Secondary market enables trading in existing securities.",
    topic: "Securities Market"
  },
  {
    id: 5,
    text: "Which one represents fractional ownership in a company?",
    options: [{ id: "A", text: "Equity share" }, { id: "B", text: "Debenture" }, { id: "C", text: "Commercial paper" }, { id: "D", text: "Treasury bill" }],
    correct: "A",
    explanation: "Equity shareholders collectively own the company.",
    topic: "Securities Market"
  },
  {
    id: 6,
    text: "Which instrument gives the holder a right but not obligation to buy shares at a predetermined price?",
    options: [{ id: "A", text: "Warrant" }, { id: "B", text: "Treasury bill" }, { id: "C", text: "Preference share" }, { id: "D", text: "Warehouse receipt" }],
    correct: "A",
    explanation: "Warrants provide a right, not an obligation, to buy equity shares.",
    topic: "Securities Market"
  },
  {
    id: 7,
    text: "An IPO means:",
    options: [{ id: "A", text: "First public sale of shares by a company" }, { id: "B", text: "Repeated issue by an already listed company" }, { id: "C", text: "Private debt issue" }, { id: "D", text: "Trading of listed shares" }],
    correct: "A",
    explanation: "Initial Public Offer is the first sale of company shares to public investors.",
    topic: "Securities Market"
  },
  {
    id: 8,
    text: "A follow-on public offer is made by:",
    options: [{ id: "A", text: "An unlisted company for the first time" }, { id: "B", text: "An already listed company" }, { id: "C", text: "Only government companies" }, { id: "D", text: "Only mutual funds" }],
    correct: "B",
    explanation: "FPO is a public issue by an already listed company.",
    topic: "Securities Market"
  },
  {
    id: 9,
    text: "Which of the following is a short-term debt instrument?",
    options: [{ id: "A", text: "Commercial Paper" }, { id: "B", text: "Equity share" }, { id: "C", text: "Bonus share" }, { id: "D", text: "ADR" }],
    correct: "A",
    explanation: "Commercial papers are short-term debt instruments.",
    topic: "Securities Market"
  },
  {
    id: 10,
    text: "Masala bonds are:",
    options: [{ id: "A", text: "Foreign bonds denominated in Indian Rupees" }, { id: "B", text: "Gold ETFs" }, { id: "C", text: "Indian equity shares" }, { id: "D", text: "Convertible preference shares" }],
    correct: "A",
    explanation: "Masala bonds are issued outside India but denominated in INR.",
    topic: "Securities Market"
  },
  {
    id: 11,
    text: "Market capitalization is calculated as:",
    options: [{ id: "A", text: "Market price per share × number of outstanding shares" }, { id: "B", text: "Book value ÷ sales" }, { id: "C", text: "Debt ÷ equity" }, { id: "D", text: "Net profit ÷ total assets" }],
    correct: "A",
    explanation: "Market cap reflects market value of equity.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 12,
    text: "Coupon rate is associated with:",
    options: [{ id: "A", text: "Equity shares" }, { id: "B", text: "Bonds/debentures" }, { id: "C", text: "Stock split" }, { id: "D", text: "Index funds" }],
    correct: "B",
    explanation: "Coupon is the interest rate paid on debt securities.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 13,
    text: "Yield to maturity mainly represents:",
    options: [{ id: "A", text: "Total return expected if bond is held till maturity" }, { id: "B", text: "Dividend yield only" }, { id: "C", text: "Equity ownership" }, { id: "D", text: "Company sales growth" }],
    correct: "A",
    explanation: "YTM considers coupon, price and maturity value.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 14,
    text: "A zero-coupon bond is issued:",
    options: [{ id: "A", text: "At discount and redeemed at face value" }, { id: "B", text: "Only at premium" }, { id: "C", text: "With monthly interest" }, { id: "D", text: "With voting rights" }],
    correct: "A",
    explanation: "Zero coupon bonds do not pay periodic coupon.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 15,
    text: "Which risk is directly linked with possibility of bond issuer default?",
    options: [{ id: "A", text: "Credit risk" }, { id: "B", text: "Liquidity surplus" }, { id: "C", text: "Voting risk" }, { id: "D", text: "Bonus risk" }],
    correct: "A",
    explanation: "Credit risk is risk of failure to meet debt obligations.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 16,
    text: "Preference shares normally have preference over equity shares in:",
    options: [{ id: "A", text: "Dividend and repayment of capital" }, { id: "B", text: "Voting in all matters" }, { id: "C", text: "Daily trading volume" }, { id: "D", text: "Index inclusion" }],
    correct: "A",
    explanation: "Preference shareholders are paid before equity shareholders.",
    topic: "Equity and Debt Terminology"
  },
  {
    id: 17,
    text: "Fundamental analysis mainly focuses on:",
    options: [{ id: "A", text: "Intrinsic value of a security" }, { id: "B", text: "Only chart patterns" }, { id: "C", text: "Only broker tips" }, { id: "D", text: "Only intraday price movement" }],
    correct: "A",
    explanation: "Fundamental analysis estimates value using economy, industry and company analysis.",
    topic: "Fundamentals of Research"
  },
  {
    id: 18,
    text: "Top-down approach begins with analysis of:",
    options: [{ id: "A", text: "Economy" }, { id: "B", text: "Individual company only" }, { id: "C", text: "Promoter salary" }, { id: "D", text: "Daily candlestick only" }],
    correct: "A",
    explanation: "Top-down starts with macro economy, then industry, then company.",
    topic: "Fundamentals of Research"
  },
  {
    id: 19,
    text: "Bottom-up approach gives more importance initially to:",
    options: [{ id: "A", text: "Company-specific fundamentals" }, { id: "B", text: "GDP only" }, { id: "C", text: "Interest rate only" }, { id: "D", text: "Global politics only" }],
    correct: "A",
    explanation: "Bottom-up focuses first on company quality and performance.",
    topic: "Fundamentals of Research"
  },
  {
    id: 20,
    text: "Technical analysis is mainly based on:",
    options: [{ id: "A", text: "Price and volume behaviour" }, { id: "B", text: "Annual reports only" }, { id: "C", text: "GDP calculation only" }, { id: "D", text: "Board composition only" }],
    correct: "A",
    explanation: "Technical analysis studies price, volume and patterns.",
    topic: "Fundamentals of Research"
  },
  {
    id: 21,
    text: "Behavioural finance studies:",
    options: [{ id: "A", text: "Psychological biases in investment decisions" }, { id: "B", text: "Only taxation rules" }, { id: "C", text: "Only bond coupons" }, { id: "D", text: "Only demat accounts" }],
    correct: "A",
    explanation: "Behavioural finance explains how emotions and biases affect decisions.",
    topic: "Fundamentals of Research"
  },
  {
    id: 22,
    text: "High inflation generally reduces:",
    options: [{ id: "A", text: "Purchasing power of money" }, { id: "B", text: "Nominal prices" }, { id: "C", text: "Interest rate always" }, { id: "D", text: "Demand for all goods always" }],
    correct: "A",
    explanation: "Inflation means general rise in prices, reducing purchasing power.",
    topic: "Economic Analysis"
  },
  {
    id: 23,
    text: "Monetary policy in India is primarily framed by:",
    options: [{ id: "A", text: "Reserve Bank of India" }, { id: "B", text: "SEBI" }, { id: "C", text: "NSE" }, { id: "D", text: "Ministry of Corporate Affairs" }],
    correct: "A",
    explanation: "RBI is responsible for monetary policy.",
    topic: "Economic Analysis"
  },
  {
    id: 24,
    text: "Fiscal policy relates mainly to:",
    options: [{ id: "A", text: "Government spending and taxation" }, { id: "B", text: "Chart patterns" }, { id: "C", text: "Depository services" }, { id: "D", text: "Brokerage charges" }],
    correct: "A",
    explanation: "Fiscal policy is government revenue and expenditure policy.",
    topic: "Economic Analysis"
  },
  {
    id: 25,
    text: "A cyclical industry is most sensitive to:",
    options: [{ id: "A", text: "Business cycles" }, { id: "B", text: "Company logo" }, { id: "C", text: "Face value only" }, { id: "D", text: "Registrar address" }],
    correct: "A",
    explanation: "Cyclical industries move closely with economic cycles.",
    topic: "Economic Analysis"
  },
  {
    id: 26,
    text: "Which macro variable directly affects cost of borrowing?",
    options: [{ id: "A", text: "Interest rate" }, { id: "B", text: "Board size" }, { id: "C", text: "Bonus ratio" }, { id: "D", text: "Demat balance" }],
    correct: "A",
    explanation: "Higher interest rates increase borrowing cost.",
    topic: "Economic Analysis"
  },
  {
    id: 27,
    text: "Porter’s Five Forces is used to analyse:",
    options: [{ id: "A", text: "Industry attractiveness and competition" }, { id: "B", text: "Only balance sheet" }, { id: "C", text: "Only candlestick pattern" }, { id: "D", text: "Only tax return" }],
    correct: "A",
    explanation: "The model evaluates competitive forces in an industry.",
    topic: "Industry Analysis"
  },
  {
    id: 28,
    text: "High entry barriers generally mean:",
    options: [{ id: "A", text: "Lower threat from new entrants" }, { id: "B", text: "Higher threat from new entrants" }, { id: "C", text: "No competition" }, { id: "D", text: "No regulation" }],
    correct: "A",
    explanation: "Entry barriers make it difficult for new firms to enter.",
    topic: "Industry Analysis"
  },
  {
    id: 29,
    text: "When buyers have many alternatives, buyer bargaining power is usually:",
    options: [{ id: "A", text: "High" }, { id: "B", text: "Zero" }, { id: "C", text: "Negative" }, { id: "D", text: "Irrelevant" }],
    correct: "A",
    explanation: "More alternatives increase buyer power.",
    topic: "Industry Analysis"
  },
  {
    id: 30,
    text: "A secular trend is generally:",
    options: [{ id: "A", text: "Long-term structural trend" }, { id: "B", text: "One-day market movement" }, { id: "C", text: "Only seasonal sales" }, { id: "D", text: "Quarterly noise only" }],
    correct: "A",
    explanation: "Secular trends are long-term and structural.",
    topic: "Industry Analysis"
  },
  {
    id: 31,
    text: "Market sizing helps an analyst estimate:",
    options: [{ id: "A", text: "Potential demand and opportunity" }, { id: "B", text: "Only company debt" }, { id: "C", text: "Only dividend date" }, { id: "D", text: "Only stock split ratio" }],
    correct: "A",
    explanation: "Market sizing estimates industry opportunity.",
    topic: "Industry Analysis"
  },
  {
    id: 32,
    text: "Value migration means:",
    options: [{ id: "A", text: "Shift of profits/value from one business model to another" }, { id: "B", text: "Transfer of shares to demat" }, { id: "C", text: "Increase in face value" }, { id: "D", text: "Only export growth" }],
    correct: "A",
    explanation: "Value may move when customers prefer new models or technologies.",
    topic: "Industry Analysis"
  },
  {
    id: 33,
    text: "In industry life cycle, the maturity stage usually has:",
    options: [{ id: "A", text: "Stable growth and intense competition" }, { id: "B", text: "No products" }, { id: "C", text: "Only startup losses" }, { id: "D", text: "No customers" }],
    correct: "A",
    explanation: "Mature industries grow slowly and face competition.",
    topic: "Industry Analysis"
  },
  {
    id: 34,
    text: "Regulatory changes are most important for industries like:",
    options: [{ id: "A", text: "Banking and pharmaceuticals" }, { id: "B", text: "Street food only" }, { id: "C", text: "Unorganized hobbies" }, { id: "D", text: "Personal diaries" }],
    correct: "A",
    explanation: "Highly regulated industries are strongly affected by policy changes.",
    topic: "Industry Analysis"
  },
  {
    id: 35,
    text: "SWOT analysis includes:",
    options: [{ id: "A", text: "Strengths, Weaknesses, Opportunities and Threats" }, { id: "B", text: "Sales, Wages, Output and Tax" }, { id: "C", text: "Stock, Warrants, Options and Trading" }, { id: "D", text: "Support, Wealth, Orders and Turnover" }],
    correct: "A",
    explanation: "SWOT analyses internal and external factors.",
    topic: "Business and Governance"
  },
  {
    id: 36,
    text: "Pricing power means ability to:",
    options: [{ id: "A", text: "Raise prices without losing significant demand" }, { id: "B", text: "Issue bonus shares" }, { id: "C", text: "Reduce face value" }, { id: "D", text: "Avoid audits" }],
    correct: "A",
    explanation: "Strong brands or differentiation can create pricing power.",
    topic: "Business and Governance"
  },
  {
    id: 37,
    text: "Corporate governance mainly concerns:",
    options: [{ id: "A", text: "Fair and transparent management of company affairs" }, { id: "B", text: "Only product design" }, { id: "C", text: "Only export sales" }, { id: "D", text: "Only share price chart" }],
    correct: "A",
    explanation: "Governance protects stakeholders through transparency and accountability.",
    topic: "Business and Governance"
  },
  {
    id: 38,
    text: "Promoter share pledging may indicate:",
    options: [{ id: "A", text: "Potential governance or financial risk" }, { id: "B", text: "Guaranteed profit" }, { id: "C", text: "Tax exemption" }, { id: "D", text: "Bonus issue certainty" }],
    correct: "A",
    explanation: "High pledge can be a warning sign for analysts.",
    topic: "Business and Governance"
  },
  {
    id: 39,
    text: "Competitive advantage can come from:",
    options: [{ id: "A", text: "Brand, cost advantage or technology" }, { id: "B", text: "Only high office rent" }, { id: "C", text: "Only frequent trading" }, { id: "D", text: "Only low face value" }],
    correct: "A",
    explanation: "Competitive advantage helps a company earn superior returns.",
    topic: "Business and Governance"
  },
  {
    id: 40,
    text: "ESG stands for:",
    options: [{ id: "A", text: "Environmental, Social and Governance" }, { id: "B", text: "Equity, Sales and Growth" }, { id: "C", text: "Economy, Securities and Gold" }, { id: "D", text: "Earnings, Stock and Gain" }],
    correct: "A",
    explanation: "ESG covers sustainability and governance factors.",
    topic: "Business and Governance"
  },
  {
    id: 41,
    text: "Balance sheet shows:",
    options: [{ id: "A", text: "Assets, liabilities and equity at a point in time" }, { id: "B", text: "Only revenue for a period" }, { id: "C", text: "Only cash transactions" }, { id: "D", text: "Only share price movement" }],
    correct: "A",
    explanation: "Balance sheet is a position statement.",
    topic: "Financial Analysis"
  },
  {
    id: 42,
    text: "Profit and loss statement shows:",
    options: [{ id: "A", text: "Income and expenses over a period" }, { id: "B", text: "Assets only" }, { id: "C", text: "Shareholding only" }, { id: "D", text: "Demat holdings only" }],
    correct: "A",
    explanation: "P/L reports performance for a period.",
    topic: "Financial Analysis"
  },
  {
    id: 43,
    text: "Current ratio is calculated as:",
    options: [{ id: "A", text: "Current assets ÷ current liabilities" }, { id: "B", text: "Debt ÷ equity" }, { id: "C", text: "PAT ÷ sales" }, { id: "D", text: "EBIT ÷ interest" }],
    correct: "A",
    explanation: "Current ratio measures short-term liquidity.",
    topic: "Financial Analysis"
  },
  {
    id: 44,
    text: "Debt-equity ratio measures:",
    options: [{ id: "A", text: "Financial leverage" }, { id: "B", text: "Operating margin only" }, { id: "C", text: "Inventory turnover only" }, { id: "D", text: "Dividend yield only" }],
    correct: "A",
    explanation: "It compares debt with shareholders’ equity.",
    topic: "Financial Analysis"
  },
  {
    id: 45,
    text: "ROE is calculated as:",
    options: [{ id: "A", text: "Net profit ÷ shareholders’ equity" }, { id: "B", text: "Sales ÷ assets" }, { id: "C", text: "Debt ÷ sales" }, { id: "D", text: "EBIT ÷ interest" }],
    correct: "A",
    explanation: "Return on equity measures profit generated on owners’ capital.",
    topic: "Financial Analysis"
  },
  {
    id: 46,
    text: "Gross profit margin is:",
    options: [{ id: "A", text: "Gross profit ÷ sales" }, { id: "B", text: "Net worth ÷ debt" }, { id: "C", text: "Cash ÷ current liabilities" }, { id: "D", text: "Dividend ÷ price" }],
    correct: "A",
    explanation: "It shows gross profitability from operations.",
    topic: "Financial Analysis"
  },
  {
    id: 47,
    text: "Interest coverage ratio is:",
    options: [{ id: "A", text: "EBIT ÷ interest expense" }, { id: "B", text: "Debt ÷ equity" }, { id: "C", text: "Sales ÷ inventory" }, { id: "D", text: "PAT ÷ equity" }],
    correct: "A",
    explanation: "It measures ability to service interest.",
    topic: "Financial Analysis"
  },
  {
    id: 48,
    text: "Inventory turnover ratio indicates:",
    options: [{ id: "A", text: "Efficiency of inventory management" }, { id: "B", text: "Promoter holding" }, { id: "C", text: "Dividend payout" }, { id: "D", text: "Market capitalization" }],
    correct: "A",
    explanation: "Higher turnover often indicates faster inventory movement.",
    topic: "Financial Analysis"
  },
  {
    id: 49,
    text: "Operating cash flow is most closely related to:",
    options: [{ id: "A", text: "Cash generated from main business operations" }, { id: "B", text: "Issue of shares only" }, { id: "C", text: "Purchase of fixed assets only" }, { id: "D", text: "Dividend payment only" }],
    correct: "A",
    explanation: "Operating cash flow comes from core operations.",
    topic: "Financial Analysis"
  },
  {
    id: 50,
    text: "Consolidated financial statements include:",
    options: [{ id: "A", text: "Parent and subsidiaries together" }, { id: "B", text: "Only standalone parent" }, { id: "C", text: "Only directors salary" }, { id: "D", text: "Only share price data" }],
    correct: "A",
    explanation: "Consolidated accounts combine parent and subsidiaries.",
    topic: "Financial Analysis"
  },
  {
    id: 51,
    text: "A qualified audit opinion may suggest:",
    options: [{ id: "A", text: "Possible issue in accounting/reporting" }, { id: "B", text: "Guaranteed high profit" }, { id: "C", text: "No need for analysis" }, { id: "D", text: "Stock split" }],
    correct: "A",
    explanation: "Analysts should examine audit qualifications carefully.",
    topic: "Financial Analysis"
  },
  {
    id: 52,
    text: "DuPont analysis breaks ROE into:",
    options: [{ id: "A", text: "Profitability, efficiency and leverage components" }, { id: "B", text: "Only dividend and tax" }, { id: "C", text: "Only price and volume" }, { id: "D", text: "Only current assets" }],
    correct: "A",
    explanation: "DuPont helps identify drivers of ROE.",
    topic: "Financial Analysis"
  },
  {
    id: 53,
    text: "Bonus issue means:",
    options: [{ id: "A", text: "Issue of additional shares to existing shareholders without cash payment" }, { id: "B", text: "Repayment of debt only" }, { id: "C", text: "Delisting of shares" }, { id: "D", text: "Reduction of share capital only" }],
    correct: "A",
    explanation: "Bonus shares are issued from reserves.",
    topic: "Corporate Actions"
  },
  {
    id: 54,
    text: "Stock split results in:",
    options: [{ id: "A", text: "Lower face value and more number of shares" }, { id: "B", text: "Higher debt" }, { id: "C", text: "Higher ownership percentage automatically" }, { id: "D", text: "Company merger" }],
    correct: "A",
    explanation: "Split changes number of shares and face value but not total value by itself.",
    topic: "Corporate Actions"
  },
  {
    id: 55,
    text: "Rights issue gives shares to:",
    options: [{ id: "A", text: "Existing shareholders in a fixed ratio" }, { id: "B", text: "Only new promoters" }, { id: "C", text: "Only government" }, { id: "D", text: "Only employees" }],
    correct: "A",
    explanation: "Rights issue offers shares to existing shareholders.",
    topic: "Corporate Actions"
  },
  {
    id: 56,
    text: "Buyback of shares generally reduces:",
    options: [{ id: "A", text: "Number of outstanding shares" }, { id: "B", text: "Company assets always to zero" }, { id: "C", text: "Face value only" }, { id: "D", text: "Coupon rate" }],
    correct: "A",
    explanation: "A buyback repurchases shares from shareholders.",
    topic: "Corporate Actions"
  },
  {
    id: 57,
    text: "Demerger means:",
    options: [{ id: "A", text: "Separation of one business into another entity" }, { id: "B", text: "Only dividend payment" }, { id: "C", text: "Only bond issue" }, { id: "D", text: "Only stock split" }],
    correct: "A",
    explanation: "Demerger separates business undertaking(s).",
    topic: "Corporate Actions"
  },
  {
    id: 58,
    text: "Intrinsic value means:",
    options: [{ id: "A", text: "Estimated true economic value of a security" }, { id: "B", text: "Face value only" }, { id: "C", text: "Last traded price only" }, { id: "D", text: "Brokerage amount" }],
    correct: "A",
    explanation: "Valuation tries to estimate intrinsic value.",
    topic: "Valuation"
  },
  {
    id: 59,
    text: "DCF valuation discounts:",
    options: [{ id: "A", text: "Future cash flows to present value" }, { id: "B", text: "Past dividends only" }, { id: "C", text: "Number of employees" }, { id: "D", text: "Daily volume" }],
    correct: "A",
    explanation: "Discounted Cash Flow converts future cash flows into present value.",
    topic: "Valuation"
  },
  {
    id: 60,
    text: "A higher discount rate generally leads to:",
    options: [{ id: "A", text: "Lower present value" }, { id: "B", text: "Higher present value always" }, { id: "C", text: "No change" }, { id: "D", text: "Negative face value" }],
    correct: "A",
    explanation: "Present value falls when discount rate increases.",
    topic: "Valuation"
  },
  {
    id: 61,
    text: "P/E ratio is calculated as:",
    options: [{ id: "A", text: "Market price per share ÷ EPS" }, { id: "B", text: "Debt ÷ equity" }, { id: "C", text: "Sales ÷ assets" }, { id: "D", text: "Dividend ÷ net profit" }],
    correct: "A",
    explanation: "P/E compares price with earnings per share.",
    topic: "Valuation"
  },
  {
    id: 62,
    text: "P/B ratio is calculated as:",
    options: [{ id: "A", text: "Market price per share ÷ book value per share" }, { id: "B", text: "EPS ÷ price" }, { id: "C", text: "Debt ÷ sales" }, { id: "D", text: "Dividend ÷ price" }],
    correct: "A",
    explanation: "P/B compares market value with book value.",
    topic: "Valuation"
  },
  {
    id: 63,
    text: "EV/EBITDA is a:",
    options: [{ id: "A", text: "Relative valuation multiple" }, { id: "B", text: "Liquidity ratio" }, { id: "C", text: "Corporate action" }, { id: "D", text: "Technical indicator" }],
    correct: "A",
    explanation: "EV/EBITDA is commonly used for relative valuation.",
    topic: "Valuation"
  },
  {
    id: 64,
    text: "Terminal value in DCF captures:",
    options: [{ id: "A", text: "Value of cash flows beyond explicit forecast period" }, { id: "B", text: "Only current assets" }, { id: "C", text: "Only first year profit" }, { id: "D", text: "Only dividend date" }],
    correct: "A",
    explanation: "Terminal value represents value after the forecast period.",
    topic: "Valuation"
  },
  {
    id: 65,
    text: "Relative valuation requires comparison with:",
    options: [{ id: "A", text: "Comparable companies or transactions" }, { id: "B", text: "Only company name" }, { id: "C", text: "Only face value" }, { id: "D", text: "Only demat status" }],
    correct: "A",
    explanation: "Relative valuation uses peer multiples.",
    topic: "Valuation"
  },
  {
    id: 66,
    text: "SOTP valuation is useful when:",
    options: [{ id: "A", text: "Company has multiple different businesses" }, { id: "B", text: "Company has no business" }, { id: "C", text: "Only one product exists" }, { id: "D", text: "Only technical chart is available" }],
    correct: "A",
    explanation: "Sum-of-the-parts values separate businesses independently.",
    topic: "Valuation"
  },
  {
    id: 67,
    text: "If EPS is ₹10 and market price is ₹200, P/E is:",
    options: [{ id: "A", text: "20 times" }, { id: "B", text: "10 times" }, { id: "C", text: "2 times" }, { id: "D", text: "200 times" }],
    correct: "A",
    explanation: "P/E = 200 ÷ 10 = 20.",
    topic: "Valuation"
  },
  {
    id: 68,
    text: "If required return rises due to higher risk, equity valuation generally:",
    options: [{ id: "A", text: "Falls" }, { id: "B", text: "Rises always" }, { id: "C", text: "Becomes face value" }, { id: "D", text: "Becomes zero always" }],
    correct: "A",
    explanation: "Higher required return reduces present value.",
    topic: "Valuation"
  },
  {
    id: 69,
    text: "Book value based valuation is more relevant for:",
    options: [{ id: "A", text: "Asset-heavy businesses" }, { id: "B", text: "Only social media posts" }, { id: "C", text: "Only intraday trading" }, { id: "D", text: "No-asset businesses only" }],
    correct: "A",
    explanation: "Asset values matter more for asset-heavy businesses.",
    topic: "Valuation"
  },
  {
    id: 70,
    text: "Hard commodities include:",
    options: [{ id: "A", text: "Metals and crude oil" }, { id: "B", text: "Wheat and pulses only" }, { id: "C", text: "Insurance policies" }, { id: "D", text: "Equity shares only" }],
    correct: "A",
    explanation: "Hard commodities are mined/extracted resources.",
    topic: "Commodities"
  },
  {
    id: 71,
    text: "Soft commodities include:",
    options: [{ id: "A", text: "Agricultural products" }, { id: "B", text: "Gold only" }, { id: "C", text: "Crude oil only" }, { id: "D", text: "Debentures" }],
    correct: "A",
    explanation: "Soft commodities are grown.",
    topic: "Commodities"
  },
  {
    id: 72,
    text: "A Gold ETF allows investors to:",
    options: [{ id: "A", text: "Invest in gold through exchange-traded units" }, { id: "B", text: "Physically store oil" }, { id: "C", text: "Buy company equity only" }, { id: "D", text: "Avoid all market risk" }],
    correct: "A",
    explanation: "Gold ETFs track gold prices and trade like securities.",
    topic: "Commodities"
  },
  {
    id: 73,
    text: "Commodity prices are usually affected by:",
    options: [{ id: "A", text: "Demand-supply dynamics" }, { id: "B", text: "Only company face value" }, { id: "C", text: "Only board meetings" }, { id: "D", text: "Only demat charges" }],
    correct: "A",
    explanation: "Demand and supply are key drivers of commodity prices.",
    topic: "Commodities"
  },
  {
    id: 74,
    text: "Warehouse receipt represents:",
    options: [{ id: "A", text: "Proof of ownership of goods stored in warehouse" }, { id: "B", text: "Equity dividend" }, { id: "C", text: "Bond coupon" }, { id: "D", text: "Stock split notice" }],
    correct: "A",
    explanation: "Warehouse receipts evidence stored goods.",
    topic: "Commodities"
  },
  {
    id: 75,
    text: "Simple return is calculated as:",
    options: [{ id: "A", text: "Gain or loss ÷ initial investment" }, { id: "B", text: "Debt ÷ equity" }, { id: "C", text: "Sales ÷ assets" }, { id: "D", text: "Dividend ÷ PAT" }],
    correct: "A",
    explanation: "Return measures profit/loss relative to investment.",
    topic: "Risk and Return"
  },
  {
    id: 76,
    text: "Beta measures:",
    options: [{ id: "A", text: "Sensitivity of stock return to market return" }, { id: "B", text: "Company tax rate" }, { id: "C", text: "Dividend payout" }, { id: "D", text: "Book value" }],
    correct: "A",
    explanation: "Beta measures systematic market risk.",
    topic: "Risk and Return"
  },
  {
    id: 77,
    text: "A beta greater than 1 indicates:",
    options: [{ id: "A", text: "Stock is more volatile than market" }, { id: "B", text: "Stock has zero risk" }, { id: "C", text: "Stock cannot fall" }, { id: "D", text: "Stock is debt-free" }],
    correct: "A",
    explanation: "Beta above 1 implies higher sensitivity to market.",
    topic: "Risk and Return"
  },
  {
    id: 78,
    text: "Diversification mainly reduces:",
    options: [{ id: "A", text: "Unsystematic risk" }, { id: "B", text: "All risk completely" }, { id: "C", text: "Inflation always" }, { id: "D", text: "Tax liability always" }],
    correct: "A",
    explanation: "Company-specific risk can be reduced by diversification.",
    topic: "Risk and Return"
  },
  {
    id: 79,
    text: "Margin of safety means:",
    options: [{ id: "A", text: "Buying below estimated intrinsic value" }, { id: "B", text: "Buying at highest price" }, { id: "C", text: "Ignoring valuation" }, { id: "D", text: "Only using leverage" }],
    correct: "A",
    explanation: "Margin of safety provides protection against errors.",
    topic: "Risk and Return"
  },
  {
    id: 80,
    text: "Liquidity risk means:",
    options: [{ id: "A", text: "Difficulty in buying/selling without price impact" }, { id: "B", text: "Risk of high profit" }, { id: "C", text: "Risk of bonus issue" }, { id: "D", text: "Risk of dividend receipt" }],
    correct: "A",
    explanation: "Illiquid securities may be difficult to exit.",
    topic: "Risk and Return"
  },
  {
    id: 81,
    text: "Annualized return converts return into:",
    options: [{ id: "A", text: "Yearly comparable return" }, { id: "B", text: "Daily volume" }, { id: "C", text: "Face value" }, { id: "D", text: "Coupon date" }],
    correct: "A",
    explanation: "Annualization allows comparison across periods.",
    topic: "Risk and Return"
  },
  {
    id: 82,
    text: "A good research report should be:",
    options: [{ id: "A", text: "Clear, concise and based on facts" }, { id: "B", text: "Only promotional" }, { id: "C", text: "Without assumptions" }, { id: "D", text: "Only technical charts" }],
    correct: "A",
    explanation: "Research reports must be factual and easy to understand.",
    topic: "Research Report"
  },
  {
    id: 83,
    text: "Conflicts of interest in research reports should be:",
    options: [{ id: "A", text: "Disclosed" }, { id: "B", text: "Hidden" }, { id: "C", text: "Ignored" }, { id: "D", text: "Converted into profits" }],
    correct: "A",
    explanation: "Disclosure improves transparency and investor protection.",
    topic: "Research Report"
  },
  {
    id: 84,
    text: "Price target in a report should be based on:",
    options: [{ id: "A", text: "Reasonable valuation assumptions" }, { id: "B", text: "Random guess" }, { id: "C", text: "Social media trend only" }, { id: "D", text: "Brokerage income" }],
    correct: "A",
    explanation: "Price targets should be backed by valuation.",
    topic: "Research Report"
  },
  {
    id: 85,
    text: "Which is a poor practice in research writing?",
    options: [{ id: "A", text: "Using unexplained jargon" }, { id: "B", text: "Stating assumptions" }, { id: "C", text: "Providing risks" }, { id: "D", text: "Using data sources" }],
    correct: "A",
    explanation: "Jargon should be avoided or explained.",
    topic: "Research Report"
  },
  {
    id: 86,
    text: "A checklist approach in research reports helps ensure:",
    options: [{ id: "A", text: "Completeness and consistency" }, { id: "B", text: "Guaranteed returns" }, { id: "C", text: "Higher dividend" }, { id: "D", text: "No regulation" }],
    correct: "A",
    explanation: "Checklists reduce omissions in research reports.",
    topic: "Research Report"
  },
  {
    id: 87,
    text: "SEBI stands for:",
    options: [{ id: "A", text: "Securities and Exchange Board of India" }, { id: "B", text: "Stock Exchange Bureau of India" }, { id: "C", text: "Securities Earnings Bank of India" }, { id: "D", text: "Savings and Equity Board of India" }],
    correct: "A",
    explanation: "SEBI regulates securities markets in India.",
    topic: "Legal and Regulatory"
  },
  {
    id: 88,
    text: "Research Analysts in India are regulated under:",
    options: [{ id: "A", text: "SEBI Research Analysts Regulations" }, { id: "B", text: "RBI Banking Ombudsman only" }, { id: "C", text: "Companies Dividend Rules only" }, { id: "D", text: "Income Tax Act only" }],
    correct: "A",
    explanation: "SEBI RA Regulations regulate research analysts.",
    topic: "Legal and Regulatory"
  },
  {
    id: 89,
    text: "An analyst holding shares in the subject company should:",
    options: [{ id: "A", text: "Disclose the holding" }, { id: "B", text: "Hide it" }, { id: "C", text: "Give only buy rating" }, { id: "D", text: "Avoid all reports forever" }],
    correct: "A",
    explanation: "Conflicts and holdings must be disclosed.",
    topic: "Legal and Regulatory"
  },
  {
    id: 90,
    text: "Unpublished price sensitive information should be:",
    options: [{ id: "A", text: "Not used for trading or unfair advantage" }, { id: "B", text: "Freely shared with friends" }, { id: "C", text: "Used to make guaranteed profit" }, { id: "D", text: "Posted online" }],
    correct: "A",
    explanation: "UPSI misuse is prohibited.",
    topic: "Legal and Regulatory"
  },
  {
    id: 91,
    text: "Investor grievance redressal is part of:",
    options: [{ id: "A", text: "Investor protection framework" }, { id: "B", text: "Commodity storage only" }, { id: "C", text: "Company branding" }, { id: "D", text: "Technical analysis" }],
    correct: "A",
    explanation: "Regulators provide mechanisms to address investor complaints.",
    topic: "Legal and Regulatory"
  },
  {
    id: 92,
    text: "Code of conduct for research analysts promotes:",
    options: [{ id: "A", text: "Integrity, objectivity and fairness" }, { id: "B", text: "Guaranteed returns" }, { id: "C", text: "Insider trading" }, { id: "D", text: "Hidden risks" }],
    correct: "A",
    explanation: "Ethics are central to RA conduct.",
    topic: "Legal and Regulatory"
  },
  {
    id: 93,
    text: "A research analyst report should include:",
    options: [{ id: "A", text: "Relevant disclosures" }, { id: "B", text: "Only target price with no basis" }, { id: "C", text: "Assured return statement" }, { id: "D", text: "No risk factors" }],
    correct: "A",
    explanation: "Disclosures help investors evaluate bias and conflict.",
    topic: "Legal and Regulatory"
  },
  {
    id: 94,
    text: "GSM and ASM are related to:",
    options: [{ id: "A", text: "Exchange surveillance mechanisms" }, { id: "B", text: "Commodity grading only" }, { id: "C", text: "Bank deposit insurance" }, { id: "D", text: "IPO bidding only" }],
    correct: "A",
    explanation: "GSM/ASM are surveillance measures used by exchanges.",
    topic: "Legal and Regulatory"
  },
  {
    id: 95,
    text: "Cyber resilience framework aims to reduce:",
    options: [{ id: "A", text: "Technology and cyber risks" }, { id: "B", text: "Dividend tax" }, { id: "C", text: "Face value" }, { id: "D", text: "EPS" }],
    correct: "A",
    explanation: "Cybersecurity framework helps protect systems and data.",
    topic: "Legal and Regulatory"
  },
  {
    id: 96,
    text: "Misleading research communication can harm:",
    options: [{ id: "A", text: "Investor interest and market integrity" }, { id: "B", text: "Only office furniture" }, { id: "C", text: "Only company logo" }, { id: "D", text: "Only website design" }],
    correct: "A",
    explanation: "False/misleading research harms investors and markets.",
    topic: "Legal and Regulatory"
  },
  {
    id: 97,
    text: "Technical analysis assumes that price reflects:",
    options: [{ id: "A", text: "Available information and market psychology" }, { id: "B", text: "Only face value" }, { id: "C", text: "Only promoter salary" }, { id: "D", text: "Only tax rules" }],
    correct: "A",
    explanation: "Technical analysis studies price action as a reflection of market behaviour.",
    topic: "Technical Analysis"
  },
  {
    id: 98,
    text: "A line chart generally plots:",
    options: [{ id: "A", text: "Closing prices" }, { id: "B", text: "Only opening prices" }, { id: "C", text: "Only volume bars" }, { id: "D", text: "Only dividends" }],
    correct: "A",
    explanation: "Line charts usually connect closing prices.",
    topic: "Technical Analysis"
  },
  {
    id: 99,
    text: "Candlestick chart shows:",
    options: [{ id: "A", text: "Open, high, low and close" }, { id: "B", text: "Only net profit" }, { id: "C", text: "Only book value" }, { id: "D", text: "Only dividend yield" }],
    correct: "A",
    explanation: "Candles display OHLC information.",
    topic: "Technical Analysis"
  },
  {
    id: 100,
    text: "Support is a price level where:",
    options: [{ id: "A", text: "Buying interest may emerge" }, { id: "B", text: "Selling always starts" }, { id: "C", text: "Company issues shares" }, { id: "D", text: "Dividend is paid" }],
    correct: "A",
    explanation: "Support is where demand may prevent further fall.",
    topic: "Technical Analysis"
  }

];

export const testSeries: TestSeries[] = [
  {
    id: "nism-ra",
    name: "NISM Series XV: Research Analyst",
    description: "Covers fundamental analysis, technical analysis, valuation, research report preparation, and SEBI regulations for research analysts.",
    totalQuestions: 100,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions
  },
  {
    id: "nism-mfd",
    name: "NISM Series V-A: Mutual Fund Distributor",
    description: "Covers mutual fund basics, NAV, scheme types, regulations, investor services, and tax aspects of mutual fund investments.",
    totalQuestions: 100,
    duration: 120,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: [...questions].sort(() => Math.random() - 0.5)
  },
  {
    id: "nism-ed",
    name: "NISM Series VIII: Equity Derivatives",
    description: "Covers futures, options, risk management, hedging strategies, and derivatives market regulations.",
    totalQuestions: 100,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: [...questions].sort(() => Math.random() - 0.5)
  },
  {
    id: "nism-ia",
    name: "NISM Series X-A: Investment Adviser",
    description: "Covers investment advisory, financial planning, securities analysis, and SEBI Investment Adviser regulations.",
    totalQuestions: 100,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: [...questions].sort(() => Math.random() - 0.5)
  }
];
