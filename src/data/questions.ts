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

const mock2Questions: Question[] = [
  {
    id: 1001,
    text: "_______ bonds give the right to issuers to call the bonds back.",
    options: [{ id: "A", text: "Callable" }, { id: "B", text: "Puttable" }, { id: "C", text: "Convertible" }, { id: "D", text: "Zero-coupon" }],
    correct: "A",
    explanation: "The correct answer is A. Callable",
    topic: "NISM RA Practice"
  },
  {
    id: 1002,
    text: "Identify the CORRECT statement with respect to GST.",
    options: [{ id: "A", text: "GST is applicable on all goods and services imported into India" }, { id: "B", text: "GST is applicable on all goods and services provided or sold in India" }, { id: "C", text: "GST is applicable on all goods and services produced in India or imported into India" }, { id: "D", text: "GST is applicable on production and is collected at the time of sale" }],
    correct: "B",
    explanation: "The correct answer is B. GST is applicable on all goods and services provided or sold in India",
    topic: "NISM RA Practice"
  },
  {
    id: 1003,
    text: "When an investor looks for information to prove that he/she is right, its known as ______.",
    options: [{ id: "A", text: "Confirmation bias" }, { id: "B", text: "Loss-aversion bias" }, { id: "C", text: "Gambler's fallacy" }, { id: "D", text: "Herd mentality" }],
    correct: "A",
    explanation: "The correct answer is A. Confirmation bias",
    topic: "NISM RA Practice"
  },
  {
    id: 1004,
    text: "The Networth of a business is Rs. 2,00,000 and the debt on Balance Sheet is Rs 2,00,000. The Market Capitalisation is Rs. 8,00,000. Calculate the Capital Employed by the business.",
    options: [{ id: "A", text: "Rs. 2,00,000" }, { id: "B", text: "Rs. 10,00,000" }, { id: "C", text: "Rs. 6,00,000" }, { id: "D", text: "Rs. 4,00,000" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 4,00,000",
    topic: "NISM RA Practice"
  },
  {
    id: 1005,
    text: "What will be the result of Central banks following expansionary monetary policies?",
    options: [{ id: "A", text: "More credit flow to borrowers" }, { id: "B", text: "Increase in money supply" }, { id: "C", text: "Decrease in interest rates" }, { id: "D", text: "All A, B and C" }],
    correct: "D",
    explanation: "The correct answer is D. All A, B and C",
    topic: "NISM RA Practice"
  },
  {
    id: 1006,
    text: "Under the discounted cash flow based valuation, what will be the impact on value of shares if risk free rate goes up?",
    options: [{ id: "A", text: "The fair value of shares would go down" }, { id: "B", text: "The fair value of shares would go up" }, { id: "C", text: "Risk free rate would have no impact on share prices" }],
    correct: "A",
    explanation: "The correct answer is A. The fair value of shares would go down",
    topic: "NISM RA Practice"
  },
  {
    id: 1007,
    text: "_______ is considered as a horizontal force in the Porter's Five Force model.",
    options: [{ id: "A", text: "Bargaining Power of Suppliers" }, { id: "B", text: "Bargaining Power of Customers" }, { id: "C", text: "Threat of New Entrants" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Threat of New Entrants",
    topic: "NISM RA Practice"
  },
  {
    id: 1008,
    text: "Which of these sections should be included in a company research report?",
    options: [{ id: "A", text: "Share holding pattern of the company and its financial indicators" }, { id: "B", text: "Complete industry overview and peer group analysis" }, { id: "C", text: "Both of the above" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Both of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 1009,
    text: "Fiscal Deficit of a country can be reduced by _______.",
    options: [{ id: "A", text: "Reducing public expenditure" }, { id: "B", text: "Sale of assets by disinvestment" }, { id: "C", text: "Increasing tax collections" }, { id: "D", text: "All A, B and C" }],
    correct: "D",
    explanation: "The correct answer is D. All A, B and C",
    topic: "NISM RA Practice"
  },
  {
    id: 1010,
    text: "______ is NOT an objective of a research report.",
    options: [{ id: "A", text: "To provide market perspective" }, { id: "B", text: "To provide brief company analysis" }, { id: "C", text: "To provide investment opportunities" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. To provide brief company analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 1011,
    text: "Which of these items is included in an Income Statement?",
    options: [{ id: "A", text: "Accounts receivable" }, { id: "B", text: "Current assets and Current liabilities" }, { id: "C", text: "Depreciation and Amortisation" }, { id: "D", text: "Long term debt" }],
    correct: "C",
    explanation: "The correct answer is C. Depreciation and Amortisation",
    topic: "NISM RA Practice"
  },
  {
    id: 1012,
    text: "Generally, during expansion of economies the unemployment rate _______.",
    options: [{ id: "A", text: "Falls" }, { id: "B", text: "Rises" }, { id: "C", text: "remains constant" }],
    correct: "A",
    explanation: "The correct answer is A. Falls",
    topic: "NISM RA Practice"
  },
  {
    id: 1013,
    text: "Which of these information would constitute as an insider information?",
    options: [{ id: "A", text: "Number of employees working from home" }, { id: "B", text: "The Managing Director mentioning about an acquisition proposal not yet disclosed to the public" }, { id: "C", text: "The information that factory is working on additional shifts" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. The Managing Director mentioning about an acquisition proposal not yet disclosed to the public",
    topic: "NISM RA Practice"
  },
  {
    id: 1014,
    text: "Identify from the following, which approach to determining the bonus for research analyst is PROHIBITED under Regulation 17 of code of conduct for Research analyst?",
    options: [{ id: "A", text: "Payment of bonus according the ratings given by the clients of the research analyst" }, { id: "B", text: "Calculation of bonus based on the brokerage generated by dealing in companies the research analyst cover" }, { id: "C", text: "Determining bonus on the number of companies researched by the analysts" }, { id: "D", text: "Determining bonus as per the performance of the stocks the analysts have recommended" }],
    correct: "B",
    explanation: "The correct answer is B. Calculation of bonus based on the brokerage generated by dealing in companies the research analyst cover",
    topic: "NISM RA Practice"
  },
  {
    id: 1015,
    text: "As per SEBI (Research Analyst) Regulations - Regulation 8, corporate entities desiring to get registered with SEBI as Research Analysts shall have a minimum net worth of _______.",
    options: [{ id: "A", text: "Rs. 10 Lakhs" }, { id: "B", text: "Rs. 25 Lakhs" }, { id: "C", text: "Rs. 50 Lakhs" }, { id: "D", text: "Rs. 1 crore" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 25 Lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 1016,
    text: "XYZ Ltd. has Return on Capital Employed (ROCE) of 40% and Return on Equity (ROE) of 25%. The Net Profit is at Rs. 2,00,000 and the EBIT is at Rs. 4,00,000. Calculate the debt level in this business.",
    options: [{ id: "A", text: "Rs. 2,00,000" }, { id: "B", text: "Rs. 5,00,000" }, { id: "C", text: "Rs. 7,50,000" }, { id: "D", text: "Rs. 4,75,000" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 2,00,000",
    topic: "NISM RA Practice"
  },
  {
    id: 1017,
    text: "Earnings for an investor from the business depend on which of these factors?",
    options: [{ id: "A", text: "Interest rate in the economy" }, { id: "B", text: "Inflation in the economy" }, { id: "C", text: "Market conditions" }, { id: "D", text: "Performance of the company" }],
    correct: "D",
    explanation: "The correct answer is D. Performance of the company",
    topic: "NISM RA Practice"
  },
  {
    id: 1018,
    text: "Unfair trade practice excludes:",
    options: [{ id: "A", text: "Active concealment" }, { id: "B", text: "Publicly known information" }, { id: "C", text: "Wilful mis-statement" }, { id: "D", text: "Misleading info" }],
    correct: "B",
    explanation: "The correct answer is B. Publicly known information",
    topic: "NISM RA Practice"
  },
  {
    id: 1019,
    text: "Recession in the economy is likely to affect the _______ industry the most.",
    options: [{ id: "A", text: "Health care and FMCG" }, { id: "B", text: "Pharmaceuticals" }, { id: "C", text: "Food and Beverages" }, { id: "D", text: "Airlines" }],
    correct: "D",
    explanation: "The correct answer is D. Airlines",
    topic: "NISM RA Practice"
  },
  {
    id: 1020,
    text: "When an investor suffers a loss in his bond portfolio due to insolvency of the company, this is known as _____.",
    options: [{ id: "A", text: "Interest Rate Risk" }, { id: "B", text: "Market Risk" }, { id: "C", text: "Credit Risk" }, { id: "D", text: "Liquidity Risk" }],
    correct: "C",
    explanation: "The correct answer is C. Credit Risk",
    topic: "NISM RA Practice"
  },
  {
    id: 1021,
    text: "What is the portion of earnings paid to the shareholders by companies called?",
    options: [{ id: "A", text: "Special Incentive" }, { id: "B", text: "Stock Dividend" }, { id: "C", text: "Cash Dividend" }, { id: "D", text: "Bonus Issue" }],
    correct: "C",
    explanation: "The correct answer is C. Cash Dividend",
    topic: "NISM RA Practice"
  },
  {
    id: 1022,
    text: "Delisting of shares means the permanent removal of the shares of a company from being listed on a stock exchange - State whether True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 1023,
    text: "Who is/are included as deemed to be 'connected person' under the SEBI Insider Trading Regulations?",
    options: [{ id: "A", text: "Company under same management" }, { id: "B", text: "Subsidiary of the company" }, { id: "C", text: "Company under same group" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 1024,
    text: "The Market Capitalisation of a firm is Rs 1 lakh and it has a total debt of Rs 30,000. The cash in hand is Rs 5000. What is the Enterprise Value of the firm?",
    options: [{ id: "A", text: "Rs. 1,00,000" }, { id: "B", text: "Rs. 1,35,000" }, { id: "C", text: "Rs. 1,25,000" }, { id: "D", text: "Rs. 65,000" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 1,25,000",
    topic: "NISM RA Practice"
  },
  {
    id: 1025,
    text: "The manager of the Indian Government's borrowing program is ______.",
    options: [{ id: "A", text: "SEBI" }, { id: "B", text: "IRDA" }, { id: "C", text: "RBI" }, { id: "D", text: "Ministry of Finance" }],
    correct: "C",
    explanation: "The correct answer is C. RBI",
    topic: "NISM RA Practice"
  },
  {
    id: 1026,
    text: "The average EV/EBIT ratio in an industry is 8.0x. PQR Ltd. reported an EBIT of Rs 100 crores and it has a net cash of Rs 65 crores. Which of these is the closest to fair value of the company's equity?",
    options: [{ id: "A", text: "Rs. 865 crores" }, { id: "B", text: "Rs. 735 crores" }, { id: "C", text: "Rs. 1060 crores" }, { id: "D", text: "Rs. 625 crores" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 865 crores",
    topic: "NISM RA Practice"
  },
  {
    id: 1027,
    text: "All other factors held constant, an equity share with a low P/E Ratio, when compared to its peers, will be considered _______.",
    options: [{ id: "A", text: "Expensive" }, { id: "B", text: "Cheap" }, { id: "C", text: "Out of the Money" }, { id: "D", text: "Very volatile" }],
    correct: "B",
    explanation: "The correct answer is B. Cheap",
    topic: "NISM RA Practice"
  },
  {
    id: 1028,
    text: "The views which are expressed in a research report should be consistent with the views of _______.",
    options: [{ id: "A", text: "The research entity" }, { id: "B", text: "The head of research in the research entity" }, { id: "C", text: "The individual research analyst publishing the report" }, { id: "D", text: "The compliance team in that research entity" }],
    correct: "C",
    explanation: "The correct answer is C. The individual research analyst publishing the report",
    topic: "NISM RA Practice"
  },
  {
    id: 1029,
    text: "Which factor or factors contribute to economic recovery from recessionary conditions?",
    options: [{ id: "A", text: "Low interest rates" }, { id: "B", text: "Low inflation" }, { id: "C", text: "Both low interest rates and low inflation" }, { id: "D", text: "Neither low interest rates nor low inflation" }],
    correct: "C",
    explanation: "The correct answer is C. Both low interest rates and low inflation",
    topic: "NISM RA Practice"
  },
  {
    id: 1030,
    text: "Which of these items can be found in an income statement?",
    options: [{ id: "A", text: "Accounts Receivables" }, { id: "B", text: "Fixed Assets" }, { id: "C", text: "Cost of goods sold" }, { id: "D", text: "Long term debt" }],
    correct: "C",
    explanation: "The correct answer is C. Cost of goods sold",
    topic: "NISM RA Practice"
  },
  {
    id: 1031,
    text: "M/s Highgrowth Industries Ltd has total assets of Rs 40,000,000 and a Net Income of Rs 3,00,000. The EPS is 0.60 and the Price to Book Value is 8. The Return on Equity is 25%. Find the current market price of the company's share.",
    options: [{ id: "A", text: "Rs 9.60" }, { id: "B", text: "Rs 14.40" }, { id: "C", text: "Rs 17.60" }, { id: "D", text: "Rs 19.20" }],
    correct: "D",
    explanation: "The correct answer is D. Rs 19.20",
    topic: "NISM RA Practice"
  },
  {
    id: 1032,
    text: "A rights issue is open for subscription for a minimum period of 15 days and a maximum period of ____ days.",
    options: [{ id: "A", text: "20" }, { id: "B", text: "30" }, { id: "C", text: "45" }, { id: "D", text: "60" }],
    correct: "B",
    explanation: "The correct answer is B. 30",
    topic: "NISM RA Practice"
  },
  {
    id: 1033,
    text: "Expansionary monetary policy is used to push the economy up by _______.",
    options: [{ id: "A", text: "reduction in the money supply" }, { id: "B", text: "increasing the money supply" }, { id: "C", text: "reduction in the interest rates" }, { id: "D", text: "Both B and C" }],
    correct: "D",
    explanation: "The correct answer is D. Both B and C",
    topic: "NISM RA Practice"
  },
  {
    id: 1034,
    text: "The registration certificates are issued to intermediaries by SEBI under which Act / Regulation?",
    options: [{ id: "A", text: "SEBI ACT 1992" }, { id: "B", text: "SEBI (INTERMEDIARIES) REGULATIONS, 2008" }, { id: "C", text: "SECURITIES CONTRACT (REGULATION) ACT 1956" }, { id: "D", text: "SECURITIES CONTRACT (REGULATION) RULES 1957" }],
    correct: "B",
    explanation: "The correct answer is B. SEBI (INTERMEDIARIES) REGULATIONS, 2008",
    topic: "NISM RA Practice"
  },
  {
    id: 1035,
    text: "In Technical Analysis, there are three essential elements in understanding price behaviour. Two of them are Price and Volume. Which is the third essential element?",
    options: [{ id: "A", text: "Inflation Rate" }, { id: "B", text: "Time span" }, { id: "C", text: "Cash Flows" }, { id: "D", text: "Interest Rate" }],
    correct: "B",
    explanation: "The correct answer is B. Time span",
    topic: "NISM RA Practice"
  },
  {
    id: 1036,
    text: "Companies appoint Compliance Officers because _______.",
    options: [{ id: "A", text: "by regulation, having a compliance officer in the company is a must" }, { id: "B", text: "for efficient management of investor complaints" }, { id: "C", text: "for smooth channelisation of information to regulatory bodies" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 1037,
    text: "When is Innovation and Customer service in a business very necessary?",
    options: [{ id: "A", text: "When there is no Industry Rivalry" }, { id: "B", text: "When there is low Industry Rivalry" }, { id: "C", text: "When there is intense Industry Rivalry" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. When there is intense Industry Rivalry",
    topic: "NISM RA Practice"
  },
  {
    id: 1038,
    text: "The Sale and Purchase of new issued shares happen in ______.",
    options: [{ id: "A", text: "Primary Market" }, { id: "B", text: "Secondary Market" }, { id: "C", text: "Money Market" }, { id: "D", text: "Currency market" }],
    correct: "B",
    explanation: "The correct answer is B. Secondary Market",
    topic: "NISM RA Practice"
  },
  {
    id: 1039,
    text: "Expenditure is funded by the Government through _______.",
    options: [{ id: "A", text: "Taxation" }, { id: "B", text: "Sale of assets" }, { id: "C", text: "Borrowings" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 1040,
    text: "M/s ABC Ltd has a P/E Ratio of 12 with a growth potential of 10% and M/s XYZ Ltd has a P/E Ratio of 28 with a growth potential of 35% for the next few years. Based on Growth Adjusted Price to Earnings Ratio (PEG Ratio), which one is cheaper?",
    options: [{ id: "A", text: "XYZ Ltd" }, { id: "B", text: "ABC Ltd" }, { id: "C", text: "PEG Ratio cannot determine the valuation" }, { id: "D", text: "Insufficient data" }],
    correct: "A",
    explanation: "The correct answer is A. XYZ Ltd",
    topic: "NISM RA Practice"
  },
  {
    id: 1041,
    text: "Markets will usually NOT punish the investor who is ________.",
    options: [{ id: "A", text: "Speculative" }, { id: "B", text: "Unorganised" }, { id: "C", text: "Disciplined" }, { id: "D", text: "Emotional" }],
    correct: "C",
    explanation: "The correct answer is C. Disciplined",
    topic: "NISM RA Practice"
  },
  {
    id: 1042,
    text: "In the SCP Analysis, 'Performance' includes which of the following?",
    options: [{ id: "A", text: "Return on Capital Employed" }, { id: "B", text: "Return on Equity" }, { id: "C", text: "dependence of the business on government policies" }, { id: "D", text: "Both A and B" }],
    correct: "D",
    explanation: "The correct answer is D. Both A and B",
    topic: "NISM RA Practice"
  },
  {
    id: 1043,
    text: "Some investors look for information to prove that they are right - Which behavioural bias is this?",
    options: [{ id: "A", text: "Ownership bias" }, { id: "B", text: "Herd mentality" }, { id: "C", text: "Confirmation bias" }, { id: "D", text: "Anchoring" }],
    correct: "C",
    explanation: "The correct answer is C. Confirmation bias",
    topic: "NISM RA Practice"
  },
  {
    id: 1044,
    text: "Investment Operation requires a thorough research due to the below mentioned reasons EXCEPT ________.",
    options: [{ id: "A", text: "understanding the investment options available" }, { id: "B", text: "determining their suitability for the needs of the investors" }, { id: "C", text: "get fast and quick returns on investments" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. get fast and quick returns on investments",
    topic: "NISM RA Practice"
  },
  {
    id: 1045,
    text: "The bond prices and interest rates usually move in _______.",
    options: [{ id: "A", text: "Opposite Direction" }, { id: "B", text: "Same Direction" }, { id: "C", text: "No link in interest rate movements and bond prices" }, { id: "D", text: "Some times same and some times opposite direction" }],
    correct: "A",
    explanation: "The correct answer is A. Opposite Direction",
    topic: "NISM RA Practice"
  },
  {
    id: 1046,
    text: "The sales of a company is 200% of Operating Profit. The Net Profit is one fourth of sales. What is the Net Profit % of Operating Profit?",
    options: [{ id: "A", text: "50%" }, { id: "B", text: "40%" }, { id: "C", text: "45%" }, { id: "D", text: "30%" }],
    correct: "A",
    explanation: "The correct answer is A. 50%",
    topic: "NISM RA Practice"
  },
  {
    id: 1047,
    text: "An industry where rivalry is high, like the aviation and telecom space, the end result will be _______ pricing power and _______ incomes for the industry participants.",
    options: [{ id: "A", text: "Higher, Higher" }, { id: "B", text: "Lower, Lower" }, { id: "C", text: "Higher, Lower" }, { id: "D", text: "Lower, Higher" }],
    correct: "B",
    explanation: "The correct answer is B. Lower, Lower",
    topic: "NISM RA Practice"
  },
  {
    id: 1048,
    text: "The Mutual Fund schemes which does not have any fixed date of redemption is known as ________.",
    options: [{ id: "A", text: "Open Ended Schemes" }, { id: "B", text: "Close Ended Schemes" }, { id: "C", text: "FMP Schemes" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Open Ended Schemes",
    topic: "NISM RA Practice"
  },
  {
    id: 1049,
    text: "Calculate the Sales of a business with the foll data: EPS = 5, No. of shares outstanding = 50000, EBIT is 40% of Sales, EBIT is 400% of Net Profit.",
    options: [{ id: "A", text: "Rs 50 Lakhs" }, { id: "B", text: "Rs 25 Lakhs" }, { id: "C", text: "Rs 12.50 Lakhs" }, { id: "D", text: "Rs 15 Lakhs" }],
    correct: "B",
    explanation: "The correct answer is B. Rs 25 Lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 1050,
    text: "In a Top Down Analysis, importance is given to detailed study of the business and industry. Economic factors are not of primary importance. State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False   :" }],
    correct: "B",
    explanation: "The correct answer is B. False   :",
    topic: "NISM RA Practice"
  },
  {
    id: 1051,
    text: "What is the Depository Receipt known as which is issued in India and listed on an Indian Stock Exchange with foreign stocks as underlying shares? A. Indian Depository Receipts (IDR) B. Global Depository Receipts (GDR) C. Hybrid Depository Receipts (HDR) D. American Depository Receipts (ADR) Correct Answer:",
    options: [{ id: "A", text: "Indian Depository Receipts (IDR)" }],
    correct: "A",
    explanation: "The correct answer is A. Indian Depository Receipts (IDR)",
    topic: "NISM RA Practice"
  },
  {
    id: 1052,
    text: "The current liabilities of a business are Rs. 33000, the inventory is Rs. 13000 and the Current Ratio is 3. Calculate the Quick Ratio. A. 2.1 B. 3.7",
    options: [{ id: "A", text: "2.1 B. 3.7" }, { id: "C", text: "2.6" }],
    correct: "C",
    explanation: "The correct answer is C. 2.6",
    topic: "NISM RA Practice"
  },
  {
    id: 1053,
    text: "Calculate the outstanding number of shares of a company for the given data: Net Profit - Rs. 500000, Return on Equity - 25%, Book Value per share - Rs. 100.",
    options: [{ id: "A", text: "2,000 B. 20,000 C. 2,00,000 D. 200" }, { id: "B", text: "20,000" }],
    correct: "B",
    explanation: "The correct answer is B. 20,000",
    topic: "NISM RA Practice"
  },
  {
    id: 1054,
    text: "The market price of a share is Rs. 42 and the PE ratio is 14. The dividend payout ratio is 50%. Calculate the dividend per share for this company. A. Rs. 3",
    options: [{ id: "A", text: "Rs. 3" }, { id: "B", text: "Rs. 2.5 C. Rs. 4 D. Rs. 1.5" }, { id: "D", text: "Rs. 1.5" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 1.5",
    topic: "NISM RA Practice"
  },
  {
    id: 1055,
    text: "Identify the statement which truly reflects the provisions of Regulation 16 of Code of Conduct for Research Analyst? A. Research analyst cannot invest in the stocks they recommend B. The personal wealth of a Research analyst can be invested in any manner they see fit as work life and personal life are different",
    options: [{ id: "A", text: "Research analyst cannot invest in the stocks they recommend B. The personal wealth of a Research analyst can be invested in any manner they see fit as work life and personal life are different" }, { id: "C", text: "Research analyst can freely trade in securities as long as they completely disclose the transactions D. Research analyst shall not trade in the stocks that he has reviewed in a manner contrary to his recommendations" }, { id: "D", text: "Research analyst shall not trade in the stocks that he has reviewed in a manner contrary to his recommendations" }],
    correct: "D",
    explanation: "The correct answer is D. Research analyst shall not trade in the stocks that he has reviewed in a manner contrary to his recommendations",
    topic: "NISM RA Practice"
  },
  {
    id: 1056,
    text: "Which of these factors can hamper the work of a research analyst? A. Contradiction in data from multiple sources B. Heap of unnecessary information",
    options: [{ id: "A", text: "Contradiction in data from multiple sources B. Heap of unnecessary information" }, { id: "C", text: "Inaccessibility of information D. All of the above" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 1057,
    text: "The Price to earnings ratio of a company is 7. The EPS is Rs. 5 and the market capitalisation is Rs. 7,00,000. The book value per share is Rs. 24. What is the networth of the company? A. Rs. 4,80,000 B. Rs. 5,25,000 C. Rs. 7,85,600",
    options: [{ id: "A", text: "Rs. 4,80,000" }, { id: "D", text: "Rs. 6,15,000" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 4,80,000",
    topic: "NISM RA Practice"
  },
  {
    id: 1058,
    text: "The Earning per Share of a company is Rs 10 and the Book Value per share is Rs 50. The Market Capitalisation of this company is Rs. 25,00,000. Calculate the Return on Equity. A. 500% B. 50% C. 20% D. Insufficient Data Correct Answer:",
    options: [{ id: "A", text: "500% B. 50% C. 20% D. Insufficient Data" }, { id: "C", text: "20%" }],
    correct: "C",
    explanation: "The correct answer is C. 20%",
    topic: "NISM RA Practice"
  },
  {
    id: 1059,
    text: "The total current assets of a company are Rs. 80000, the inventory is Rs. 20000 and the Quick Ratio is 2, Calculate the Current Ratio. A. 2 B. 2.15",
    options: [{ id: "A", text: "2 B. 2.15" }, { id: "C", text: "2.66" }],
    correct: "C",
    explanation: "The correct answer is C. 2.66",
    topic: "NISM RA Practice"
  },
  {
    id: 1060,
    text: "_______ maintains the ownership records of securities in a book entry form.",
    options: [{ id: "A", text: "Stock Exchanges B. Stock Brokers C. Banks D. Depositories" }, { id: "D", text: "Depositories" }],
    correct: "D",
    explanation: "The correct answer is D. Depositories",
    topic: "NISM RA Practice"
  },
  {
    id: 1061,
    text: "From the below given options, which one is TRUE with respect to FACE VALUE of a share? A. Dividend is not declared as a percentage of the face value B. When the market price of a share goes up, the face value goes up proportionately",
    options: [{ id: "A", text: "Dividend is not declared as a percentage of the face value B. When the market price of a share goes up, the face value goes up proportionately" }, { id: "C", text: "When shares are split, face value of a share goes up D. The equity shares and preference shares can have different face values" }, { id: "D", text: "The equity shares and preference shares can have different face values" }],
    correct: "D",
    explanation: "The correct answer is D. The equity shares and preference shares can have different face values",
    topic: "NISM RA Practice"
  }
];

const mock3Questions: Question[] = [
  {
    id: 2001,
    text: "Identify the CORRECT statement with respect to Bonus Shares.",
    options: [{ id: "A", text: "Bonus issue can be made using all types of reserves including Revaluation Reserve" }, { id: "B", text: "Bonus shares results in appreciation of wealth of shareholders by the proportion of bonus shares issued" }, { id: "C", text: "Bonus shares are also called as equity dividend" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Bonus shares are also called as equity dividend",
    topic: "NISM RA Practice"
  },
  {
    id: 2002,
    text: "Identify the correct statement with respect to Quantitative Analysis.",
    options: [{ id: "A", text: "Quantitative analysis is useful only for technical analysis" }, { id: "B", text: "Quantitative analysis is useful only for traders but not for investors" }, { id: "C", text: "Quantitative analysis is useful for both traders and investors" }, { id: "D", text: "Quantitative analysis is more useful for long term investors than short term investors" }],
    correct: "C",
    explanation: "The correct answer is C. Quantitative analysis is useful for both traders and investors",
    topic: "NISM RA Practice"
  },
  {
    id: 2003,
    text: "Identify the statement which is most accurate?",
    options: [{ id: "A", text: "Equity analyst have to pay special attention on understanding economic factors as market movements are largely driven by the economic factors" }, { id: "B", text: "Equity analyst should not pay attention on economic or industry analysis as those outside factors are not under the control of a company" }, { id: "C", text: "Equity analyst have to pay attention on industry and company factors but they need not consider broader economic conditions as its unpredictable" }, { id: "D", text: "Equity analyst have to pay attention on analysing broader economy and also the industry as they affect the performance of the companies analysed" }],
    correct: "D",
    explanation: "The correct answer is D. Equity analyst have to pay attention on analysing broader economy and also the industry as they affect the performance of the companies analysed",
    topic: "NISM RA Practice"
  },
  {
    id: 2004,
    text: "A _____ is potentially obligated to sell an asset at predetermined price.",
    options: [{ id: "A", text: "Call Writer" }, { id: "B", text: "Call Buyer" }, { id: "C", text: "Put Writer" }, { id: "D", text: "Put Buyer" }],
    correct: "A",
    explanation: "The correct answer is A. Call Writer",
    topic: "NISM RA Practice"
  },
  {
    id: 2005,
    text: "As per the SEBI (Research analyst) Regulations 2014, who is not qualified to be registered as a research analyst?",
    options: [{ id: "A", text: "Graduate" }, { id: "B", text: "Post-Graduate" }, { id: "C", text: "Chartered Accountant" }, { id: "D", text: "Company Secretary" }],
    correct: "D",
    explanation: "The correct answer is D. Company Secretary",
    topic: "NISM RA Practice"
  },
  {
    id: 2006,
    text: "The EBITDA of a company is Rs. 275 crores and the EV/EBITDA ratio is 6x. The company has a net debt of Rs 520 crores. Calculate the value of its equity.",
    options: [{ id: "A", text: "Rs. 895 crores" }, { id: "B", text: "Rs. 1275 crores" }, { id: "C", text: "Rs. 960 crores" }, { id: "D", text: "Rs. 1130 crores" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 1130 crores",
    topic: "NISM RA Practice"
  },
  {
    id: 2007,
    text: "Companies which have _____ will be ranked higher on ESG parameters.",
    options: [{ id: "A", text: "Between 30% to 50% of directors as independent directors" }, { id: "B", text: "Less than 30% of his directors as independent directors" }, { id: "C", text: "Over 50% of directors as independent directors" }, { id: "D", text: "No independent directors on their boards" }],
    correct: "C",
    explanation: "The correct answer is C. Over 50% of directors as independent directors",
    topic: "NISM RA Practice"
  },
  {
    id: 2008,
    text: "If there is _____ in the economy, its most likely to aid the government in following expansionary fiscal policy.",
    options: [{ id: "A", text: "Low Fiscal Deficit" }, { id: "B", text: "High Fiscal Deficit" }, { id: "C", text: "Stagflation" }, { id: "D", text: "Hyper inflation" }],
    correct: "A",
    explanation: "The correct answer is A. Low Fiscal Deficit",
    topic: "NISM RA Practice"
  },
  {
    id: 2009,
    text: "Which element provides important inputs on the underlying strength of the trend in technical analysis?",
    options: [{ id: "A", text: "Volume of trading" }, { id: "B", text: "Market Capitalisation" }, { id: "C", text: "Historical Prices" }, { id: "D", text: "Enterprise Value" }],
    correct: "A",
    explanation: "The correct answer is A. Volume of trading",
    topic: "NISM RA Practice"
  },
  {
    id: 2010,
    text: "In which way are the Over-The-Counter (OTC) market transactions settled?",
    options: [{ id: "A", text: "OTC transactions are settled through Stock Exchanges" }, { id: "B", text: "OTC transactions are settled directly between the parties" }, { id: "C", text: "OTC transactions are settled through clearing and settlement corporations" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. OTC transactions are settled directly between the parties",
    topic: "NISM RA Practice"
  },
  {
    id: 2011,
    text: "The Pradhan Mantri Jan Dhan Yojana (2014) was started and is being run by which department?",
    options: [{ id: "A", text: "Department of Financial Services" }, { id: "B", text: "Department of Commerce" }, { id: "C", text: "Department of Revenue" }, { id: "D", text: "Department of Disinvestment" }],
    correct: "A",
    explanation: "The correct answer is A. Department of Financial Services",
    topic: "NISM RA Practice"
  },
  {
    id: 2012,
    text: "The disclosures of actual and potential conflicts of interest should be stated _____ in the research reports by the analysts.",
    options: [{ id: "A", text: "Completely" }, { id: "B", text: "Timely" }, { id: "C", text: "Concisely" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2013,
    text: "Which of the below options is TRUE for an industry which has low competition, few substitutes and low bargaining power of the buyers?",
    options: [{ id: "A", text: "It has strong pricing power and high profit margin" }, { id: "B", text: "It has strong pricing power and low profit margin" }, { id: "C", text: "It has weak pricing power and high profit margin" }, { id: "D", text: "It has weak pricing power and low profit margin" }],
    correct: "A",
    explanation: "The correct answer is A. It has strong pricing power and high profit margin",
    topic: "NISM RA Practice"
  },
  {
    id: 2014,
    text: "The profit before tax of a company is Rs. 200000. The P/E ratio is 2.5 and the current market price of the company's shares is Rs. 200. The number of shares outstanding are 2000. Calculate the approximate tax rate for this company.",
    options: [{ id: "A", text: "20%" }, { id: "B", text: "30%" }, { id: "C", text: "35%" }, { id: "D", text: "40%" }],
    correct: "A",
    explanation: "The correct answer is A. 20%",
    topic: "NISM RA Practice"
  },
  {
    id: 2015,
    text: "The interest of Commodity Linked Debentures is based on the returns of the underlying _____.",
    options: [{ id: "A", text: "Equity asset" }, { id: "B", text: "Farm produce" }, { id: "C", text: "Commodity asset" }, { id: "D", text: "Debt securities" }],
    correct: "C",
    explanation: "The correct answer is C. Commodity asset",
    topic: "NISM RA Practice"
  },
  {
    id: 2016,
    text: "Investments in _____ is considered quiet risky.",
    options: [{ id: "A", text: "Provident Fund" }, { id: "B", text: "Venture Capital Fund" }, { id: "C", text: "Pension Fund" }, { id: "D", text: "Mutual Fund" }],
    correct: "B",
    explanation: "The correct answer is B. Venture Capital Fund",
    topic: "NISM RA Practice"
  },
  {
    id: 2017,
    text: "The current liabilities of a business are Rs. 60000, the inventory is Rs. 27000 and the Current Ratio is 2.5. Calculate the Quick Ratio.",
    options: [{ id: "A", text: "4.74" }, { id: "B", text: "3.18" }, { id: "C", text: "2.75" }, { id: "D", text: "2.05" }],
    correct: "D",
    explanation: "The correct answer is D. 2.05",
    topic: "NISM RA Practice"
  },
  {
    id: 2018,
    text: "What is the reason that even though the prices of a product shoots up, still there is no fall in the demand?",
    options: [{ id: "A", text: "The customers are very brand loyal" }, { id: "B", text: "The customers are addicted to the product" }, { id: "C", text: "Pricing power of the business" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2019,
    text: "Per Capita Income of a country is calculated as _____.",
    options: [{ id: "A", text: "Total population X National Income" }, { id: "B", text: "Total population / National Income" }, { id: "C", text: "National Income X Total population" }, { id: "D", text: "National Income / Total population" }],
    correct: "D",
    explanation: "The correct answer is D. National Income / Total population",
    topic: "NISM RA Practice"
  },
  {
    id: 2020,
    text: "A quick sense of quality of a business can be judged from _____.",
    options: [{ id: "A", text: "Historical financials" }, { id: "B", text: "Future financial projections" }, { id: "C", text: "Environmental care" }, { id: "D", text: "Micro economic factors" }],
    correct: "A",
    explanation: "The correct answer is A. Historical financials",
    topic: "NISM RA Practice"
  },
  {
    id: 2021,
    text: "When is the threat of substitutes very high?",
    options: [{ id: "A", text: "When the substitute offer better quality" }, { id: "B", text: "When the substitute is available at a better price" }, { id: "C", text: "When the substitute offer better ease" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2022,
    text: "Value of Equity is calculated as _____.",
    options: [{ id: "A", text: "Free cash flows to the firm (FCFF) is discounted using the cost of debt" }, { id: "B", text: "Free cash flows for equity (FCFE) is discounted using the cost of debt" }, { id: "C", text: "Free cash flows to the firm (FCFF) is discounted using the cost of equity" }, { id: "D", text: "Free cash flows for equity (FCFE) is discounted using the cost of equity" }],
    correct: "D",
    explanation: "The correct answer is D. Free cash flows for equity (FCFE) is discounted using the cost of equity",
    topic: "NISM RA Practice"
  },
  {
    id: 2023,
    text: "Which of these corporate actions are only book entries and they do not have any economic impact on the share holders?",
    options: [{ id: "A", text: "Stock Consolidation" }, { id: "B", text: "Bonus Issue" }, { id: "C", text: "Stock Split" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2024,
    text: "Reasons of market mispricing and likelihood of correction are which type of parameters of business analysis?",
    options: [{ id: "A", text: "Valuation Parameters" }, { id: "B", text: "Quantitative Parameters" }, { id: "C", text: "Qualitative Parameters" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Valuation Parameters",
    topic: "NISM RA Practice"
  },
  {
    id: 2025,
    text: "What is the market capitalisation of a company if the Return on Equity is 25%, the Net Profit is Rs. 80000, the Book value per share is Rs 100 and the market price per share is Rs. 200.",
    options: [{ id: "A", text: "Rs. 164000" }, { id: "B", text: "Rs. 1640000" }, { id: "C", text: "Rs. 640000" }, { id: "D", text: "Rs. 264000" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 640000",
    topic: "NISM RA Practice"
  },
  {
    id: 2026,
    text: "The sales of M/s. Prima Industries are 200% of EBIT. The Net Profit margin is 30%. Calculate the EBIT % of Net Profit.",
    options: [{ id: "A", text: "200%" }, { id: "B", text: "130%" }, { id: "C", text: "147.66%" }, { id: "D", text: "166.66%" }],
    correct: "D",
    explanation: "The correct answer is D. 166.66%",
    topic: "NISM RA Practice"
  },
  {
    id: 2027,
    text: "Leverage ratio is a part of _____ parameter of business analysis.",
    options: [{ id: "A", text: "Quantitative" }, { id: "B", text: "Qualitative" }],
    correct: "A",
    explanation: "The correct answer is A. Quantitative",
    topic: "NISM RA Practice"
  },
  {
    id: 2028,
    text: "A fund manager SELLS a security to maintain its weight in the portfolio. What does this indicate?",
    options: [{ id: "A", text: "The portfolio was underweight in that security" }, { id: "B", text: "The portfolio was overweight in that security" }],
    correct: "B",
    explanation: "The correct answer is B. The portfolio was overweight in that security",
    topic: "NISM RA Practice"
  },
  {
    id: 2029,
    text: "The gross sales of a business is Rs 750000 and the Net Profit margin is at 20%. Calculate the Equity Capital of this business if the Return on Equity is 30%.",
    options: [{ id: "A", text: "Rs 380000" }, { id: "B", text: "Rs 500000" }, { id: "C", text: "Rs 675000" }, { id: "D", text: "Rs 710000" }],
    correct: "B",
    explanation: "The correct answer is B. Rs 500000",
    topic: "NISM RA Practice"
  },
  {
    id: 2030,
    text: "_____ is/are Unsystematic risk.",
    options: [{ id: "A", text: "credit risk" }, { id: "B", text: "business risk" }, { id: "C", text: "liquidity risk" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2031,
    text: "Price to earnings ratio of a business is 8, price to book value ratio of this business is 4, book value per share is Rs. 12 and outstanding number of shares are 8000, what would be the return on equity of this business?",
    options: [{ id: "A", text: "30%" }, { id: "B", text: "38%" }, { id: "C", text: "50%" }, { id: "D", text: "62%" }],
    correct: "C",
    explanation: "The correct answer is C. 50%",
    topic: "NISM RA Practice"
  },
  {
    id: 2032,
    text: "_____ contains policy measures of the Government which deal with governments' revenues and expenses.",
    options: [{ id: "A", text: "Fiscal Policy" }, { id: "B", text: "Monetary policy" }, { id: "C", text: "Foreign Exchange Policy" }, { id: "D", text: "Annual Budget" }],
    correct: "A",
    explanation: "The correct answer is A. Fiscal Policy",
    topic: "NISM RA Practice"
  },
  {
    id: 2033,
    text: "National income of an economy can be measured through which of the following methods?",
    options: [{ id: "A", text: "Income Method" }, { id: "B", text: "Product Method" }, { id: "C", text: "Expenditure Method" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2034,
    text: "The Non Performing Assets (NPAs) are typically low when _____.",
    options: [{ id: "A", text: "Interest rates are low" }, { id: "B", text: "Interest rates are high" }, { id: "C", text: "Inflation is high" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Interest rates are low",
    topic: "NISM RA Practice"
  },
  {
    id: 2035,
    text: "Market Capitalisation is calculated by _____.",
    options: [{ id: "A", text: "Adding the Market Price of the share to the Number of Outstanding Shares" }, { id: "B", text: "Subtracting the Market Price of the share from the Number of Outstanding Shares" }, { id: "C", text: "Dividing the Market Price of the share with the Number of Outstanding Shares" }, { id: "D", text: "Multiplying the Market Price of the share with the Number of Outstanding Shares" }],
    correct: "D",
    explanation: "The correct answer is D. Multiplying the Market Price of the share with the Number of Outstanding Shares",
    topic: "NISM RA Practice"
  },
  {
    id: 2036,
    text: "Delisting of shares refers to the _____ removal of the shares of a company from being listed on a stock exchange.",
    options: [{ id: "A", text: "Voluntary" }, { id: "B", text: "Permanent" }, { id: "C", text: "Temporary" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Permanent",
    topic: "NISM RA Practice"
  },
  {
    id: 2037,
    text: "Free cash flows for equity (FCFE) is calculated as _____.",
    options: [{ id: "A", text: "Free cash flows to the firm (FCFF) Less Interest plus Net borrowing" }, { id: "B", text: "Free cash flows to the firm (FCFF) plus Interest plus Net borrowing" }, { id: "C", text: "Free cash flows to the firm (FCFF) plus Interest less Net borrowing" }, { id: "D", text: "Free cash flows to the firm (FCFF) less Interest less Net borrowing" }],
    correct: "A",
    explanation: "The correct answer is A. Free cash flows to the firm (FCFF) Less Interest plus Net borrowing",
    topic: "NISM RA Practice"
  },
  {
    id: 2038,
    text: "The Price to Book Value Ratio (P/B) of a company is quiet low. What does it indicate?",
    options: [{ id: "A", text: "The assets are available cheap" }, { id: "B", text: "The assets are expensive" }, { id: "C", text: "P/B Ratio as such gives no indication" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. The assets are available cheap",
    topic: "NISM RA Practice"
  },
  {
    id: 2039,
    text: "In a _____ market, the Price Earnings ratios tend to be low.",
    options: [{ id: "A", text: "Bull" }, { id: "B", text: "Bear" }, { id: "C", text: "Emerging" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Bear",
    topic: "NISM RA Practice"
  },
  {
    id: 2040,
    text: "A study of which of the following factor(s) is done in Macroeconomics?",
    options: [{ id: "A", text: "overall price levels" }, { id: "B", text: "investment rate" }, { id: "C", text: "gross domestic product (GDP)" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2041,
    text: "Growth adjusted Price to Earnings Ratio (PEG Ratio) is calculated as _____.",
    options: [{ id: "A", text: "[Current price of stock / Earnings Per Share] / Growth rate" }, { id: "B", text: "[Current price of stock / Earnings Per Share] X Growth rate" }, { id: "C", text: "[Current price of stock X Earnings Per Share] / Growth rate" }, { id: "D", text: "[Current price of stock X Earnings Per Share] + Growth rate" }],
    correct: "A",
    explanation: "The correct answer is A. [Current price of stock / Earnings Per Share] / Growth rate",
    topic: "NISM RA Practice"
  },
  {
    id: 2042,
    text: "In Boston Consulting Group (BCG) Analysis, the segment in which the business is growing at a fast pace and the company has a large market share is known as _____.",
    options: [{ id: "A", text: "Stars" }, { id: "B", text: "Cash Cows" }, { id: "C", text: "Question Marks" }, { id: "D", text: "Dogs" }],
    correct: "A",
    explanation: "The correct answer is A. Stars",
    topic: "NISM RA Practice"
  },
  {
    id: 2043,
    text: "Fair valuation of an asset can be arrived using _____.",
    options: [{ id: "A", text: "professional judgment" }, { id: "B", text: "knowledge" }, { id: "C", text: "experience" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2044,
    text: "_____ gives summary of assets and liabilities at a point in time.",
    options: [{ id: "A", text: "Profit and loss statement" }, { id: "B", text: "Balance sheet" }, { id: "C", text: "Cash flow statement" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Balance sheet",
    topic: "NISM RA Practice"
  },
  {
    id: 2045,
    text: "A company has a sales of Rs 28000 and from this they have a operating profit of Rs 3900. If the corporate tax is at 30%, calculate the net profit margin of the company. ( There is no interest expense )",
    options: [{ id: "A", text: "9.75%" }, { id: "B", text: "10.80%" }, { id: "C", text: "13.20%" }, { id: "D", text: "16.75%" }],
    correct: "A",
    explanation: "The correct answer is A. 9.75%",
    topic: "NISM RA Practice"
  },
  {
    id: 2046,
    text: "When two companies combine together to form a new company and the previous companies cease to exist - this is called as _____.",
    options: [{ id: "A", text: "Merger" }, { id: "B", text: "Acquisition" }, { id: "C", text: "Consolidation" }, { id: "D", text: "Take Over" }],
    correct: "C",
    explanation: "The correct answer is C. Consolidation",
    topic: "NISM RA Practice"
  },
  {
    id: 2047,
    text: "A company increases the prices of its products yet the demand does not fall. This could be due to _____.",
    options: [{ id: "A", text: "pricing power of the business" }, { id: "B", text: "brand loyalty of the customers" }, { id: "C", text: "addition of the consumers on the company's products" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2048,
    text: "Business is available at what discount to its intrinsic value - This is _____ parameter of business analysis.",
    options: [{ id: "A", text: "Qualitative parameter" }, { id: "B", text: "Quantitative parameter" }, { id: "C", text: "Valuation parameter" }, { id: "D", text: "Futuristic parameter" }],
    correct: "C",
    explanation: "The correct answer is C. Valuation parameter",
    topic: "NISM RA Practice"
  },
  {
    id: 2049,
    text: "Portfolio Investment wrt. to Foreign Investors means _____.",
    options: [{ id: "A", text: "Investment in Financial Markets with management participation" }, { id: "B", text: "Investment in Financial Markets without any management participation" }, { id: "C", text: "Both 1 and 2" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Investment in Financial Markets without any management participation",
    topic: "NISM RA Practice"
  },
  {
    id: 2050,
    text: "Visuals like graphs and charts are more effective than numerical data in a research report - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 2051,
    text: "The PAT of a company is Rs 5,40,000 and the number of outstanding shares are 6000. The current price of the stock is Rs 280. Calculate the P/E Ratio.",
    options: [{ id: "A", text: "280" }, { id: "B", text: "3.11" }, { id: "C", text: "4.53" }, { id: "D", text: "90" }],
    correct: "B",
    explanation: "The correct answer is B. 3.11",
    topic: "NISM RA Practice"
  },
  {
    id: 2052,
    text: "While preparing a research report, which is the key element for an analyst?",
    options: [{ id: "A", text: "The quality of data organisation" }, { id: "B", text: "Way the analyst interprets the data" }, { id: "C", text: "The clarity of communication" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2053,
    text: "Per Capita Income is a true indicator of _____.",
    options: [{ id: "A", text: "National Income of a country" }, { id: "B", text: "Standard of living in a country" }, { id: "C", text: "Imports - Exports of a country" }, { id: "D", text: "Financial performance of a country" }],
    correct: "B",
    explanation: "The correct answer is B. Standard of living in a country",
    topic: "NISM RA Practice"
  },
  {
    id: 2054,
    text: "An industry which has weak buyers bargaining power and low competition will have _____.",
    options: [{ id: "A", text: "strong pricing power and high profit margins" }, { id: "B", text: "strong pricing power and low profit margins" }, { id: "C", text: "weak pricing power and high profit margins" }, { id: "D", text: "weak pricing power and low profit margins" }],
    correct: "A",
    explanation: "The correct answer is A. strong pricing power and high profit margins",
    topic: "NISM RA Practice"
  },
  {
    id: 2055,
    text: "Who can exert a lot of pressure and dictate prices, if there are a large number of sellers with similar products/services?",
    options: [{ id: "A", text: "Consumers" }, { id: "B", text: "Sellers" }, { id: "C", text: "Producers" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Consumers",
    topic: "NISM RA Practice"
  },
  {
    id: 2056,
    text: "As per Securities and Exchange Board of India (Research Analyst) Regulations, 2014, the certificate of registration shall be valid for a period of _____ years from the date of its issue.",
    options: [{ id: "A", text: "three" }, { id: "B", text: "five" }, { id: "C", text: "ten" }, { id: "D", text: "Its valid till it is suspended or cancelled by the Board" }],
    correct: "D",
    explanation: "The correct answer is D. Its valid till it is suspended or cancelled by the Board",
    topic: "NISM RA Practice"
  },
  {
    id: 2057,
    text: "From the given data, calculate the Net Sales. Sales Revenues : Rs 10 Lakhs. Direct Taxes Rs 1 Lakh and Indirect Taxes Rs 2 Lakhs. The sales figure includes both direct and indirect taxes.",
    options: [{ id: "A", text: "Rs 10 Lakhs" }, { id: "B", text: "Rs 9 Lakhs" }, { id: "C", text: "Rs 8 Lakhs" }, { id: "D", text: "Rs 7 Lakhs" }],
    correct: "C",
    explanation: "The correct answer is C. Rs 8 Lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 2058,
    text: "A stock which has a low _____ may be judged as a undervalued or cheap stock.",
    options: [{ id: "A", text: "EPS" }, { id: "B", text: "Current Ratio" }, { id: "C", text: "Beta" }, { id: "D", text: "PE Ratio" }],
    correct: "D",
    explanation: "The correct answer is D. PE Ratio",
    topic: "NISM RA Practice"
  },
  {
    id: 2059,
    text: "In Structure Conduct Performance (SCP) Analysis, while analysing CONDUCT of an industry, analysts will look at several numerical ratios like ROE and ROCE - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 2060,
    text: "The formula for calculating Dividend Payout Ratio is _____.",
    options: [{ id: "A", text: "Dividing the company's dividend per share by earnings per share" }, { id: "B", text: "Dividing the company's total dividend by Net Profit" }, { id: "C", text: "Dividing the company's EPS by total dividend" }, { id: "D", text: "Both 1 and 2" }],
    correct: "D",
    explanation: "The correct answer is D. Both 1 and 2",
    topic: "NISM RA Practice"
  },
  {
    id: 2061,
    text: "Who has to be intimated in exceptional situations where Price Sensitive Information is leaked?",
    options: [{ id: "A", text: "Managing Director" }, { id: "B", text: "Compliance Officer" }, { id: "C", text: "Company Secretary" }, { id: "D", text: "Chairman" }],
    correct: "B",
    explanation: "The correct answer is B. Compliance Officer",
    topic: "NISM RA Practice"
  },
  {
    id: 2062,
    text: "Over the Counter (OTC) market transactions are settled _____.",
    options: [{ id: "A", text: "directly between the counter parties" }, { id: "B", text: "through a Stock or Commodity Exchange" }, { id: "C", text: "through a Clearing Corporation" }, { id: "D", text: "through a Custodian" }],
    correct: "A",
    explanation: "The correct answer is A. directly between the counter parties",
    topic: "NISM RA Practice"
  },
  {
    id: 2063,
    text: "The major difference(s) between a great organisation and an ordinary one is/are _____.",
    options: [{ id: "A", text: "The accounting policies" }, { id: "B", text: "The Quality of Management" }, { id: "C", text: "The Organisation Structure" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. The Quality of Management",
    topic: "NISM RA Practice"
  },
  {
    id: 2064,
    text: "The unique parameter for evaluation of the Banking Sector is its Net Interest Income (NII)/ Net Interest Margin (NIM) - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 2065,
    text: "Business valuation requires a forecast of the cash flows expected in the future. This can be done by _____.",
    options: [{ id: "A", text: "applying the historical growth rate exhibited by company" }, { id: "B", text: "applying the rate estimated by the analysts based on their information and analysis." }, { id: "C", text: "looking at the internal determinants of growth" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2066,
    text: "What is certain and known to the holders of a simple bond ?",
    options: [{ id: "A", text: "Capital Appreciation" }, { id: "B", text: "The timing of cash flows" }, { id: "C", text: "The amount of cash flows" }, { id: "D", text: "Both 2 and 3" }],
    correct: "D",
    explanation: "The correct answer is D. Both 2 and 3",
    topic: "NISM RA Practice"
  },
  {
    id: 2067,
    text: "'Tom' trades are the trades where settlement occurs on _____ day(s)",
    options: [{ id: "A", text: "T+0" }, { id: "B", text: "T+1" }, { id: "C", text: "T+2" }, { id: "D", text: "T+3" }],
    correct: "B",
    explanation: "The correct answer is B. T+1",
    topic: "NISM RA Practice"
  },
  {
    id: 2068,
    text: "Forward contracts are Exchange Traded Contracts - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 2069,
    text: "When companies give new shares to their existing shareholders without any consideration, it is known as _____.",
    options: [{ id: "A", text: "Interim dividend" }, { id: "B", text: "Special dividend" }, { id: "C", text: "Cash dividend" }, { id: "D", text: "Stock dividend" }],
    correct: "D",
    explanation: "The correct answer is D. Stock dividend",
    topic: "NISM RA Practice"
  },
  {
    id: 2070,
    text: "The formula for calculating 'Current Yield' of a bond is _____.",
    options: [{ id: "A", text: "Coupon / face value of the bond" }, { id: "B", text: "Coupon / Current price of the bond" }, { id: "C", text: "Coupon / maturity price of the bond" }, { id: "D", text: "Coupon / Current yield of the bond" }],
    correct: "B",
    explanation: "The correct answer is B. Coupon / Current price of the bond",
    topic: "NISM RA Practice"
  },
  {
    id: 2071,
    text: "The formula for calculating 'Return on Capital Employed' is _____.",
    options: [{ id: "A", text: "PAT / Net-worth" }, { id: "B", text: "PAT / Capital Employed" }, { id: "C", text: "EBIT / Capital Employed" }, { id: "D", text: "EBIT / Net Sales" }],
    correct: "C",
    explanation: "The correct answer is C. EBIT / Capital Employed",
    topic: "NISM RA Practice"
  },
  {
    id: 2072,
    text: "Sometimes, any small change in the industry configuration can trigger significant change in the industry prospects - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 2073,
    text: "In PESTLE Analysis, healthy public finances and a consistent fiscal policy are considered under _____.",
    options: [{ id: "A", text: "Economic Factors" }, { id: "B", text: "Political Factors" }, { id: "C", text: "Technological Factors" }, { id: "D", text: "Socio-Cultural Factors" }],
    correct: "A",
    explanation: "The correct answer is A. Economic Factors",
    topic: "NISM RA Practice"
  },
  {
    id: 2074,
    text: "A bond with face value Rs 1000 has a coupon rate of 7.5%. The expected rate of return is 10%. The value for this bond will be _____.",
    options: [{ id: "A", text: "Greater than facevalue" }, { id: "B", text: "Less than facevalue" }, { id: "C", text: "Equal to facevalue" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Less than facevalue",
    topic: "NISM RA Practice"
  },
  {
    id: 2075,
    text: "The Corporate Action of _____ will lead to change in the per share data (earning per share, book value per share, market price per share etc.)",
    options: [{ id: "A", text: "Stock Split" }, { id: "B", text: "Bonus Issue" }, { id: "C", text: "Stock Consolidation" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2076,
    text: "The unemployment rate is _____ during boom times in the economy.",
    options: [{ id: "A", text: "High" }, { id: "B", text: "Low" }, { id: "C", text: "Nil" }, { id: "D", text: "100%" }],
    correct: "B",
    explanation: "The correct answer is B. Low",
    topic: "NISM RA Practice"
  },
  {
    id: 2077,
    text: "The policy stance usually undertaken during recessions/slow moving economy and when government's spending exceeds its income is known as Contractionary fiscal policy - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 2078,
    text: "What are the qualities of a good research analyst ?",
    options: [{ id: "A", text: "Ability to read and comprehend financial statements and reports" }, { id: "B", text: "Good communication Skills - Written and Verbal" }, { id: "C", text: "Good Excel/spreadsheet and other data analytical tools" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2079,
    text: "When is the threat of substitutes high ?",
    options: [{ id: "A", text: "When the substitute offers better price" }, { id: "B", text: "When the substitute offers better quality" }, { id: "C", text: "When the substitute offers better ease" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2080,
    text: "While investing in shares, which of the below options should you not consider ?",
    options: [{ id: "A", text: "Shares in which the masses are buying" }, { id: "B", text: "Doing a SWOT analysis of the company" }, { id: "C", text: "Looking at the Government regulations affecting the company" }, { id: "D", text: "The competition in the industry" }],
    correct: "A",
    explanation: "The correct answer is A. Shares in which the masses are buying",
    topic: "NISM RA Practice"
  },
  {
    id: 2081,
    text: "Predicting absolutely random events on the basis of what happened in the past or making trends when there exists none - This is known as _____ bias.",
    options: [{ id: "A", text: "Herd mentality" }, { id: "B", text: "Gambler's fallacy" }, { id: "C", text: "Anchoring" }, { id: "D", text: "Projection" }],
    correct: "B",
    explanation: "The correct answer is B. Gambler's fallacy",
    topic: "NISM RA Practice"
  },
  {
    id: 2082,
    text: "To get a quick sense of quality while analyzing business, one must look at _____.",
    options: [{ id: "A", text: "The Macro and Micro economic factors" }, { id: "B", text: "The future financial projections of the business" }, { id: "C", text: "The historical financials of the business" }, { id: "D", text: "The managements future perceptions of the business" }],
    correct: "C",
    explanation: "The correct answer is C. The historical financials of the business",
    topic: "NISM RA Practice"
  },
  {
    id: 2083,
    text: "Which of the below options is not true with respect to Stock Split ?",
    options: [{ id: "A", text: "In a stock split, there is a division of shares into multiple shares" }, { id: "B", text: "There is generally a boost in liquidity after the stock split" }, { id: "C", text: "Stock split is usually done when the price of a stock becomes quiet high" }, { id: "D", text: "Stock Split leads to increase in the wealth of shareholders" }],
    correct: "D",
    explanation: "The correct answer is D. Stock Split leads to increase in the wealth of shareholders",
    topic: "NISM RA Practice"
  },
  {
    id: 2084,
    text: "The operating profit margin of a business is 50% and the operating profit is two times of Net Profit. Calculate the Net Profit margin.",
    options: [{ id: "A", text: "30%" }, { id: "B", text: "25%" }, { id: "C", text: "27.5%" }, { id: "D", text: "18%" }],
    correct: "B",
    explanation: "The correct answer is B. 25%",
    topic: "NISM RA Practice"
  },
  {
    id: 2085,
    text: "An investor bought 800 shares of a company for Rs 48000. The face value of these shares is Rs 5. Calculate the dividend yield on the value invested in these shares if the company declares 200% dividend.",
    options: [{ id: "A", text: "10%" }, { id: "B", text: "12.55%" }, { id: "C", text: "16.67%" }, { id: "D", text: "23.80%" }],
    correct: "C",
    explanation: "The correct answer is C. 16.67%",
    topic: "NISM RA Practice"
  },
  {
    id: 2086,
    text: "Industry rivalry will be high if _____.",
    options: [{ id: "A", text: "Switching cost for customers from one product/service to another is low or nil" }, { id: "B", text: "Every industry participant tries to attract customers with similar strategies – lower prices or longer credits" }, { id: "C", text: "Many companies exist in the business segment" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2087,
    text: "_____ is the authority appointed under the Companies Act to register companies and to ensure that they comply with the provisions of the law.",
    options: [{ id: "A", text: "The Registrar of Companies (ROC)" }, { id: "B", text: "Department of Compliance" }, { id: "C", text: "Commerce Ministry" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. The Registrar of Companies (ROC)",
    topic: "NISM RA Practice"
  },
  {
    id: 2088,
    text: "What was the role of Forward Markets Commission (FMC) which has now been merged with SEBI?",
    options: [{ id: "A", text: "To oversees the futures and forward trading in securities in India" }, { id: "B", text: "To oversees the futures and forward trading in currencies in India" }, { id: "C", text: "To oversees the futures and forward trading in swaps in India" }, { id: "D", text: "To oversees the futures and forward trading in commodities in India" }],
    correct: "D",
    explanation: "The correct answer is D. To oversees the futures and forward trading in commodities in India",
    topic: "NISM RA Practice"
  },
  {
    id: 2089,
    text: "Securities prices go away from their fair values either upside or downside because of the fear and greed of the market participants - State True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 2090,
    text: "The Total Assets of a company are Rs 35000 and the Total Liabilities are Rs 18000. Calculate the Equity to Asset Ratio.",
    options: [{ id: "A", text: "1.51" }, { id: "B", text: "0.80" }, { id: "C", text: "0.48" }, { id: "D", text: "1.94" }],
    correct: "C",
    explanation: "The correct answer is C. 0.48",
    topic: "NISM RA Practice"
  },
  {
    id: 2091,
    text: "When an investor does some investment, he looks for _____.",
    options: [{ id: "A", text: "Getting adequate returns" }, { id: "B", text: "Safety of principal" }, { id: "C", text: "Beating inflation" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 2092,
    text: "Which of these economic factors are very important for an investor to get a comfort level about a country's economic situation ?",
    options: [{ id: "A", text: "Monitory policies of the Central Banker" }, { id: "B", text: "Balance of payment positions and forex reserves" }, { id: "C", text: "Country's dependence on other countries in terms of important natural resources" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  }
];

const mock4Questions: Question[] = [
  {
    id: 3001,
    text: "As per Section 230 of Companies Act, which of the following is TRUE about 'Scheme of Arrangement'?",
    options: [{ id: "A", text: "Scheme of Arrangement is a court monitored settlement process between the company and its creditors" }, { id: "B", text: "Scheme of Arrangement is the settlement of legal succession within the promoter family after the demise of the promoter" }, { id: "C", text: "Scheme of Arrangement is the process of merging the subsidiaries with the holding company" }, { id: "D", text: "Scheme of Arrangement is basically an agreement of co-operation by all the companies in an industry" }],
    correct: "A",
    explanation: "The correct answer is A. Scheme of Arrangement is a court monitored settlement process between the company and its creditors",
    topic: "NISM RA Practice"
  },
  {
    id: 3002,
    text: "The Market Capitalisation of a company is Rs 8,00,000. Its Price to Book value ratio is 10 and the Book Value is Rs. 14. Calculate the Net Worth of the company.",
    options: [{ id: "A", text: "Rs. 40,000" }, { id: "B", text: "Rs. 50,000" }, { id: "C", text: "Rs. 60,000" }, { id: "D", text: "Rs. 80,000" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 80,000",
    topic: "NISM RA Practice"
  },
  {
    id: 3003,
    text: "Who can be a part of committee reviewing salaries of research analyst as per Regulation 17 - Code of conduct for Research Analyst?",
    options: [{ id: "A", text: "Head of research division" }, { id: "B", text: "Head of investment banking division" }, { id: "C", text: "Head of the brokerage division" }, { id: "D", text: "Any one of the above as per the decision of the MD of the company" }],
    correct: "A",
    explanation: "The correct answer is A. Head of research division",
    topic: "NISM RA Practice"
  },
  {
    id: 3004,
    text: "Identify the transaction which will be considered as Capital account transaction?",
    options: [{ id: "A", text: "Amount received by an Indian exporter" }, { id: "B", text: "Interest which is earned on investment in foreign entities" }, { id: "C", text: "Remittances by NRIs abroad" }, { id: "D", text: "None of the above" }],
    correct: "D",
    explanation: "The correct answer is D. None of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3005,
    text: "In which of these situations is Free Cash Flows to the Firm (FCFF) used for valuation?",
    options: [{ id: "A", text: "When the Free Cash Flow for Equity (FCFE) is likely to be negative" }, { id: "B", text: "When the Free Cash Flow for Equity (FCFE) is likely to be positive" }, { id: "C", text: "When the capital structure of the firm is likely to change significantly in the future" }, { id: "D", text: "Both option 1 and 3 above" }],
    correct: "D",
    explanation: "The correct answer is D. Both option 1 and 3 above",
    topic: "NISM RA Practice"
  },
  {
    id: 3006,
    text: "A company has Book Value per share of Rs. 18. Its Market capitalization is of Rs. 50 lakhs and Networth of Rs. 10 lakhs. Calculate the Price to book value ratio of this company.",
    options: [{ id: "A", text: "2.78" }, { id: "B", text: "10" }, { id: "C", text: "5" }, { id: "D", text: "12" }],
    correct: "C",
    explanation: "The correct answer is C. 5",
    topic: "NISM RA Practice"
  },
  {
    id: 3007,
    text: "For ________ industries it is more suitable to use EV/EBITDA over EV/EBIT as a valuation metric.",
    options: [{ id: "A", text: "Start-Ups" }, { id: "B", text: "Matured" }, { id: "C", text: "Labour intensive" }, { id: "D", text: "Capital intensive" }],
    correct: "D",
    explanation: "The correct answer is D. Capital intensive",
    topic: "NISM RA Practice"
  },
  {
    id: 3008,
    text: "________ can be considered as an Entry Barrier to a new entrant in a business.",
    options: [{ id: "A", text: "Complex licensing required" }, { id: "B", text: "Special competence / skills required" }, { id: "C", text: "Capital required" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3009,
    text: "All else held constant, a stock with a relatively low PE is considered as ________ stock.",
    options: [{ id: "A", text: "Over valued / Expensive" }, { id: "B", text: "Under valued / Cheap" }, { id: "C", text: "More volatile" }, { id: "D", text: "Less volatile" }],
    correct: "B",
    explanation: "The correct answer is B. Under valued / Cheap",
    topic: "NISM RA Practice"
  },
  {
    id: 3010,
    text: "As per the SEBI standards of corporate governance, independent directors should constitute at least ________ of the board if the chairman is an executive director.",
    options: [{ id: "A", text: "33%" }, { id: "B", text: "50%" }, { id: "C", text: "65%" }, { id: "D", text: "70%" }],
    correct: "B",
    explanation: "The correct answer is B. 50%",
    topic: "NISM RA Practice"
  },
  {
    id: 3011,
    text: "Which of these is a Current Asset?",
    options: [{ id: "A", text: "Goodwill" }, { id: "B", text: "Inventory" }, { id: "C", text: "Intangible assets under development" }, { id: "D", text: "Plant and Equipment" }],
    correct: "B",
    explanation: "The correct answer is B. Inventory",
    topic: "NISM RA Practice"
  },
  {
    id: 3012,
    text: "When two companies combine together to form a totally new company and the previous companies cease to exist, it is known as ________.",
    options: [{ id: "A", text: "Merger" }, { id: "B", text: "Consolidation" }, { id: "C", text: "Acquisition" }, { id: "D", text: "Takeover" }],
    correct: "B",
    explanation: "The correct answer is B. Consolidation",
    topic: "NISM RA Practice"
  },
  {
    id: 3013,
    text: "Identify which of these is a deeply cyclical industry?",
    options: [{ id: "A", text: "Consumer Durables industry" }, { id: "B", text: "Health Care industry" }, { id: "C", text: "Food and Beverage industry" }, { id: "D", text: "Capital Goods industry" }],
    correct: "D",
    explanation: "The correct answer is D. Capital Goods industry",
    topic: "NISM RA Practice"
  },
  {
    id: 3014,
    text: "The Debt to Equity ratio of an organization is 2 : 1. The debt on the balance sheet is Rs 8,00,000 and the Return on Equity is 25%. Calculate the Net Profit of the company.",
    options: [{ id: "A", text: "Rs 4,00,000" }, { id: "B", text: "Rs 3,50,000" }, { id: "C", text: "Rs 2,00,000" }, { id: "D", text: "Rs 1,00,000" }],
    correct: "D",
    explanation: "The correct answer is D. Rs 1,00,000",
    topic: "NISM RA Practice"
  },
  {
    id: 3015,
    text: "Which of these risks should be discussed in a good research report?",
    options: [{ id: "A", text: "Business Risk" }, { id: "B", text: "Risks in investments" }, { id: "C", text: "Political Risk" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3016,
    text: "If the government of a country changes its expansionary fiscal policy to contractionary fiscal policy, the equity markets are likely to go ________.",
    options: [{ id: "A", text: "Up" }, { id: "B", text: "Down" }, { id: "C", text: "Fiscal policies have no impact on equity markets" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Down",
    topic: "NISM RA Practice"
  },
  {
    id: 3017,
    text: "As per Securities and Exchange Board of India (Prohibition of Insider Trading) Regulations, 2015, deemed to be connected person includes ________.",
    options: [{ id: "A", text: "A holding / Subsidiary company" }, { id: "B", text: "Company under the same management" }, { id: "C", text: "Company under the same group" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3018,
    text: "When the capital inflows are more than the capital outflows, the country will have a ________.",
    options: [{ id: "A", text: "Current Account Surplus" }, { id: "B", text: "Current Account Deficit" }, { id: "C", text: "Capital Account Surplus" }, { id: "D", text: "Capital Account Deficit" }],
    correct: "C",
    explanation: "The correct answer is C. Capital Account Surplus",
    topic: "NISM RA Practice"
  },
  {
    id: 3019,
    text: "Rahul invests Rs. 75000 at the rate of 6% p.a. Calculate the future value of his investments after 10 years.",
    options: [{ id: "A", text: "Rs. 98,540" }, { id: "B", text: "Rs. 1,34,313" }, { id: "C", text: "Rs. 1,12,500" }, { id: "D", text: "Rs. 1,48,650" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 1,34,313",
    topic: "NISM RA Practice"
  },
  {
    id: 3020,
    text: "In BCG matrix, business segments in a fast growing market, but having low market share are known as ________.",
    options: [{ id: "A", text: "Question marks" }, { id: "B", text: "Cash Cows" }, { id: "C", text: "Stars" }, { id: "D", text: "Dogs" }],
    correct: "A",
    explanation: "The correct answer is A. Question marks",
    topic: "NISM RA Practice"
  },
  {
    id: 3021,
    text: "Which institution has to be approached for a Scheme of Arrangement?",
    options: [{ id: "A", text: "Supreme Court" }, { id: "B", text: "State High Court" }, { id: "C", text: "National Company Law Tribunal" }, { id: "D", text: "SEBI" }],
    correct: "C",
    explanation: "The correct answer is C. National Company Law Tribunal",
    topic: "NISM RA Practice"
  },
  {
    id: 3022,
    text: "A share is currently trading at Rs 40.50 with a PE ratio of 13.50. The company has a policy of 70% dividend payout ratio. Calculate the dividend per share.",
    options: [{ id: "A", text: "Rs 3.50" }, { id: "B", text: "Rs 2.10" }, { id: "C", text: "Rs 5" }, { id: "D", text: "Rs 1.60" }],
    correct: "B",
    explanation: "The correct answer is B. Rs 2.10",
    topic: "NISM RA Practice"
  },
  {
    id: 3023,
    text: "What will be the likely Beta of a stock which is more volatile than the market?",
    options: [{ id: "A", text: "Zero" }, { id: "B", text: "Below zero" }, { id: "C", text: "Between zero and one" }, { id: "D", text: "Greater than one" }],
    correct: "D",
    explanation: "The correct answer is D. Greater than one",
    topic: "NISM RA Practice"
  },
  {
    id: 3024,
    text: "In ________ bias, investors look for evidence of some other investors buying specific securities.",
    options: [{ id: "A", text: "Gambler's fallacy" }, { id: "B", text: "Confirmation bias" }, { id: "C", text: "Herd Mentality" }, { id: "D", text: "Anchoring" }],
    correct: "C",
    explanation: "The correct answer is C. Herd Mentality",
    topic: "NISM RA Practice"
  },
  {
    id: 3025,
    text: "What is insider information?",
    options: [{ id: "A", text: "Knowledge about the number of employees working in an organisation" }, { id: "B", text: "Details of all unpublished information about the organisation" }, { id: "C", text: "Its the price sensitive information about the company which is not available to the general public" }, { id: "D", text: "Its the personal intellectual property of the organisation and is not available to outsiders" }],
    correct: "C",
    explanation: "The correct answer is C. Its the price sensitive information about the company which is not available to the general public",
    topic: "NISM RA Practice"
  },
  {
    id: 3026,
    text: "Which of these items is included in an Income Statement?",
    options: [{ id: "A", text: "Depreciation and Amortisation" }, { id: "B", text: "Accounts receivable" }, { id: "C", text: "Long term debt" }, { id: "D", text: "Current assets and Current liabilities" }],
    correct: "A",
    explanation: "The correct answer is A. Depreciation and Amortisation",
    topic: "NISM RA Practice"
  },
  {
    id: 3027,
    text: "Which of these industries is most likely to be negatively affected by a recession in the economy?",
    options: [{ id: "A", text: "Pharmaceutical" }, { id: "B", text: "Airlines" }, { id: "C", text: "Food and Beverage" }, { id: "D", text: "Healthcare" }],
    correct: "B",
    explanation: "The correct answer is B. Airlines",
    topic: "NISM RA Practice"
  },
  {
    id: 3028,
    text: "Which of these items is included in an Income Statement?",
    options: [{ id: "A", text: "Cost of goods sold" }, { id: "B", text: "Fixed Assets" }, { id: "C", text: "Accounts receivables" }, { id: "D", text: "Long term debt" }],
    correct: "A",
    explanation: "The correct answer is A. Cost of goods sold",
    topic: "NISM RA Practice"
  },
  {
    id: 3029,
    text: "Which of these financial instruments do not have a default risk?",
    options: [{ id: "A", text: "Investment Grade Corporate Bonds" }, { id: "B", text: "Equity Shares" }, { id: "C", text: "Foreign Currency Bonds" }, { id: "D", text: "High Yield Corporate Bonds" }],
    correct: "B",
    explanation: "The correct answer is B. Equity Shares",
    topic: "NISM RA Practice"
  },
  {
    id: 3030,
    text: "________ regulates the money market segment of securities market and is also the manager of Indian Government's borrowing program.",
    options: [{ id: "A", text: "Ministry of Finance" }, { id: "B", text: "RBI" }, { id: "C", text: "SEBI" }, { id: "D", text: "Commerce Ministry" }],
    correct: "B",
    explanation: "The correct answer is B. RBI",
    topic: "NISM RA Practice"
  },
  {
    id: 3031,
    text: "________ gives a review of the company's sources and uses of cash over the year.",
    options: [{ id: "A", text: "Income and Expense Statement" }, { id: "B", text: "Cash Flow Statement" }, { id: "C", text: "Working Capital Statement" }, { id: "D", text: "Balance Sheet" }],
    correct: "B",
    explanation: "The correct answer is B. Cash Flow Statement",
    topic: "NISM RA Practice"
  },
  {
    id: 3032,
    text: "Editing a research report includes the following EXCEPT ________.",
    options: [{ id: "A", text: "Checking the financial figures" }, { id: "B", text: "Spelling checks" }, { id: "C", text: "Correction of Grammatical Errors" }, { id: "D", text: "Validation of conclusion" }],
    correct: "D",
    explanation: "The correct answer is D. Validation of conclusion",
    topic: "NISM RA Practice"
  },
  {
    id: 3033,
    text: "Which section of the research report is likely to include the analyst's opinion?",
    options: [{ id: "A", text: "Valuation" }, { id: "B", text: "Industry Analysis" }, { id: "C", text: "Financial Forecasting" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3034,
    text: "A company has 14 million shares, currently trading at Rs 20. The company has assets worth Rs 100 million and liabilities of Rs 30 million. Calculate the Price to Book value ratio.",
    options: [{ id: "A", text: "2.5" }, { id: "B", text: "3" }, { id: "C", text: "4" }, { id: "D", text: "4.8" }],
    correct: "C",
    explanation: "The correct answer is C. 4",
    topic: "NISM RA Practice"
  },
  {
    id: 3035,
    text: "Which committee is responsible for reviewing the financial statements of the company and for nominating the auditors?",
    options: [{ id: "A", text: "Audit committee" }, { id: "B", text: "Nomination committee" }, { id: "C", text: "Remuneration committee" }, { id: "D", text: "Board committee" }],
    correct: "A",
    explanation: "The correct answer is A. Audit committee",
    topic: "NISM RA Practice"
  },
  {
    id: 3036,
    text: "Which of these bonds are issued at a discount?",
    options: [{ id: "A", text: "Junk Bonds" }, { id: "B", text: "Puttable Bonds" }, { id: "C", text: "Convertible Bonds" }, { id: "D", text: "Zero Coupon Bonds" }],
    correct: "D",
    explanation: "The correct answer is D. Zero Coupon Bonds",
    topic: "NISM RA Practice"
  },
  {
    id: 3037,
    text: "As per the rules of SEBI, the chairman of the Remuneration Committee should be ________.",
    options: [{ id: "A", text: "An Independent director" }, { id: "B", text: "An Executive director" }, { id: "C", text: "The Chairman of the Board" }, { id: "D", text: "A Non Executive director" }],
    correct: "A",
    explanation: "The correct answer is A. An Independent director",
    topic: "NISM RA Practice"
  },
  {
    id: 3038,
    text: "Identify the approach to determine the bonus payable to a research analyst and is allowed as per regulation 17 of Code of conduct for research analyst.",
    options: [{ id: "A", text: "Bonus can be determined based on the brokerage revenue generated by dealing in stock they cover" }, { id: "B", text: "Bonus can be determined based on the performance of the stocks they have recommended" }, { id: "C", text: "Bonus can be determined based on the investment banking revenue for transactions recommended by the research analyst" }, { id: "D", text: "Bonus can be determined based on the overall revenue of the brokerage division irrespective of the sector/stocks covered" }],
    correct: "D",
    explanation: "The correct answer is D. Bonus can be determined based on the overall revenue of the brokerage division irrespective of the sector/stocks covered",
    topic: "NISM RA Practice"
  },
  {
    id: 3039,
    text: "The competing technology for digital cameras is ________.",
    options: [{ id: "A", text: "Laptops" }, { id: "B", text: "OTT platforms" }, { id: "C", text: "Smart phones" }, { id: "D", text: "Online shopping" }],
    correct: "C",
    explanation: "The correct answer is C. Smart phones",
    topic: "NISM RA Practice"
  },
  {
    id: 3040,
    text: "What is the meaning of Pricing Power?",
    options: [{ id: "A", text: "It means that the manufacturing costs of the company are low" }, { id: "B", text: "It means the suppliers have high bargaining powers" }, { id: "C", text: "It means that the customers have a high purchasing power" }, { id: "D", text: "It means that the company has the ability to increase the prices of its products without affecting the demand" }],
    correct: "D",
    explanation: "The correct answer is D. It means that the company has the ability to increase the prices of its products without affecting the demand",
    topic: "NISM RA Practice"
  },
  {
    id: 3041,
    text: "On which factor does the earnings for an investor from the business depend upon?",
    options: [{ id: "A", text: "On the performance of the company" }, { id: "B", text: "Inflation" }, { id: "C", text: "Market conditions" }, { id: "D", text: "Interest rate" }],
    correct: "A",
    explanation: "The correct answer is A. On the performance of the company",
    topic: "NISM RA Practice"
  },
  {
    id: 3042,
    text: "The bargaining power of the buyer will be high when ________.",
    options: [{ id: "A", text: "Competitive intensity in the industry is strong" }, { id: "B", text: "Close substitutes of the products exist and switching can be done easily" }, { id: "C", text: "Products are standardized with little differentiation" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3043,
    text: "The EBIT % of a business is 50% with EBIT levels of Rs 200000. The Net Profit margin of this company is 20%. No. of shares outstanding are 20000. The Retention Ratio is 60%. Calculate the Dividend Per Share.",
    options: [{ id: "A", text: "Rs. 3.50" }, { id: "B", text: "Rs. 0.50" }, { id: "C", text: "Rs. 2" }, { id: "D", text: "Rs. 1.60" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 1.60",
    topic: "NISM RA Practice"
  },
  {
    id: 3044,
    text: "The Return on Capital Employed (ROCE) of company M/s. Hightech Industries Ltd. is 8% and the cost of debt is 10%. What will be the most likely Return on Equity (ROE)?",
    options: [{ id: "A", text: "ROE is likely to be below 8%" }, { id: "B", text: "ROE is likely to be above 10%" }, { id: "C", text: "ROE will be 2%" }, { id: "D", text: "ROE will be between 8 to 10%" }],
    correct: "A",
    explanation: "The correct answer is A. ROE is likely to be below 8%",
    topic: "NISM RA Practice"
  },
  {
    id: 3045,
    text: "________ has to be used as a discount rate for calculating the Free Cash Flows to Firm.",
    options: [{ id: "A", text: "Risk Free interest rate" }, { id: "B", text: "RBI reference rate" }, { id: "C", text: "Weighted average cost of capital" }, { id: "D", text: "Cost of debt" }],
    correct: "C",
    explanation: "The correct answer is C. Weighted average cost of capital",
    topic: "NISM RA Practice"
  },
  {
    id: 3046,
    text: "In which method is the national income measured as the aggregate income of individuals in the economy?",
    options: [{ id: "A", text: "Product Method" }, { id: "B", text: "Income Method" }, { id: "C", text: "Expenditure Method" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Income Method",
    topic: "NISM RA Practice"
  },
  {
    id: 3047,
    text: "Identify the action which SEBI is NOT empowered to take?",
    options: [{ id: "A", text: "To appoint directors of Financial Intelligence Unit" }, { id: "B", text: "To suspend an office bearer of a SEBI registered intermediary" }, { id: "C", text: "To suspend trading in a security listed on a stock exchange" }, { id: "D", text: "Impound and retain the proceeds or securities in respect of any transaction which is in violation or prima facie in violation of SEBI regulations" }],
    correct: "A",
    explanation: "The correct answer is A. To appoint directors of Financial Intelligence Unit",
    topic: "NISM RA Practice"
  },
  {
    id: 3048,
    text: "As per the Structure Conduct Performance (SCP) analysis, FMCG is an example of which type of business?",
    options: [{ id: "A", text: "Round the year" }, { id: "B", text: "Seasonal" }, { id: "C", text: "Festive" }, { id: "D", text: "Cyclical" }],
    correct: "A",
    explanation: "The correct answer is A. Round the year",
    topic: "NISM RA Practice"
  },
  {
    id: 3049,
    text: "A company has a Net-worth of Rs. 300000 and a debt of Rs. 200000. The market capitalization is of Rs. 600000 and the ROCE is of 35%. Calculate the Price to Book Value Ratio?",
    options: [{ id: "A", text: "2" }, { id: "B", text: "3.5" }, { id: "C", text: "4" }, { id: "D", text: "5" }],
    correct: "A",
    explanation: "The correct answer is A. 2",
    topic: "NISM RA Practice"
  },
  {
    id: 3050,
    text: "What are the important factor(s) for a research analyst while examining the quality of independent directors?",
    options: [{ id: "A", text: "How many board meetings they are attending?" }, { id: "B", text: "What is their relationship with the promoters?" }, { id: "C", text: "What is their qualification and experience?" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3051,
    text: "Research Analysts, while meeting the management of companies, can seek information which is still confidential and not in public domain - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 3052,
    text: "How is the Free Cash Flows for EQUITY calculated?",
    options: [{ id: "A", text: "Interest payment on equity is subtracted from Free cash flows to the firm and net borrowings are deducted from it" }, { id: "B", text: "Interest payment on debt is added to Free cash flows to the firm and net borrowings are deducted from it" }, { id: "C", text: "Interest payment on debt is subtracted from Free cash flows to the firm and net borrowings are added to it" }, { id: "D", text: "Interest payment on equity is subtracted from Free cash flows to the firm and net borrowings added to it" }],
    correct: "C",
    explanation: "The correct answer is C. Interest payment on debt is subtracted from Free cash flows to the firm and net borrowings are added to it",
    topic: "NISM RA Practice"
  },
  {
    id: 3053,
    text: "A low price to book value indicates that ________.",
    options: [{ id: "A", text: "the assets are expensive" }, { id: "B", text: "the assets are cheap" }, { id: "C", text: "the management is prudent" }, { id: "D", text: "P/B Ratio as such gives no indication" }],
    correct: "B",
    explanation: "The correct answer is B. the assets are cheap",
    topic: "NISM RA Practice"
  },
  {
    id: 3054,
    text: "Price to Earnings ratio is calculated as ________.",
    options: [{ id: "A", text: "Earnings per share (EPS) x Current price of stock" }, { id: "B", text: "Earnings per share (EPS) / Current price of stock" }, { id: "C", text: "Current price of stock / Earnings per share (EPS)" }, { id: "D", text: "Current price of stock X Earnings per share (EPS)" }],
    correct: "C",
    explanation: "The correct answer is C. Current price of stock / Earnings per share (EPS)",
    topic: "NISM RA Practice"
  },
  {
    id: 3055,
    text: "To do good investing, one is required to ________.",
    options: [{ id: "A", text: "Do rigorous research" }, { id: "B", text: "Evaluate alternate investment opportunities" }, { id: "C", text: "Have clear investment goals" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3056,
    text: "Calculate the Enterprise Value of a company with the following data : Number of shares = 100000 shares; EPS = 5; PE Ratio = 14; Debt = Rs. 700000; Cash Equivalents = Rs. 700000.",
    options: [{ id: "A", text: "Rs. 45 lakhs" }, { id: "B", text: "Rs. 70 lakhs" }, { id: "C", text: "Rs. 85 lakhs" }, { id: "D", text: "Rs. 90 lakhs" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 70 lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 3057,
    text: "The process of ________ can involve exchanging debt for equity, extension in terms of payment, reduction of notional debt and reduction of interest rates.",
    options: [{ id: "A", text: "Loan financing" }, { id: "B", text: "Loan restructuring" }, { id: "C", text: "Share swap" }, { id: "D", text: "Mergers" }],
    correct: "B",
    explanation: "The correct answer is B. Loan restructuring",
    topic: "NISM RA Practice"
  },
  {
    id: 3058,
    text: "In a business, Cash Inflows arise from ________ assets, ________ liabilities and ________ stockholders's equity.",
    options: [{ id: "A", text: "increasing, increasing, increasing" }, { id: "B", text: "increasing, decreasing, decreasing" }, { id: "C", text: "decreasing, increasing, increasing" }, { id: "D", text: "decreasing, increasing, decreasing" }],
    correct: "C",
    explanation: "The correct answer is C. decreasing, increasing, increasing",
    topic: "NISM RA Practice"
  },
  {
    id: 3059,
    text: "In a company the total assets are of Rs. 530000 and the total liabilities are of Rs. 410000. Calculate the Asset to Equity Ratio.",
    options: [{ id: "A", text: "3.83" }, { id: "B", text: "7.19" }, { id: "C", text: "4.41" }, { id: "D", text: "5.44" }],
    correct: "C",
    explanation: "The correct answer is C. 4.41",
    topic: "NISM RA Practice"
  },
  {
    id: 3060,
    text: "In Technical Analysis, ________ provides important inputs on the underlying strength of the trend.",
    options: [{ id: "A", text: "enterprise value" }, { id: "B", text: "pivot points" }, { id: "C", text: "volume of trading" }, { id: "D", text: "market capitalisation" }],
    correct: "C",
    explanation: "The correct answer is C. volume of trading",
    topic: "NISM RA Practice"
  },
  {
    id: 3061,
    text: "________ is responsible for regulating the functioning of the Corporate Sector as per the law.",
    options: [{ id: "A", text: "Commerce Ministry" }, { id: "B", text: "Ministry of Finance" }, { id: "C", text: "Ministry of Corporate Affairs" }, { id: "D", text: "RBI" }],
    correct: "C",
    explanation: "The correct answer is C. Ministry of Corporate Affairs",
    topic: "NISM RA Practice"
  },
  {
    id: 3062,
    text: "Which of the following options do investors look for in their investments?",
    options: [{ id: "A", text: "Beat inflation" }, { id: "B", text: "Give adequate returns" }, { id: "C", text: "The principal amount invested should be safe" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3063,
    text: "The EBIT % (Earnings before Income and Tax) of a business is 50% with EBIT levels of Rs 200000. The Net Profit margin of this company is 20%. No. of shares outstanding are 20000. Calculate the Earning per share (EPS).",
    options: [{ id: "A", text: "Rs.2" }, { id: "B", text: "Rs.4" }, { id: "C", text: "Rs.6.50" }, { id: "D", text: "Rs.8" }],
    correct: "B",
    explanation: "The correct answer is B. Rs.4",
    topic: "NISM RA Practice"
  },
  {
    id: 3064,
    text: "Price to earnings ratio (P/E) of a business is 8, Price to book value ratio of this business is 4, Book value per share is Rs. 10 and outstanding number of shares are 10,000. Calculate the Net Profit of this business.",
    options: [{ id: "A", text: "Rs. 50000" }, { id: "B", text: "Rs. 52500" }, { id: "C", text: "Rs. 55000" }, { id: "D", text: "Rs. 57500" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 50000",
    topic: "NISM RA Practice"
  },
  {
    id: 3065,
    text: "Which of these factors are useful for making companies strong and successful?",
    options: [{ id: "A", text: "Ethical management" }, { id: "B", text: "Monopoly/ large market share" }, { id: "C", text: "Presence of great brands" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3066,
    text: "Securities Contract (Regulation) Act 1956 covers which of the following issues?",
    options: [{ id: "A", text: "Corporatization and demutualization of stock exchanges" }, { id: "B", text: "Power to suspend business of recognized stock exchanges" }, { id: "C", text: "Power to prohibit undesirable speculation" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3067,
    text: "The Net Profits of a company are Rs. 650000 and the market capitalisation is Rs. 300000. Calculate the Earning Per Share (EPS).",
    options: [{ id: "A", text: "Rs. 4.61" }, { id: "B", text: "Rs. 0.21" }, { id: "C", text: "Rs. 6.5" }, { id: "D", text: "Data is insufficient for solving this problem" }],
    correct: "D",
    explanation: "The correct answer is D. Data is insufficient for solving this problem",
    topic: "NISM RA Practice"
  },
  {
    id: 3068,
    text: "Which of the following is NOT TRUE about INVESTING?",
    options: [{ id: "A", text: "Risk and return are an integral part of investing" }, { id: "B", text: "Investments in bonds is safer than investing in equities" }, { id: "C", text: "All investments carry risk of erosion of capital" }, { id: "D", text: "All types of investment will result in capital appreciation over a long period of time" }],
    correct: "D",
    explanation: "The correct answer is D. All types of investment will result in capital appreciation over a long period of time",
    topic: "NISM RA Practice"
  },
  {
    id: 3069,
    text: "What is the risk called when a company which had issued bonds goes INSOLVENT and is unable to make the payments of principal and interest?",
    options: [{ id: "A", text: "Market Risk" }, { id: "B", text: "Call Risk" }, { id: "C", text: "Liquidity Risk" }, { id: "D", text: "Credit Risk" }],
    correct: "D",
    explanation: "The correct answer is D. Credit Risk",
    topic: "NISM RA Practice"
  },
  {
    id: 3070,
    text: "What type of risk will be created if FIIs pull out their money from an economy?",
    options: [{ id: "A", text: "Unsystematic risk" }, { id: "B", text: "Systematic risk" }, { id: "C", text: "Credit risk" }, { id: "D", text: "Interest rate risk" }],
    correct: "B",
    explanation: "The correct answer is B. Systematic risk",
    topic: "NISM RA Practice"
  },
  {
    id: 3071,
    text: "________ allow the issuer to redeem the bonds prior to their original maturity date.",
    options: [{ id: "A", text: "Callable Bonds" }, { id: "B", text: "Puttable Bonds" }, { id: "C", text: "Payment in Kind (PIK) Bonds" }, { id: "D", text: "Zero coupon bonds" }],
    correct: "A",
    explanation: "The correct answer is A. Callable Bonds",
    topic: "NISM RA Practice"
  },
  {
    id: 3072,
    text: "________ will suspend the price-value thought from the mind of the customers.",
    options: [{ id: "A", text: "Brand Loyalty" }, { id: "B", text: "Good Service" }, { id: "C", text: "Good Quality Products" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3073,
    text: "Why are yields on Government bonds usually lower than that of Corporate bonds?",
    options: [{ id: "A", text: "The Government bonds carry less market risk than Corporate bonds" }, { id: "B", text: "The Government bonds carry less credit risk than Corporate bonds" }, { id: "C", text: "Government is a Non Profit institution so it offers lower interest rates" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. The Government bonds carry less credit risk than Corporate bonds",
    topic: "NISM RA Practice"
  },
  {
    id: 3074,
    text: "Which of these is excluded from Unfair Trade Practices?",
    options: [{ id: "A", text: "Willful misstatement" }, { id: "B", text: "Mis-selling of units of a mutual fund scheme" }, { id: "C", text: "Active concealment" }, { id: "D", text: "Publicly known information" }],
    correct: "D",
    explanation: "The correct answer is D. Publicly known information",
    topic: "NISM RA Practice"
  },
  {
    id: 3075,
    text: "Good corporate governance does not involve the aspects of honesty and transparency in operations of the business - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 3076,
    text: "Miss. Megha purchases MF units at NAV Rs. 11. After 400 days, she redeems it at NAV Rs. 12.50. What is his compounded annual rate of return?",
    options: [{ id: "A", text: "9.68 percent" }, { id: "B", text: "10.12 percent" }, { id: "C", text: "11.87 percent" }, { id: "D", text: "12.36 percent" }],
    correct: "D",
    explanation: "The correct answer is D. 12.36 percent",
    topic: "NISM RA Practice"
  },
  {
    id: 3077,
    text: "________ are additional shares are given to the shareholders, without any consideration.",
    options: [{ id: "A", text: "Rights issue" }, { id: "B", text: "Cash dividend" }, { id: "C", text: "Stock dividend" }, { id: "D", text: "Interim dividend" }],
    correct: "C",
    explanation: "The correct answer is C. Stock dividend",
    topic: "NISM RA Practice"
  },
  {
    id: 3078,
    text: "Which of the below options is/are considered as Price Sensitive information?",
    options: [{ id: "A", text: "Takeover plans" }, { id: "B", text: "Amalgamation plans" }, { id: "C", text: "Merger plans" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3079,
    text: "Which of the below options is NOT a component of the current account of a country?",
    options: [{ id: "A", text: "Imports" }, { id: "B", text: "Exports" }, { id: "C", text: "Loans" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Loans",
    topic: "NISM RA Practice"
  },
  {
    id: 3080,
    text: "An agent or a dealer who buys and sells shares in a registered stock exchange is known as ________.",
    options: [{ id: "A", text: "Underwriter" }, { id: "B", text: "Share transfer agent" }, { id: "C", text: "Stockbroker" }, { id: "D", text: "Lead merchant banker" }],
    correct: "C",
    explanation: "The correct answer is C. Stockbroker",
    topic: "NISM RA Practice"
  },
  {
    id: 3081,
    text: "Equity is said to available cheap when ________.",
    options: [{ id: "A", text: "equity yields are higher than bond yields" }, { id: "B", text: "equity yields are lower than bond yields" }, { id: "C", text: "the PE ratio of Nifty is above 21" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. equity yields are higher than bond yields",
    topic: "NISM RA Practice"
  },
  {
    id: 3082,
    text: "The general state of an economy is determined by ________.",
    options: [{ id: "A", text: "Domestic Consumption" }, { id: "B", text: "Quality of life" }, { id: "C", text: "Domestic Production" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3083,
    text: "Which of these sections form a part of a company research report?",
    options: [{ id: "A", text: "Company fundamentals" }, { id: "B", text: "Key strengths and key concerns" }, { id: "C", text: "Shareholding pattern" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3084,
    text: "Which of the below mentioned actions is NOT included in the powers of Securities and Exchange Board of India (SEBI)?",
    options: [{ id: "A", text: "To appoint the directors of Financial Intelligence Unit (FIU)" }, { id: "B", text: "Suspend an officer of a SEBI registered Stock Broker" }, { id: "C", text: "Impound and retain the proceeds or securities in respect of any transaction which is in violation of regulations" }, { id: "D", text: "Suspend trading of a listed security on a recognised stock exchange" }],
    correct: "A",
    explanation: "The correct answer is A. To appoint the directors of Financial Intelligence Unit (FIU)",
    topic: "NISM RA Practice"
  },
  {
    id: 3085,
    text: "The main function(s) of Reserve Bank of India is/are ________.",
    options: [{ id: "A", text: "to be the regulator and supervisor of the financial and banking system" }, { id: "B", text: "to be the manager of Foreign Exchange" }, { id: "C", text: "to be the issuer of currency" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 3086,
    text: "A company has declared 60% dividend. The face value of the share is Rs 5 and the dividend payout ratio is 50%. The current market price of the share is Rs. 180. Calculate the Earning Yield.",
    options: [{ id: "A", text: "Consumers' behaviour" }, { id: "B", text: "Competition in the industry" }, { id: "C", text: "Regulatory environment prevalent in the industry" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  }
];

const mock5Questions: Question[] = [
  {
    id: 4001,
    text: "_________ is likely to be included in Other Comprehensive Income.",
    options: [{ id: "A", text: "Mark to market gain in the value of equity investment in a foreign company" }, { id: "B", text: "Mark to market gain on derivative contracts purchased for trading purpose only" }, { id: "C", text: "Gain/(losses) arises on account of translation of financial statement of foreign operations" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Gain/(losses) arises on account of translation of financial statement of foreign operations",
    topic: "NISM RA Practice"
  },
  {
    id: 4002,
    text: "A house property is transferred, without adequate consideration, to the daughter-in-law by father-in-law, and the same is let out. The rent received is taxable in the hands of _________.",
    options: [{ id: "A", text: "Son" }, { id: "B", text: "Mother-in-law" }, { id: "C", text: "Father-in-law" }, { id: "D", text: "Daughter-in-law" }],
    correct: "C",
    explanation: "The correct answer is C. Father-in-law",
    topic: "NISM RA Practice"
  },
  {
    id: 4003,
    text: "The unique parameter for evaluation of the business in hotel sector is _________ and for the retail sector is _________",
    options: [{ id: "A", text: "Net Room Income, Net profit margin" }, { id: "B", text: "Average room tariffs, Foot falls and same store sales" }, { id: "C", text: "Average Revenue Per User, Net profit margin" }, { id: "D", text: "Average room tariffs, Net profit margin" }],
    correct: "A",
    explanation: "The correct answer is A. Net Room Income, Net profit margin",
    topic: "NISM RA Practice"
  },
  {
    id: 4004,
    text: "According to which Act / Regulation are Treasury Bills, Bonds and Shares included in the definition of term ‘securities’?",
    options: [{ id: "A", text: "Securities and Exchange Board of India Act" }, { id: "B", text: "SEBI (Fraudulent and Unfair Trade Practices relating to securities market) regulation" }, { id: "C", text: "SEBI (Prohibition of insider trading) Regulations" }, { id: "D", text: "Securities Contract (Regulation) Act" }],
    correct: "A",
    explanation: "The correct answer is A. Securities and Exchange Board of India Act",
    topic: "NISM RA Practice"
  },
  {
    id: 4005,
    text: "Job of a research analyst involves _________.",
    options: [{ id: "A", text: "Collection of data and its analysis" }, { id: "B", text: "Interacting with companies" }, { id: "C", text: "Interacting with clients" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Collection of data and its analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 4006,
    text: "The Net Profit of a company was Rs 20 crores. The company's equity capital stood at Rs 3,44,81,540. The company has not issued any preference shares. The face value of its shares is Rs 10. Calculate the Earning Per Share (EPS) of the company.",
    options: [{ id: "A", text: "Rs 63.74" }, { id: "B", text: "Rs. 58" }, { id: "C", text: "Rs. 47.22" }, { id: "D", text: "Rs. 79.51" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 58",
    topic: "NISM RA Practice"
  },
  {
    id: 4007,
    text: "Identify the risk which is associated to a falling interest rate scenario which will lead to a decline in cash flow from an investment when it’s principal and interest payments are reinvested at lower interest rates.",
    options: [{ id: "A", text: "Credit Risk" }, { id: "B", text: "Interest Rate Risk" }, { id: "C", text: "Re-Investment Risk" }, { id: "D", text: "Political Risk" }],
    correct: "C",
    explanation: "The correct answer is C. Re-Investment Risk",
    topic: "NISM RA Practice"
  },
  {
    id: 4008,
    text: "What is the cause of high inflation?",
    options: [{ id: "A", text: "Increase in foreign exchange reserves" }, { id: "B", text: "Higher interest rates" }, { id: "C", text: "Strengthening of local currency" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Increase in foreign exchange reserves",
    topic: "NISM RA Practice"
  },
  {
    id: 4009,
    text: "When is the valuation exercise of a company/business carried out?",
    options: [{ id: "A", text: "Accounting, taxation and other regulatory and legal requirements" }, { id: "B", text: "Selling a business as part of investment exercise" }, { id: "C", text: "Buying a business as part of investment exercise" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Accounting, taxation and other regulatory and legal requirements",
    topic: "NISM RA Practice"
  },
  {
    id: 4010,
    text: "_________ is an objective of SEBI regulations.",
    options: [{ id: "A", text: "Prevention of volatility in markets" }, { id: "B", text: "Protecting interest of investors" }, { id: "C", text: "Securing steady returns for the investors" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Protecting interest of investors",
    topic: "NISM RA Practice"
  },
  {
    id: 4011,
    text: "‘Related Party Transactions’ have to disclosed by the company because _________.",
    options: [{ id: "A", text: "The shareholders are assured that related party transactions are done only with related parties and not with un-related parties" }, { id: "B", text: "The shareholders should know if such related party transactions are enriching some promoters or shareholders at the cost of other shareholders" }, { id: "C", text: "The shareholders should be aware that the company can sell its goods and services outside their close network" }, { id: "D", text: "It’s as per SEBI's KYC rules and regulations" }],
    correct: "B",
    explanation: "The correct answer is B. The shareholders should know if such related party transactions are enriching some promoters or shareholders at the cost of other shareholders",
    topic: "NISM RA Practice"
  },
  {
    id: 4012,
    text: "Which instruments are issued by SEBI registered foreign institutional investors to overseas investors who want to invest in Indian stock markets but without registering with SEBI?",
    options: [{ id: "A", text: "Treasury Bills" }, { id: "B", text: "Commercial Papers" }, { id: "C", text: "P-Notes" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. P-Notes",
    topic: "NISM RA Practice"
  },
  {
    id: 4013,
    text: "What is a limitation of depending exclusively on Annual Reports for research purpose?",
    options: [{ id: "A", text: "Annual reports cannot be relied upon as they are prepared by the company management and therefore will present a positive picture about the company" }, { id: "B", text: "As the annual reports are prepared only once in a year, the information provided in it can become obsolete at a given point of time" }, { id: "C", text: "Annual reports cannot be relied upon to get information regarding the governance standard of the company" }, { id: "D", text: "Annual reports do not provide qualitative information on historical performance of the company" }],
    correct: "A",
    explanation: "The correct answer is A. Annual reports cannot be relied upon as they are prepared by the company management and therefore will present a positive picture about the company",
    topic: "NISM RA Practice"
  },
  {
    id: 4014,
    text: "Which research entities should appoint a Compliance Officer?",
    options: [{ id: "A", text: "All types of research entities other than independent analysts should appoint a compliance officer" }, { id: "B", text: "All types of research entities which are body corporate or limited liability partnership firm should appoint a compliance office" }, { id: "C", text: "All types of research analysts including independent analysts should appoint a compliance officer to monitor the compliance process" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. All types of research entities other than independent analysts should appoint a compliance officer",
    topic: "NISM RA Practice"
  },
  {
    id: 4015,
    text: "Code of internal conduct has to be framed by _________.",
    options: [{ id: "A", text: "Self Regulatory Organisations (SRO)" }, { id: "B", text: "Asset Management Companies (AMC)" }, { id: "C", text: "Trustees of mutual funds" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Self Regulatory Organisations (SRO)",
    topic: "NISM RA Practice"
  },
  {
    id: 4016,
    text: "What is the meaning of ‘Final Goods’?",
    options: [{ id: "A", text: "Final Goods are the goods which are used in further production processing" }, { id: "B", text: "Final Goods are the goods which are consumed by economic participants" }, { id: "C", text: "Final Goods are basically raw materials" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Final Goods are the goods which are used in further production processing",
    topic: "NISM RA Practice"
  },
  {
    id: 4017,
    text: "If the price of a equity share is more than the fair value, then the share is considered as _________.",
    options: [{ id: "A", text: "a generator of higher returns" }, { id: "B", text: "fairly priced" }, { id: "C", text: "under priced" }, { id: "D", text: "over priced" }],
    correct: "D",
    explanation: "The correct answer is D. over priced",
    topic: "NISM RA Practice"
  },
  {
    id: 4018,
    text: "As per Regulation 8 of SEBI (Research Analyst) Regulations, any corporate entity wishing to get registered with SEBI as a Research Analyst should have a minimum net worth of _________.",
    options: [{ id: "A", text: "Rs 10 lakhs" }, { id: "B", text: "Rs 20 lakhs" }, { id: "C", text: "Rs 25 lakhs" }, { id: "D", text: "Rs 50 lakhs" }],
    correct: "C",
    explanation: "The correct answer is C. Rs 25 lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 4019,
    text: "According to Securities and Exchange Board of India (Prohibition of Insider Trading) Regulations,2015, a Connected Person includes _________.",
    options: [{ id: "A", text: "An officer of the company" }, { id: "B", text: "An employee of the company" }, { id: "C", text: "A person who has professional or business relationship with the company" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. An officer of the company",
    topic: "NISM RA Practice"
  },
  {
    id: 4020,
    text: "The Risk Free rate is 6% and the Market Risk Premium is 8%. The Beta is 0.70. From this data calculate the Cost of Equity.",
    options: [{ id: "A", text: "11.60%" }, { id: "B", text: "7.40%" }, { id: "C", text: "9.50%" }, { id: "D", text: "13.25%" }],
    correct: "A",
    explanation: "The correct answer is A. 11.60%",
    topic: "NISM RA Practice"
  },
  {
    id: 4021,
    text: "The work of a research analyst can be hampered by _________.",
    options: [{ id: "A", text: "Lots of unnecessary and irrelevant information" }, { id: "B", text: "Contradiction of data from multiple sources" }, { id: "C", text: "Inaccessibility of data" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Lots of unnecessary and irrelevant information",
    topic: "NISM RA Practice"
  },
  {
    id: 4022,
    text: "In _________, the issuers have the right to call the bonds back.",
    options: [{ id: "A", text: "Convertible bonds" }, { id: "B", text: "Callable bonds" }, { id: "C", text: "Puttable bonds" }, { id: "D", text: "Zero coupon bonds" }],
    correct: "C",
    explanation: "The correct answer is C. Puttable bonds",
    topic: "NISM RA Practice"
  },
  {
    id: 4023,
    text: "A Depository Participant (DP) is an agent of _________.",
    options: [{ id: "A", text: "Clearing Corporation" }, { id: "B", text: "Depository" }, { id: "C", text: "SEBI" }, { id: "D", text: "Stock Exchange" }],
    correct: "D",
    explanation: "The correct answer is D. Stock Exchange",
    topic: "NISM RA Practice"
  },
  {
    id: 4024,
    text: "In a particular industry, the four major companies have a total revenue of Rs. 2100 crores and they control 70% of the market. The balance 30% is in the hands of the unorganised sector. With this data, find out the approximate market size of this industry.",
    options: [{ id: "A", text: "Rs. 3000 crores" }, { id: "B", text: "Rs. 2750 crores" }, { id: "C", text: "Rs. 3200 crores" }, { id: "D", text: "Rs. 2800 crores" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 3000 crores",
    topic: "NISM RA Practice"
  },
  {
    id: 4025,
    text: "Which of these factors will be studied by a fundamental research analyst?",
    options: [{ id: "A", text: "History of price movement in the share" }, { id: "B", text: "Trends and patterns in the historical prices" }, { id: "C", text: "Macro economic fundamentals" }, { id: "D", text: "Historical trends in the volume of share trading" }],
    correct: "C",
    explanation: "The correct answer is C. Macro economic fundamentals",
    topic: "NISM RA Practice"
  },
  {
    id: 4026,
    text: "Which of this information can be considered as Insider Information?",
    options: [{ id: "A", text: "A manager mentioning the number of employees of the company who are working from home" }, { id: "B", text: "The Managing Director mentioning about an acquisition proposal not yet disclosed to the public" }, { id: "C", text: "The information that factory is working on additional shifts. This has been announced to the public but not published in the annual report" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. The Managing Director mentioning about an acquisition proposal not yet disclosed to the public",
    topic: "NISM RA Practice"
  },
  {
    id: 4027,
    text: "Identify the possible outcomes from a ‘Scheme of Arrangement’?",
    options: [{ id: "A", text: "The creditors convert their full debt into equity" }, { id: "B", text: "The creditors convert their part debt into equity" }, { id: "C", text: "The existing shareholders surrender their entire equity" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. The creditors convert their full debt into equity",
    topic: "NISM RA Practice"
  },
  {
    id: 4028,
    text: "Additional surveillance measures by stock exchanges is not required for securities on which derivative products are available - State whether True or False ?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 4029,
    text: "Which of the following will be considered as STRENGTH in SWOT analysis?",
    options: [{ id: "A", text: "Large number of patents on products" }, { id: "B", text: "Ease in licensing" }, { id: "C", text: "Reduction in tax rates" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Large number of patents on products",
    topic: "NISM RA Practice"
  },
  {
    id: 4030,
    text: "What can most likely cause an increase in the purchases of premium products over regular cheaper alternatives?",
    options: [{ id: "A", text: "Recession" }, { id: "B", text: "Inflation" }, { id: "C", text: "Increase in income levels" }, { id: "D", text: "Growth in population" }],
    correct: "C",
    explanation: "The correct answer is C. Increase in income levels",
    topic: "NISM RA Practice"
  },
  {
    id: 4031,
    text: "Additional surveillance measures are NOT applicable to which of these securities?",
    options: [{ id: "A", text: "Securities not under Graded surveillance measures" }, { id: "B", text: "Securities which are included in an index" }, { id: "C", text: "Securities on which derivative products are available" }, { id: "D", text: "Large cap companies" }],
    correct: "C",
    explanation: "The correct answer is C. Securities on which derivative products are available",
    topic: "NISM RA Practice"
  },
  {
    id: 4032,
    text: "Identify which condition is most likely to aid the central bank to follow expansionary monetary policy?",
    options: [{ id: "A", text: "High inflation" }, { id: "B", text: "Low inflation" }, { id: "C", text: "High fiscal deficit" }, { id: "D", text: "High digitalisation" }],
    correct: "B",
    explanation: "The correct answer is B. Low inflation",
    topic: "NISM RA Practice"
  },
  {
    id: 4033,
    text: "As per the SEBI standards of corporate governance, independent directors should constitute at least 75% of the board if the chairman is an executive director. State whether True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 4034,
    text: "As per a research analyst, the fair value of a share is significantly lower than its current price. Which of these options will be the most appropriate way to express it in a research report?",
    options: [{ id: "A", text: "Recommendation - Not to consider buying this share as its over valued" }, { id: "B", text: "Recommendation - The investor should sell this share at the earliest" }, { id: "C", text: "Underweight rating is assigned to this stock" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Recommendation - Not to consider buying this share as its over valued",
    topic: "NISM RA Practice"
  },
  {
    id: 4035,
    text: "The views mentioned in a research report should be consistent with the _________.",
    options: [{ id: "A", text: "views of individual research analyst publishing the report" }, { id: "B", text: "views of the research entity chief person" }, { id: "C", text: "views of the research entity" }, { id: "D", text: "views of the compliance team" }],
    correct: "A",
    explanation: "The correct answer is A. views of individual research analyst publishing the report",
    topic: "NISM RA Practice"
  },
  {
    id: 4036,
    text: "What is Passive Investing?",
    options: [{ id: "A", text: "Passive Investing means investing in matured businesses which are not affected by market volatility" }, { id: "B", text: "Passive Investing means buying and holding some good equity shares for the long term" }, { id: "C", text: "Passive Investing means investing in broad set of securities that represent an asset class" }, { id: "D", text: "Passive Investing means investing in alternate asset classes like Real Estate, Bitcoins, Art etc." }],
    correct: "A",
    explanation: "The correct answer is A. Passive Investing means investing in matured businesses which are not affected by market volatility",
    topic: "NISM RA Practice"
  },
  {
    id: 4037,
    text: "The EBITDA % of a business is 60% and the Net Profit is 25% of EBITD",
    options: [{ id: "A", text: "Rs. 7,00,000" }, { id: "B", text: "Rs. 6,50,000" }, { id: "C", text: "Rs. 5,00,000" }, { id: "D", text: "Rs. 8,00,000" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 8,00,000",
    topic: "NISM RA Practice"
  },
  {
    id: 4038,
    text: "In the _________, national income is measured as an aggregated flow of goods and services in the economy from the different sectors: agriculture, industry and services.",
    options: [{ id: "A", text: "Income method" }, { id: "B", text: "Product method" }, { id: "C", text: "Expenditure method" }, { id: "D", text: "Savings method" }],
    correct: "B",
    explanation: "The correct answer is B. Product method",
    topic: "NISM RA Practice"
  },
  {
    id: 4039,
    text: "Which of these can be considered as ‘Threat’ in SWOT analysis of a company?",
    options: [{ id: "A", text: "The patents held by the company are expiring" }, { id: "B", text: "Financial position of the company is very weak" }, { id: "C", text: "No succession planning in the company" }, { id: "D", text: "Pressure on Government to ban the company's products" }],
    correct: "D",
    explanation: "The correct answer is D. Pressure on Government to ban the company's products",
    topic: "NISM RA Practice"
  },
  {
    id: 4040,
    text: "The net profit of a company for the year was Rs 300 crores. It had 4,72,60,223 outstanding equity shares. The current price of the equity share is Rs 718. Find the P/E ratio of the share.",
    options: [{ id: "A", text: "1.31" }, { id: "B", text: "11.31" }, { id: "C", text: "1.131" }, { id: "D", text: "113.1" }],
    correct: "A",
    explanation: "The correct answer is A. 1.31",
    topic: "NISM RA Practice"
  },
  {
    id: 4041,
    text: "Which of these investment most probably has the highest uncertainty in terms of return?",
    options: [{ id: "A", text: "Mutual Fund" }, { id: "B", text: "Pension Fund" }, { id: "C", text: "Venture Capital Fund" }, { id: "D", text: "Provident Fund" }],
    correct: "C",
    explanation: "The correct answer is C. Venture Capital Fund",
    topic: "NISM RA Practice"
  },
  {
    id: 4042,
    text: "_________ gives a review of company's sources and uses of cash over the year.",
    options: [{ id: "A", text: "Balance Sheet" }, { id: "B", text: "Cash Flow Statement" }, { id: "C", text: "Income Statement" }, { id: "D", text: "Working Capital Statement" }],
    correct: "C",
    explanation: "The correct answer is C. Income Statement",
    topic: "NISM RA Practice"
  },
  {
    id: 4043,
    text: "Identify the factor(s) which contribute to economic recovery from recession.",
    options: [{ id: "A", text: "Low interest rates" }, { id: "B", text: "Low inflation" }, { id: "C", text: "Both low interest rates and low inflation" }, { id: "D", text: "Neither low interest rates nor low inflation" }],
    correct: "B",
    explanation: "The correct answer is B. Low inflation",
    topic: "NISM RA Practice"
  },
  {
    id: 4044,
    text: "_________ may generate both capital appreciation and also recurring income.",
    options: [{ id: "A", text: "Bonds" }, { id: "B", text: "Gold" }, { id: "C", text: "Equities" }, { id: "D", text: "Both Bonds and Equities" }],
    correct: "E",
    explanation: "The correct answer is E. ",
    topic: "NISM RA Practice"
  },
  {
    id: 4045,
    text: "Which department of Ministry of Finance administers policies relating to pension reforms, life and general insurance, public sector banks etc?",
    options: [{ id: "A", text: "Department of Expenditure" }, { id: "B", text: "Department of Financial Services" }, { id: "C", text: "Department of Revenue" }, { id: "D", text: "Department of Economic Affairs" }],
    correct: "D",
    explanation: "The correct answer is D. Department of Economic Affairs",
    topic: "NISM RA Practice"
  },
  {
    id: 4046,
    text: "Which factors usually have the most influence in the movement of commodity prices in the near term?",
    options: [{ id: "A", text: "Secular trends" }, { id: "B", text: "Inventory Cycle" }, { id: "C", text: "Economic Cycle" }, { id: "D", text: "Monetary Policy" }],
    correct: "B",
    explanation: "The correct answer is B. Inventory Cycle",
    topic: "NISM RA Practice"
  },
  {
    id: 4047,
    text: "Which of these can lead to failure of a research report?",
    options: [{ id: "A", text: "Complicated language" }, { id: "B", text: "Inconsistent views" }, { id: "C", text: "Unnecessary details" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Complicated language",
    topic: "NISM RA Practice"
  },
  {
    id: 4048,
    text: "Any change in the Securities Transaction Tax will have an affect on which of these industries?",
    options: [{ id: "A", text: "Defense supply industry" }, { id: "B", text: "Pharma industry" }, { id: "C", text: "Security manpower suppliers" }, { id: "D", text: "Stock brokerage firms" }],
    correct: "D",
    explanation: "The correct answer is D. Stock brokerage firms",
    topic: "NISM RA Practice"
  },
  {
    id: 4049,
    text: "The paid up capital of a company is Rs. 20 lakhs and the face value is Rs. 10. The Earning Per Share is Rs. 5 and the Book value per share is Rs 25. Calculate the Return on Capital employed?",
    options: [{ id: "A", text: "5%" }, { id: "B", text: "20%" }, { id: "C", text: "15%" }, { id: "D", text: "Data insufficient" }],
    correct: "B",
    explanation: "The correct answer is B. 20%",
    topic: "NISM RA Practice"
  },
  {
    id: 4050,
    text: "_________ risks are factored in Beta calculations.",
    options: [{ id: "A", text: "Credit Risk" }, { id: "B", text: "Liquidity Risk" }, { id: "C", text: "Market Risks" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Market Risks",
    topic: "NISM RA Practice"
  },
  {
    id: 4051,
    text: "_________ is an unique parameter for evaluation of banks.",
    options: [{ id: "A", text: "Foot falls in the bank branches" }, { id: "B", text: "Net Interest Margin" }, { id: "C", text: "Its promoter group" }, { id: "D", text: "The history of profits / losses" }],
    correct: "B",
    explanation: "The correct answer is B. Net Interest Margin",
    topic: "NISM RA Practice"
  },
  {
    id: 4052,
    text: "Which of these can be considered as STRENGTH in SWOT analysis?",
    options: [{ id: "A", text: "Strong financial position of the company" }, { id: "B", text: "Booming economy" }, { id: "C", text: "Low interest rates" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Strong financial position of the company",
    topic: "NISM RA Practice"
  },
  {
    id: 4053,
    text: "The EV/EBIT ratio in an industry is 10.0X. A company from the in industry reported an EBIT of Rs 500 crores. The company has a net debt of Rs 800 crores. What is the value of the company's equity?",
    options: [{ id: "A", text: "Rs. 1300 crores" }, { id: "B", text: "Rs. 5800 crores" }, { id: "C", text: "Rs. 4200 crores" }, { id: "D", text: "Rs. 2700 crores" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 4200 crores",
    topic: "NISM RA Practice"
  },
  {
    id: 4054,
    text: "Which of these will be considered as an Entry Barrier in an industry?",
    options: [{ id: "A", text: "Strong Brands and strong distribution network" }, { id: "B", text: "Lots of licensing required in the business" }, { id: "C", text: "Huge investments" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Strong Brands and strong distribution network",
    topic: "NISM RA Practice"
  },
  {
    id: 4055,
    text: "If imports are more than exports, then country will have a _________",
    options: [{ id: "A", text: "current account deficit" }, { id: "B", text: "current account surplus" }, { id: "C", text: "capital account deficit" }, { id: "D", text: "capital account surplus" }],
    correct: "A",
    explanation: "The correct answer is A. current account deficit",
    topic: "NISM RA Practice"
  },
  {
    id: 4056,
    text: "What is ‘KEY MAN RISK’?",
    options: [{ id: "A", text: "Its the risk of conflict between two key persons in an organization for eg. CEO and Chairman" }, { id: "B", text: "Its the risk of dependency on a key individual for business operations" }, { id: "C", text: "It is the risk of the security personnel not performing their duties" }, { id: "D", text: "Its the risk of key responsibilities given to individuals rather than a group" }],
    correct: "A",
    explanation: "The correct answer is A. Its the risk of conflict between two key persons in an organization for eg. CEO and Chairman",
    topic: "NISM RA Practice"
  },
  {
    id: 4057,
    text: "Which of these is true with respect to Regulation 16 of the Code of Conduct for Research Analysts?",
    options: [{ id: "A", text: "Research analyst shall not deal or trade in securities that they recommends within thirty days before the publication of a research report" }, { id: "B", text: "Research analyst shall not deal or trade in securities that they recommends within sixty days before the publication of a research report" }, { id: "C", text: "Research analyst shall not deal or trade in securities that they recommends within seven days before the publication of a research report" }, { id: "D", text: "Research analyst shall not deal or trade in securities that they recommends within fortyfive days before the publication of a research report" }],
    correct: "A",
    explanation: "The correct answer is A. Research analyst shall not deal or trade in securities that they recommends within thirty days before the publication of a research report",
    topic: "NISM RA Practice"
  },
  {
    id: 4058,
    text: "Which of these is a good source of information for investment analysis?",
    options: [{ id: "A", text: "Movement of stock prices for the last 3 years" }, { id: "B", text: "Research Report from Credit Rating Companies" }, { id: "C", text: "Media reports of the company" }, { id: "D", text: "News about the company in social media" }],
    correct: "B",
    explanation: "The correct answer is B. Research Report from Credit Rating Companies",
    topic: "NISM RA Practice"
  },
  {
    id: 4059,
    text: "In the Pioneering Stage of a business life cycle, _________.",
    options: [{ id: "A", text: "the business get many customers as the business becomes viable" }, { id: "B", text: "the business becomes very large and captures a good market share" }, { id: "C", text: "the business threats from new technologies" }, { id: "D", text: "the business concept is still being proven or just been proven" }],
    correct: "D",
    explanation: "The correct answer is D. the business concept is still being proven or just been proven",
    topic: "NISM RA Practice"
  },
  {
    id: 4060,
    text: "_________ refers to the possibility that a company will be unable to honour its debt obligations.",
    options: [{ id: "A", text: "Market Risk" }, { id: "B", text: "Liquidity Risk" }, { id: "C", text: "Business Risk" }, { id: "D", text: "Credit Risk" }],
    correct: "C",
    explanation: "The correct answer is C. Business Risk",
    topic: "NISM RA Practice"
  },
  {
    id: 4061,
    text: "Which model explains the analysis of industries through industry structure, its conduct and performance?",
    options: [{ id: "A", text: "Boston Consulting Group (BCG) Analysis" }, { id: "B", text: "Structure Conduct Performance (SCP) Analysis" }, { id: "C", text: "Porter's five force model" }, { id: "D", text: "PESTLE analysis" }],
    correct: "B",
    explanation: "The correct answer is B. Structure Conduct Performance (SCP) Analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 4062,
    text: "In which bias does an investor feels that what he owns is the most valuable than everything else?",
    options: [{ id: "A", text: "Winner’s curse" }, { id: "B", text: "Anchoring" }, { id: "C", text: "Gambler’s fallacy" }, { id: "D", text: "Ownership bias" }],
    correct: "D",
    explanation: "The correct answer is D. Ownership bias",
    topic: "NISM RA Practice"
  },
  {
    id: 4063,
    text: "Usually, when is the valuation of business / assets etc. done?",
    options: [{ id: "A", text: "When a company is buying a business as part of investment exercise" }, { id: "B", text: "When a company is selling a business as part of disinvestment exercise" }, { id: "C", text: "For Accounting, taxation and other regulatory and legal requirements" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. When a company is buying a business as part of investment exercise",
    topic: "NISM RA Practice"
  },
  {
    id: 4064,
    text: "_________ is the right ratio which measures the effectiveness of management in generating returns to common share holders with its available assets.",
    options: [{ id: "A", text: "Return on Assets" }, { id: "B", text: "Return on Equity" }, { id: "C", text: "PE ratio" }, { id: "D", text: "Current Ratio" }],
    correct: "B",
    explanation: "The correct answer is B. Return on Equity",
    topic: "NISM RA Practice"
  },
  {
    id: 4065,
    text: "An industry will be very attractive to invest in, if it has _________.",
    options: [{ id: "A", text: "Few substitutes" }, { id: "B", text: "Weak suppliers' bargaining power" }, { id: "C", text: "High barriers to entry" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Few substitutes",
    topic: "NISM RA Practice"
  },
  {
    id: 4066,
    text: "Study of microeconomics involve _________.",
    options: [{ id: "A", text: "Study of behavior of individuals in an economy" }, { id: "B", text: "Study of firms and households" }, { id: "C", text: "Study of general state of economy" }, { id: "D", text: "Both 1 and 2" }],
    correct: "B",
    explanation: "The correct answer is B. Study of firms and households",
    topic: "NISM RA Practice"
  },
  {
    id: 4067,
    text: "Companies consider consolidating their shares if prices of their shares in the secondary market are seen to be _________.",
    options: [{ id: "A", text: "very high" }, { id: "B", text: "very low" }, { id: "C", text: "very flat" }, { id: "D", text: "very volatile" }],
    correct: "B",
    explanation: "The correct answer is B. very low",
    topic: "NISM RA Practice"
  },
  {
    id: 4068,
    text: "Which of the following is NOT included in fundamental analysis?",
    options: [{ id: "A", text: "Investors behaviour analysis" }, { id: "B", text: "Company analysis" }, { id: "C", text: "Economic analysis" }, { id: "D", text: "Industry analysis" }],
    correct: "A",
    explanation: "The correct answer is A. Investors behaviour analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 4069,
    text: "Which of these is / are Unsystematic Risks?",
    options: [{ id: "A", text: "Business risk" }, { id: "B", text: "Liquidity risks" }, { id: "C", text: "Credit risk" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Business risk",
    topic: "NISM RA Practice"
  },
  {
    id: 4070,
    text: "The Debt to Equity Ratio of a company is 2 : 1. The total size of its Balance Sheet is Rs. 51,00,000. Calculate the Debt of the company.",
    options: [{ id: "A", text: "Rs. 4100000" }, { id: "B", text: "Rs. 3800000" }, { id: "C", text: "Rs. 3400000" }, { id: "D", text: "Rs. 2900000" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 3400000",
    topic: "NISM RA Practice"
  },
  {
    id: 4071,
    text: "The market price of a share is Rs. 432 and the PE ratio is 18. The dividend payout ratio is 60%. Calculate the dividend per share for this company.",
    options: [{ id: "A", text: "Rs. 14.40" }, { id: "B", text: "Rs. 9.60" }, { id: "C", text: "Rs. 8.10" }, { id: "D", text: "Rs. 16.30" }],
    correct: "A",
    explanation: "The correct answer is A. Rs. 14.40",
    topic: "NISM RA Practice"
  },
  {
    id: 4072,
    text: "_________ is an act of purchase or sale of an asset in the expectation of a gain from changes in the price of that asset over a short period of time.",
    options: [{ id: "A", text: "Arbitrage" }, { id: "B", text: "Speculation" }, { id: "C", text: "Hedging" }, { id: "D", text: "Investing" }],
    correct: "B",
    explanation: "The correct answer is B. Speculation",
    topic: "NISM RA Practice"
  },
  {
    id: 4073,
    text: "Book value per share of a company is calculated as _________.",
    options: [{ id: "A", text: "Debt + Equity of the company" }, { id: "B", text: "Equity plus Reserves of the company" }, { id: "C", text: "Net Worth of the Company / Number of Outstanding Shares" }, { id: "D", text: "Net Profit / Equity" }],
    correct: "C",
    explanation: "The correct answer is C. Net Worth of the Company / Number of Outstanding Shares",
    topic: "NISM RA Practice"
  },
  {
    id: 4074,
    text: "XYZ Company has a Sales revenue of Rs 500000 which is inclusive of Indirect Taxes of Rs 20000 and Direct taxes of Rs 20000. What are the Net sales of XYZ Company?",
    options: [{ id: "A", text: "Rs. 4,60,000" }, { id: "B", text: "Rs. 4,80,000" }, { id: "C", text: "Rs. 5,40,000" }, { id: "D", text: "Rs. 5,20,000" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 4,80,000",
    topic: "NISM RA Practice"
  },
  {
    id: 4075,
    text: "What is the advantage of the ‘CHECKLIST’ approach to investing?",
    options: [{ id: "A", text: "There are less chances of overlooking data" }, { id: "B", text: "It ensures a disciplined approach" }, { id: "C", text: "It leaves a decision-making trail that can be modified and corrected with time." }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. There are less chances of overlooking data",
    topic: "NISM RA Practice"
  },
  {
    id: 4076,
    text: "The role of an Research Analyst is to _________.",
    options: [{ id: "A", text: "Study companies and industries, analyze raw data, and make forecasts" }, { id: "B", text: "Give recommendations about whether to buy, hold or sell securities." }, { id: "C", text: "Both 1 and 2" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Give recommendations about whether to buy, hold or sell securities.",
    topic: "NISM RA Practice"
  },
  {
    id: 4077,
    text: "_________ is NOT a valuation parameter for business analysis.",
    options: [{ id: "A", text: "P/E ratio" }, { id: "B", text: "P/BV ratio" }, { id: "C", text: "The demand and supply of the companies shares in the stock market" }, { id: "D", text: "Intrinsic value" }],
    correct: "C",
    explanation: "The correct answer is C. The demand and supply of the companies shares in the stock market",
    topic: "NISM RA Practice"
  },
  {
    id: 4078,
    text: "A job of a Research Analyst involves doing which of the following ?",
    options: [{ id: "A", text: "Collection of data and its analysis" }, { id: "B", text: "Interacting with clients" }, { id: "C", text: "Interacting with companies" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Collection of data and its analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 4079,
    text: "_________ is NOT considered as a political factor.",
    options: [{ id: "A", text: "Communal tensions and violence" }, { id: "B", text: "Bureaucracy" }, { id: "C", text: "Minimal corruption" }, { id: "D", text: "Balance of Payment position" }],
    correct: "B",
    explanation: "The correct answer is B. Bureaucracy",
    topic: "NISM RA Practice"
  },
  {
    id: 4080,
    text: "Which of these is a key parameter while analyzing the Telecom Sector?",
    options: [{ id: "A", text: "Weighted average cost of capital (WACC)" }, { id: "B", text: "Internal Rate of Return (IRR)" }, { id: "C", text: "Average Revenue Per Unit (ARPU)" }, { id: "D", text: "Monetary Policy by the RBI" }],
    correct: "A",
    explanation: "The correct answer is A. Weighted average cost of capital (WACC)",
    topic: "NISM RA Practice"
  },
  {
    id: 4081,
    text: "Which is the nodal agency of the Central Government to formulate and monitor India's macroeconomic policies, covering monetary and fiscal policy as well as the functioning of the Capital Market including stock exchanges?",
    options: [{ id: "A", text: "Department of Revenue" }, { id: "B", text: "Department of Economic Affairs" }, { id: "C", text: "Department of Expenditure" }, { id: "D", text: "Department of Financial Services" }],
    correct: "D",
    explanation: "The correct answer is D. Department of Financial Services",
    topic: "NISM RA Practice"
  },
  {
    id: 4082,
    text: "Which of the following measures the ability of the company to satisfy its short term obligations as and when they come due?",
    options: [{ id: "A", text: "Current Ratio" }, { id: "B", text: "High ROE (Return on Equity)" }, { id: "C", text: "Inventory Turnover Ratio" }, { id: "D", text: "High ROCE (Return on Capital Employed)" }],
    correct: "C",
    explanation: "The correct answer is C. Inventory Turnover Ratio",
    topic: "NISM RA Practice"
  },
  {
    id: 4083,
    text: "When the intrinsic value of a stock is greater than its market price, it can be reasonably concluded that _________.",
    options: [{ id: "A", text: "The stock is over priced" }, { id: "B", text: "The stock is under priced" }, { id: "C", text: "The stock is perfectly priced" }, { id: "D", text: "The stock is quiet volatile" }],
    correct: "B",
    explanation: "The correct answer is B. The stock is under priced",
    topic: "NISM RA Practice"
  },
  {
    id: 4084,
    text: "A company has a paid up capital of Rs. 20,000.00 and the face value of its shares is Rs. 10. The profit before dividend is Rs.18,000.00. The dividend per share is Rs. 6 and the book value per share is Rs. 15. Calculate the Return on Equity.",
    options: [{ id: "A", text: "15%" }, { id: "B", text: "20%" }, { id: "C", text: "22.5%" }, { id: "D", text: "Insufficient data" }],
    correct: "B",
    explanation: "The correct answer is B. 20%",
    topic: "NISM RA Practice"
  },
  {
    id: 4085,
    text: "Identify the correct statement with respect to the ‘Face Value’ of a share -",
    options: [{ id: "A", text: "Face value depends on the market price of the share" }, { id: "B", text: "Dividends are not declared as a percentage to the face value of the share." }, { id: "C", text: "A Company can have various face value or its shares" }, { id: "D", text: "Face value of company's shares would increase in case of share split" }],
    correct: "D",
    explanation: "The correct answer is D. Face value of company's shares would increase in case of share split",
    topic: "NISM RA Practice"
  },
  {
    id: 4086,
    text: "SEBI (Research Analyst) Regulations 8 states that - A research analyst who is body Corporate shall have a networth of not less than _________.",
    options: [{ id: "A", text: "One lakh rupees" }, { id: "B", text: "Ten lakh rupees" }, { id: "C", text: "Twenty five lakh rupees" }, { id: "D", text: "Fifty lakh rupees" }],
    correct: "C",
    explanation: "The correct answer is C. Twenty five lakh rupees",
    topic: "NISM RA Practice"
  },
  {
    id: 4087,
    text: "In a company the total assets are of Rs. 70000 and the total liabilities are of Rs. 50000. Calculate the Asset to Equity Ratio.",
    options: [{ id: "A", text: "3.5" }, { id: "B", text: "2.75" }, { id: "C", text: "1.4" }, { id: "D", text: "1.7" }],
    correct: "A",
    explanation: "The correct answer is A. 3.5",
    topic: "NISM RA Practice"
  },
  {
    id: 4088,
    text: "_________ has mandated that listed companies shall declare dividends in rupees terms on per share basis.",
    options: [{ id: "A", text: "Ministry of Finance" }, { id: "B", text: "RBI" }, { id: "C", text: "SEBI" }, { id: "D", text: "Stock Exchanges" }],
    correct: "C",
    explanation: "The correct answer is C. SEBI",
    topic: "NISM RA Practice"
  }
];

const mock6Questions: Question[] = [
  {
    id: 5001,
    text: "Identify the industry which will fall under the 'Defensive' industry category?",
    options: [{ id: "A", text: "Tourism" }, { id: "B", text: "Processed Foods" }, { id: "C", text: "Media and information" }, { id: "D", text: "Defense Equipment" }],
    correct: "B",
    explanation: "The correct answer is B. Processed Foods",
    topic: "NISM RA Practice"
  },
  {
    id: 5002,
    text: "The face value of a company’s shares is Rs. 5 and it has paid a dividend of 15%. The dividend payout ratio is 100% and the current book value is Rs. 80. Calculate the Earnings Yield.",
    options: [{ id: "A", text: "10%" }, { id: "B", text: "7.5%" }, { id: "C", text: "2%" }, { id: "D", text: "Insufficient data - Cannot be calculated" }],
    correct: "D",
    explanation: "The correct answer is D. Insufficient data - Cannot be calculated",
    topic: "NISM RA Practice"
  },
  {
    id: 5003,
    text: "Cost of equity is 11% and the cost of debt is 8%. The weight of equity is 60%. Calculate the weighted average cost of capital using this data.",
    options: [{ id: "A", text: "8.9%" }, { id: "B", text: "10.7%" }, { id: "C", text: "9.8%" }, { id: "D", text: "10.1%" }],
    correct: "C",
    explanation: "The correct answer is C. 9.8%",
    topic: "NISM RA Practice"
  },
  {
    id: 5004,
    text: "In India, excise duty is levied on ________.",
    options: [{ id: "A", text: "Alcoholic beverages" }, { id: "B", text: "Plastic products" }, { id: "C", text: "Detergents" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Alcoholic beverages",
    topic: "NISM RA Practice"
  },
  {
    id: 5005,
    text: "Increased medical insurance cover will be considered as ________ for the Healthcare industry in SWOT analysis.",
    options: [{ id: "A", text: "Strength" }, { id: "B", text: "Weakness" }, { id: "C", text: "Opportunity" }, { id: "D", text: "Threats" }],
    correct: "C",
    explanation: "The correct answer is C. Opportunity",
    topic: "NISM RA Practice"
  },
  {
    id: 5006,
    text: "As per the data collected by a research analyst, the indicators are showing that prices of an equity share could go down. However, the research analyst has a very strong intuition that the share prices could go up. What should the analyst recommend to his clients?",
    options: [{ id: "A", text: "Intuitions usually come true and the analyst should recommend a buy or hold rating" }, { id: "B", text: "As the analyst is in two minds, he should not recommend anything on that equity share" }, { id: "C", text: "The analyst can give two recommendations - one based on intuition and other on indicators" }, { id: "D", text: "The analyst should recommend a sell rating on that equity share as this is what the data and indicators are pointing to" }],
    correct: "D",
    explanation: "The correct answer is D. The analyst should recommend a sell rating on that equity share as this is what the data and indicators are pointing to",
    topic: "NISM RA Practice"
  },
  {
    id: 5007,
    text: "For plain vanilla fixed rate bonds, ________ are certain and known to the bond investors.",
    options: [{ id: "A", text: "The Capital Appreciation" }, { id: "B", text: "The amount of cash flows" }, { id: "C", text: "The timing of cash flows" }, { id: "D", text: "All A, B and C" }],
    correct: "D",
    explanation: "The correct answer is D. All A, B and C",
    topic: "NISM RA Practice"
  },
  {
    id: 5008,
    text: "The Total Assets of a company are Rs. 100000 and the Total Liabilities are Rs. 74000. Calculate the Equity to Asset Ratio.",
    options: [{ id: "A", text: "0.26" }, { id: "B", text: "3.41" }, { id: "C", text: "0.74" }, { id: "D", text: "1" }],
    correct: "A",
    explanation: "The correct answer is A. 0.26",
    topic: "NISM RA Practice"
  },
  {
    id: 5009,
    text: "When a research analyst gives an 'Accumulate' rating, it's akin to a BUY rating.",
    options: [{ id: "A", text: "Accumulate" }, { id: "B", text: "Outperform" }, { id: "C", text: "Hold" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Accumulate",
    topic: "NISM RA Practice"
  },
  {
    id: 5010,
    text: "The EV/EBITDA ratio of a company is 4. The company has reported an EBITDA of Rs. 180 crores. What is the value of equity if the net debt of the company is Rs. 310 crores.",
    options: [{ id: "A", text: "Rs. 310 crores" }, { id: "B", text: "Rs. 410 crores" }, { id: "C", text: "Rs. 180 crores" }, { id: "D", text: "Rs. 490 crores" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 410 crores",
    topic: "NISM RA Practice"
  },
  {
    id: 5011,
    text: "________ policy stance is usually undertaken during recessions/slow moving economy.",
    options: [{ id: "A", text: "Expansionary fiscal policy" }, { id: "B", text: "Contractionary fiscal policy" }, { id: "C", text: "Neutral fiscal policy" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Expansionary fiscal policy",
    topic: "NISM RA Practice"
  },
  {
    id: 5012,
    text: "Securities and Exchange Board of India (Research Analyst) Regulations, 2014 are applicable to Fund Managers of Alternative Investment Funds - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5013,
    text: "Which of the following is considered as an economic factor in PESTLE analysis?",
    options: [{ id: "A", text: "Monetary policies of the RBI" }, { id: "B", text: "Country's dependence on other countries in terms of important natural resources" }, { id: "C", text: "Foreign exchange reserves" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5014,
    text: "The certificate of registration granted to a Research Analyst under regulation 9 is valid for five years - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5015,
    text: "In which analysis the performance, the structure and the conduct of an industry is considered?",
    options: [{ id: "A", text: "PESTLE Analysis" }, { id: "B", text: "Michael Porter's Model" }, { id: "C", text: "SCP Analysis" }, { id: "D", text: "BCG Analysis" }],
    correct: "C",
    explanation: "The correct answer is C. SCP Analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 5016,
    text: "The Debt to Equity Ratio of a company is 2 : 1. The total size of its Balance Sheet is Rs. 27,00,000. Calculate the Debt of the company.",
    options: [{ id: "A", text: "Rs. 600000" }, { id: "B", text: "Rs. 900000" }, { id: "C", text: "Rs. 1800000" }, { id: "D", text: "Rs. 2700000" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 1800000",
    topic: "NISM RA Practice"
  },
  {
    id: 5017,
    text: "In a company, if the total liabilities are Rs. 8000 and the total assets are Rs. 20000, calculate the Equity to Asset ratio.",
    options: [{ id: "A", text: "0.60" }, { id: "B", text: "1.1" }, { id: "C", text: "1.4" }, { id: "D", text: "0.40" }],
    correct: "A",
    explanation: "The correct answer is A. 0.60",
    topic: "NISM RA Practice"
  },
  {
    id: 5018,
    text: "A company has a sales of Rs. 12400 and from this they have an operating profit of Rs. 2400. If the corporate tax is at 35%, calculate the net profit margin of the company. (There is no interest expense)",
    options: [{ id: "A", text: "7.66%" }, { id: "B", text: "10.87%" }, { id: "C", text: "12.58%" }, { id: "D", text: "14.70%" }],
    correct: "C",
    explanation: "The correct answer is C. 12.58%",
    topic: "NISM RA Practice"
  },
  {
    id: 5019,
    text: "________ handles the matters relating to all the Direct and Indirect Taxes through two statutory Boards namely, the Central Board of Direct Taxes (CBDT) and the Central Board of Excise and Customs (CBEC).",
    options: [{ id: "A", text: "Department of Financial Services" }, { id: "B", text: "Department of Economic Affairs" }, { id: "C", text: "Income Tax Department" }, { id: "D", text: "Department of Revenue" }],
    correct: "D",
    explanation: "The correct answer is D. Department of Revenue",
    topic: "NISM RA Practice"
  },
  {
    id: 5020,
    text: "The Debt to Equity Ratio of a company is 3:1 and the total size of its Balance Sheet is Rs. 40,00,000. If the return on equity is 27%, calculate the Net Profit of the company.",
    options: [{ id: "A", text: "Rs. 318000" }, { id: "B", text: "Rs. 270000" }, { id: "C", text: "Rs. 214000" }, { id: "D", text: "Rs. 174000" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 270000",
    topic: "NISM RA Practice"
  },
  {
    id: 5021,
    text: "Opportunities and Threats deal with the external environment of the business - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 5022,
    text: "There are two companies with P/E ratios of 40 and 13. But they have different growth potentials of 30% and 8% for the next few years. Which of the companies is cheaper on the basis of PEG ratio?",
    options: [{ id: "A", text: "The company with P/E ratio of 13" }, { id: "B", text: "The company with P/E ratio of 40" }, { id: "C", text: "Insufficient data" }, { id: "D", text: "Both are equally cheaper" }],
    correct: "B",
    explanation: "The correct answer is B. The company with P/E ratio of 40",
    topic: "NISM RA Practice"
  },
  {
    id: 5023,
    text: "Business risk is also known as operating risk, because this risk is caused by factors that affect the operations of the company. State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 5024,
    text: "The paid up capital of a business is Rs. 20 lakhs. The EPS is Rs. 8 and the face value of each share is Rs. 5. Calculate the Return on Capital if the Book Value per share is Rs. 40.",
    options: [{ id: "A", text: "200%" }, { id: "B", text: "20%" }, { id: "C", text: "30%" }, { id: "D", text: "50%" }],
    correct: "B",
    explanation: "The correct answer is B. 20%",
    topic: "NISM RA Practice"
  },
  {
    id: 5025,
    text: "A company which is like a monopoly and is not facing any threats of competition would be an ________ company for investors.",
    options: [{ id: "A", text: "Unattractive" }, { id: "B", text: "Attractive" }, { id: "C", text: "This is not a criteria for investors to invest" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Attractive",
    topic: "NISM RA Practice"
  },
  {
    id: 5026,
    text: "To do business in any country, a business must know the various factors very well and how changes in any/either of these would impact business. This indepth analysis is known as BCG Matrix analysis - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5027,
    text: "Where the entire face value of the debenture is converted into equity shares, it is known as ________.",
    options: [{ id: "A", text: "Non Convertible Debenture" }, { id: "B", text: "Partly Convertible Debenture" }, { id: "C", text: "Fully Convertible Debenture" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Fully Convertible Debenture",
    topic: "NISM RA Practice"
  },
  {
    id: 5028,
    text: "Some companies perform very well in an industry as compared to others because of their ________.",
    options: [{ id: "A", text: "unique ways of mitigating risks and maximizing returns" }, { id: "B", text: "unique Value Proposition" }, { id: "C", text: "unique Selling Points" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5029,
    text: "The gross sales of a business is Rs. 200000 and the Net Profit margin is at 12%. Calculate the Equity Capital of this business if the Return on Equity is 25%.",
    options: [{ id: "A", text: "Rs. 24000" }, { id: "B", text: "Rs. 59000" }, { id: "C", text: "Rs. 84000" }, { id: "D", text: "Rs. 96000" }],
    correct: "D",
    explanation: "The correct answer is D. Rs. 96000",
    topic: "NISM RA Practice"
  },
  {
    id: 5030,
    text: "Efficient Market Hypothesis (EMH) propagates that share prices incorporate and reflect all relevant information - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 5031,
    text: "During a slowdown in economies, unemployment rate ________ and during an expansion phase, the unemployment rate ________.",
    options: [{ id: "A", text: "rises, falls" }, { id: "B", text: "falls, falls" }, { id: "C", text: "rises, rises" }, { id: "D", text: "falls, rises" }],
    correct: "A",
    explanation: "The correct answer is A. rises, falls",
    topic: "NISM RA Practice"
  },
  {
    id: 5032,
    text: "What is the earnings yield, if the price of a stock is Rs. 540 and EPS is Rs. 32?",
    options: [{ id: "A", text: "5.92%" }, { id: "B", text: "0.0592%" }, { id: "C", text: "16.87%" }, { id: "D", text: "0.1687%" }],
    correct: "A",
    explanation: "The correct answer is A. 5.92%",
    topic: "NISM RA Practice"
  },
  {
    id: 5033,
    text: "The formula for calculating Price to Earning Ratio is ________.",
    options: [{ id: "A", text: "Market Price of the stock X EPS" }, { id: "B", text: "EPS / Market Price of the stock" }, { id: "C", text: "Market Price of the stock / EPS" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Market Price of the stock / EPS",
    topic: "NISM RA Practice"
  },
  {
    id: 5034,
    text: "________ helps us understand drivers of income, savings, investments and employment in an economy.",
    options: [{ id: "A", text: "Microeconomics" }, { id: "B", text: "Macroeconomics" }, { id: "C", text: "Both Microeconomics and Macroeconomics" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Macroeconomics",
    topic: "NISM RA Practice"
  },
  {
    id: 5035,
    text: "The Net Profit of a company was Rs. 75 crores. The company's equity capital stood at Rs. 5,73,47,560. The company has not issued any preference shares. The face value of its shares is Rs. 5. Calculate the Earning Per Share of the company.",
    options: [{ id: "A", text: "24.66" }, { id: "B", text: "65.39" }, { id: "C", text: "88.50" }, { id: "D", text: "109.12" }],
    correct: "B",
    explanation: "The correct answer is B. 65.39",
    topic: "NISM RA Practice"
  },
  {
    id: 5036,
    text: "In technical analysis, impact of day to day fluctuations in prices is annulled by which of the following factors?",
    options: [{ id: "A", text: "Using Moving Averages" }, { id: "B", text: "Using liquidity parameter along with prices" }, { id: "C", text: "Increasing Time Period of price charts" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Using Moving Averages",
    topic: "NISM RA Practice"
  },
  {
    id: 5037,
    text: "In which bias, investors lose even after having won a trade?",
    options: [{ id: "A", text: "Gambler's fallacy" }, { id: "B", text: "Winner's curse" }, { id: "C", text: "Projection bias" }, { id: "D", text: "Herd mentality" }],
    correct: "B",
    explanation: "The correct answer is B. Winner's curse",
    topic: "NISM RA Practice"
  },
  {
    id: 5038,
    text: "The margin(s) charged by the Clearing Corporations is/are ________.",
    options: [{ id: "A", text: "Mark to market" }, { id: "B", text: "Initial or upfront margin" }, { id: "C", text: "Value At Risk" }, { id: "D", text: "Both 1 and 2" }],
    correct: "D",
    explanation: "The correct answer is D. Both 1 and 2",
    topic: "NISM RA Practice"
  },
  {
    id: 5039,
    text: "Calculate the Market Capitalisation of a company with the following data: Paid Up Capital - Rs. 50 Lakhs; Face Value of Shares - Rs. 5; PE Ratio - 8; EPS - Rs. 5.",
    options: [{ id: "A", text: "Rs. 350 Lakhs" }, { id: "B", text: "Rs. 580 Lakhs" }, { id: "C", text: "Rs. 400 Lakhs" }, { id: "D", text: "Rs. 450 Lakhs" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 400 Lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 5040,
    text: "The Market Capitalisation of a firm is Rs. 50 lakhs and it has a total debt of Rs. 10 lakhs. The cash in hand is Rs. 3 lakhs. What is the Enterprise Value of the firm?",
    options: [{ id: "A", text: "Rs. 43 lakhs" }, { id: "B", text: "Rs. 57 lakhs" }, { id: "C", text: "Rs. 60 lakhs" }, { id: "D", text: "Rs. 63 lakhs" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 57 lakhs",
    topic: "NISM RA Practice"
  },
  {
    id: 5041,
    text: "The regulators in the Indian Financial Market ensure that ________.",
    options: [{ id: "A", text: "the market participants behave in a responsible manner" }, { id: "B", text: "securities market becomes a major source of finance for corporate and government" }, { id: "C", text: "the interest of investors is protected" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5042,
    text: "Inflation will lead to ________ in price levels in the economy.",
    options: [{ id: "A", text: "Decrease" }, { id: "B", text: "Increase" }, { id: "C", text: "no change" }, { id: "D", text: "None of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Increase",
    topic: "NISM RA Practice"
  },
  {
    id: 5043,
    text: "An investor plans to invest in a coupon paying Government bond and he will be holding the bond till maturity. Which measure of bond yield will be most appropriate in selecting the bond?",
    options: [{ id: "A", text: "Yield to Maturity" }, { id: "B", text: "Current Yield" }, { id: "C", text: "Holding Period Returns" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Yield to Maturity",
    topic: "NISM RA Practice"
  },
  {
    id: 5044,
    text: "The current price of a stock is Rs. 180 and the last EPS was Rs. 10, what will be its Price to Earning ratio?",
    options: [{ id: "A", text: "1800" }, { id: "B", text: "180" }, { id: "C", text: "18" }, { id: "D", text: "1.8" }],
    correct: "C",
    explanation: "The correct answer is C. 18",
    topic: "NISM RA Practice"
  },
  {
    id: 5045,
    text: "Investors prefer businesses with low entry barriers - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5046,
    text: "Companies Act requires that a company which wants to raise further capital through an issue of shares must first offer them to the existing shareholders and such an offer of shares is known as ________.",
    options: [{ id: "A", text: "Preference Issue" }, { id: "B", text: "Bonus Issue" }, { id: "C", text: "Public Issue" }, { id: "D", text: "Rights Issue" }],
    correct: "D",
    explanation: "The correct answer is D. Rights Issue",
    topic: "NISM RA Practice"
  },
  {
    id: 5047,
    text: "Foreign Direct Investment (FDI) is welcomed by all the developing economies as it ________.",
    options: [{ id: "A", text: "brings in new products and services" }, { id: "B", text: "brings in new managerial skills" }, { id: "C", text: "access to traditional technologies" }, { id: "D", text: "both 1 and 2" }],
    correct: "D",
    explanation: "The correct answer is D. both 1 and 2",
    topic: "NISM RA Practice"
  },
  {
    id: 5048,
    text: "Under the Department of Financial Services of the Finance Ministry, the policies related to ________ are governed?",
    options: [{ id: "A", text: "Financial Services provided by various government agencies and private corporations" }, { id: "B", text: "Pension reforms" }, { id: "C", text: "Life Insurance and General Insurance" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5049,
    text: "The market capitalisation of a company is Rs. 5,40,000 and the book value per share is Rs. 35. The P/E ratio is 9 and the EPS is Rs. 6. Calculate the Networth of the company.",
    options: [{ id: "A", text: "Rs. 40000" }, { id: "B", text: "Rs. 35000" }, { id: "C", text: "Rs. 350000" }, { id: "D", text: "Rs. 400000" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 350000",
    topic: "NISM RA Practice"
  },
  {
    id: 5050,
    text: "Research Analysts who are individuals or partnership firms shall have net tangible assets of value not less than Rs. ________.",
    options: [{ id: "A", text: "1 lakh" }, { id: "B", text: "2 lakhs" }, { id: "C", text: "5 lakhs" }, { id: "D", text: "10 lakhs" }],
    correct: "A",
    explanation: "The correct answer is A. 1 lakh",
    topic: "NISM RA Practice"
  },
  {
    id: 5051,
    text: "The NAV of a Mutual Fund scheme increases from Rs. 16 to Rs. 27 in two years. Calculate the compounded rate of return.",
    options: [{ id: "A", text: "21.58%" }, { id: "B", text: "26.41%" }, { id: "C", text: "29.88%" }, { id: "D", text: "31.85%" }],
    correct: "C",
    explanation: "The correct answer is C. 29.88%",
    topic: "NISM RA Practice"
  },
  {
    id: 5052,
    text: "A well informed long term investor should also be concerned about the short term fluctuations in the stock market - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5053,
    text: "________ has an obligation to sell an asset at a predetermined price.",
    options: [{ id: "A", text: "Call Buyer" }, { id: "B", text: "Put Buyer" }, { id: "C", text: "Call Writer" }, { id: "D", text: "Put Writer" }],
    correct: "C",
    explanation: "The correct answer is C. Call Writer",
    topic: "NISM RA Practice"
  },
  {
    id: 5054,
    text: "Careful analysis of historical financials is NOT required in which business analysis?",
    options: [{ id: "A", text: "Valuation" }, { id: "B", text: "Quantitative" }, { id: "C", text: "Qualitative" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Qualitative",
    topic: "NISM RA Practice"
  },
  {
    id: 5055,
    text: "A bond is issued at a face value of Rs. 100 and a coupon of 9% p.a. The interest rates in the market have increased subsequently. This bond is likely to quote at:",
    options: [{ id: "A", text: "At the face value" }, { id: "B", text: "At a price above face value" }, { id: "C", text: "At a price below face value" }, { id: "D", text: "At a price that reflects its credit risk" }],
    correct: "C",
    explanation: "The correct answer is C. At a price below face value",
    topic: "NISM RA Practice"
  },
  {
    id: 5056,
    text: "When government's spending is lower than its income and it uses the excess income to repay its debts/obligations or acquire assets - This is known as ________.",
    options: [{ id: "A", text: "Neutral fiscal policy" }, { id: "B", text: "Expansionary fiscal policy" }, { id: "C", text: "Contractionary fiscal policy" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Contractionary fiscal policy",
    topic: "NISM RA Practice"
  },
  {
    id: 5057,
    text: "The growth rate can be calculated as the ________ of the retention rate and the return on equity.",
    options: [{ id: "A", text: "product" }, { id: "B", text: "division" }, { id: "C", text: "summation" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. product",
    topic: "NISM RA Practice"
  },
  {
    id: 5058,
    text: "Strengths and Weaknesses are ________ elements of a business.",
    options: [{ id: "A", text: "Internal" }, { id: "B", text: "External" }, { id: "C", text: "Physiological" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Internal",
    topic: "NISM RA Practice"
  },
  {
    id: 5059,
    text: "The analysis done more from the perspective of a business which is looking to setup unit offshore and analyzing several countries to choose from is known as ________.",
    options: [{ id: "A", text: "PESTLE Analysis" }, { id: "B", text: "Michael Porter's Model" }, { id: "C", text: "SCP Analysis" }, { id: "D", text: "BCG Analysis" }],
    correct: "A",
    explanation: "The correct answer is A. PESTLE Analysis",
    topic: "NISM RA Practice"
  },
  {
    id: 5060,
    text: "Companies Buyback shares ________.",
    options: [{ id: "A", text: "if it has excess cash and there are lack of profitable investment opportunities" }, { id: "B", text: "when the management thinks that the stock is undervalued." }, { id: "C", text: "to reduce equity and resultantly increase the leverage in the company" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5061,
    text: "Mrs. Reeta purchases MF units at NAV Rs. 13. After 500 days, she redeems it at NAV Rs. 15.70. What is the compounded rate of return?",
    options: [{ id: "A", text: "10.88%" }, { id: "B", text: "14.7%" }, { id: "C", text: "12.3%" }, { id: "D", text: "9.63%" }],
    correct: "B",
    explanation: "The correct answer is B. 14.7%",
    topic: "NISM RA Practice"
  },
  {
    id: 5062,
    text: "The Current Ratio of a company is 2 and the Quick Ratio is 1.5. Calculate the Current Assets if the inventory is of Rs. 8000.",
    options: [{ id: "A", text: "Rs. 16000" }, { id: "B", text: "Rs. 32000" }, { id: "C", text: "Rs. 12000" }, { id: "D", text: "Rs. 8000" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 32000",
    topic: "NISM RA Practice"
  },
  {
    id: 5063,
    text: "Some very important regulatory aspect(s) have to be looked into by analyst while analysing businesses in India include ________.",
    options: [{ id: "A", text: "Policy regarding cancellation of licenses" }, { id: "B", text: "FDI in multi brand retail" }, { id: "C", text: "Environment policies" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5064,
    text: "A fund manager buys a security to maintain its weight in the portfolio. What does this indicate?",
    options: [{ id: "A", text: "The portfolio was underweight in that security" }, { id: "B", text: "The portfolio was overweight in that security" }, { id: "C", text: "Nothing can be indicated from this information" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. The portfolio was underweight in that security",
    topic: "NISM RA Practice"
  },
  {
    id: 5065,
    text: "The sales of M/s. XYZ ltd. is Rs 10,00,000, its Equity Capital is Rs. 4,00,000 and the return on equity is 18%. Find the Net Profit Margin of this company.",
    options: [{ id: "A", text: "18%" }, { id: "B", text: "12.78%" }, { id: "C", text: "7.2%" }, { id: "D", text: "3.5%" }],
    correct: "C",
    explanation: "The correct answer is C. 7.2%",
    topic: "NISM RA Practice"
  },
  {
    id: 5066,
    text: "The Depository Receipts which are issued in India and listed on an Indian Stock Exchange with foreign stocks as underlying shares are known as ________.",
    options: [{ id: "A", text: "American Depository Receipts (ADRs)" }, { id: "B", text: "Global Depository Receipts (GDRs)" }, { id: "C", text: "Indian Depository Receipts (IDRs)" }, { id: "D", text: "None of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Indian Depository Receipts (IDRs)",
    topic: "NISM RA Practice"
  },
  {
    id: 5067,
    text: "Which of the below mentioned option(s) is true for CAGR?",
    options: [{ id: "A", text: "CAGR means Compounded Annual Growth Rate" }, { id: "B", text: "CAGR is calculated as the sum of annual returns over the holding period" }, { id: "C", text: "CAGR does not take into account the timings of cash flows into account" }, { id: "D", text: "All of the above" }],
    correct: "A",
    explanation: "The correct answer is A. CAGR means Compounded Annual Growth Rate",
    topic: "NISM RA Practice"
  },
  {
    id: 5068,
    text: "Which of the following is Systematic Risk?",
    options: [{ id: "A", text: "Market risk" }, { id: "B", text: "Credit risk" }, { id: "C", text: "Liquidity risk" }, { id: "D", text: "Business risk" }],
    correct: "A",
    explanation: "The correct answer is A. Market risk",
    topic: "NISM RA Practice"
  },
  {
    id: 5069,
    text: "The sales of M/s NM Enterprises was Rs. 200000 and the cost of goods sold were 20% of sales. Operating Expenses and Depreciation were Rs. 56000. The interest expenses were Rs. 23000. Calculate the Net Income if the company pays 35% of its pretax income as tax.",
    options: [{ id: "A", text: "Rs. 46000" }, { id: "B", text: "Rs. 52650" }, { id: "C", text: "Rs. 55700" }, { id: "D", text: "Rs. 63750" }],
    correct: "B",
    explanation: "The correct answer is B. Rs. 52650",
    topic: "NISM RA Practice"
  },
  {
    id: 5070,
    text: "________ is the nodal agency of the Central Government to formulate and monitor India's macroeconomic policies.",
    options: [{ id: "A", text: "Department of Economic Affairs" }, { id: "B", text: "Department of Revenue" }, { id: "C", text: "Department of Financial Services" }, { id: "D", text: "RBI" }],
    correct: "A",
    explanation: "The correct answer is A. Department of Economic Affairs",
    topic: "NISM RA Practice"
  },
  {
    id: 5071,
    text: "An agent who buys and sells shares in a recognised stock exchange is known as ________.",
    options: [{ id: "A", text: "Depository Participant" }, { id: "B", text: "Underwriter" }, { id: "C", text: "Merchant Banker" }, { id: "D", text: "Stock Broker" }],
    correct: "D",
    explanation: "The correct answer is D. Stock Broker",
    topic: "NISM RA Practice"
  },
  {
    id: 5072,
    text: "Of the below given options, which is NOT a component of the Current A/c of a country with the rest of the world?",
    options: [{ id: "A", text: "Loans" }, { id: "B", text: "Imports" }, { id: "C", text: "Exports" }, { id: "D", text: "None of the above" }],
    correct: "A",
    explanation: "The correct answer is A. Loans",
    topic: "NISM RA Practice"
  },
  {
    id: 5073,
    text: "An industry which does not face the threat of new competitors coming in would be an attractive industry for investors/owners - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "A",
    explanation: "The correct answer is A. True",
    topic: "NISM RA Practice"
  },
  {
    id: 5074,
    text: "In a research report, visuals are used to make it simple for the reader to understand it. Which of the below options is NOT a visual?",
    options: [{ id: "A", text: "charts" }, { id: "B", text: "exhibits" }, { id: "C", text: "formulas" }, { id: "D", text: "graphs" }],
    correct: "C",
    explanation: "The correct answer is C. formulas",
    topic: "NISM RA Practice"
  },
  {
    id: 5075,
    text: "What does the Insurance Regulatory and Development Authority (IRDA) define for Insurance Companies?",
    options: [{ id: "A", text: "modalities for investment of funds by insurance companies" }, { id: "B", text: "capital and networth requirements for insurance companies" }, { id: "C", text: "rules for distribution of insurance products" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5076,
    text: "________ is NOT a department of Ministry of Finance.",
    options: [{ id: "A", text: "Department of Economic Affairs" }, { id: "B", text: "Department of Disinvestments" }, { id: "C", text: "Reserve Bank of India" }, { id: "D", text: "Department of Revenue" }],
    correct: "C",
    explanation: "The correct answer is C. Reserve Bank of India",
    topic: "NISM RA Practice"
  },
  {
    id: 5077,
    text: "The Price to Book Value Ratio of a company is 12 and the Book Value is 7. The Market Capitalisation is Rs. 2100000. Find the number of shares outstanding.",
    options: [{ id: "A", text: "12500" }, { id: "B", text: "25000" }, { id: "C", text: "32600" }, { id: "D", text: "39500" }],
    correct: "B",
    explanation: "The correct answer is B. 25000",
    topic: "NISM RA Practice"
  },
  {
    id: 5078,
    text: "When shares are compulsory delisted on a stock exchange, such delisting is basically due to ________.",
    options: [{ id: "A", text: "non-compliance to regulations of the stock exchange" }, { id: "B", text: "regulatory reporting complexities" }, { id: "C", text: "mergers and acquisitions" }, { id: "D", text: "have freedom to execute a changed strategy" }],
    correct: "A",
    explanation: "The correct answer is A. non-compliance to regulations of the stock exchange",
    topic: "NISM RA Practice"
  },
  {
    id: 5079,
    text: "When shares are split, the face value of the share goes up - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5080,
    text: "The unique parameters for evaluation of Retail Sector is ________.",
    options: [{ id: "A", text: "Average Revenue Per User" }, { id: "B", text: "Financial results of the last 5 years" }, { id: "C", text: "Footfalls and same store sales" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Footfalls and same store sales",
    topic: "NISM RA Practice"
  },
  {
    id: 5081,
    text: "When does the per share data (earning per share, book value per share, market price per share etc.) witnesses immediate deterioration.",
    options: [{ id: "A", text: "In case of a Bonus Issue" }, { id: "B", text: "In case of a Stock Split" }, { id: "C", text: "In case of Stock Consolidation" }, { id: "D", text: "Both 1 and 2" }],
    correct: "D",
    explanation: "The correct answer is D. Both 1 and 2",
    topic: "NISM RA Practice"
  },
  {
    id: 5082,
    text: "Over pricing of securities by the market is favourable to the investors - State True or False?",
    options: [{ id: "A", text: "True" }, { id: "B", text: "False" }],
    correct: "B",
    explanation: "The correct answer is B. False",
    topic: "NISM RA Practice"
  },
  {
    id: 5083,
    text: "________ is not a component of the Capital Account of a country.",
    options: [{ id: "A", text: "Capital flows like FDI" }, { id: "B", text: "Capital flows like FII" }, { id: "C", text: "Capital flows from Exports" }, { id: "D", text: "Capital flows from Loans" }],
    correct: "C",
    explanation: "The correct answer is C. Capital flows from Exports",
    topic: "NISM RA Practice"
  },
  {
    id: 5084,
    text: "The current inventory of a company is Rs. 2000. The average age of inventory for this company is 10 days. Calculate the Sales of the company over the last year. (Assume 365 days in a year)",
    options: [{ id: "A", text: "Rs. 36500" }, { id: "B", text: "Rs. 25000" }, { id: "C", text: "Rs. 73000" }, { id: "D", text: "Rs. 56500" }],
    correct: "C",
    explanation: "The correct answer is C. Rs. 73000",
    topic: "NISM RA Practice"
  },
  {
    id: 5085,
    text: "In Structure Conduct Performance (SCP) Analysis, while analyzing 'Performance' of an industry, analysts will look at ________.",
    options: [{ id: "A", text: "the competition in the industry" }, { id: "B", text: "the Return on Equity" }, { id: "C", text: "the Return on Capital Employed" }, { id: "D", text: "Both 2 and 3" }],
    correct: "D",
    explanation: "The correct answer is D. Both 2 and 3",
    topic: "NISM RA Practice"
  },
  {
    id: 5086,
    text: "Job of Research Analyst involves ________.",
    options: [{ id: "A", text: "collection of data and its scientific analysis" }, { id: "B", text: "close interaction with companies" }, { id: "C", text: "close interaction with clients" }, { id: "D", text: "All of the above" }],
    correct: "D",
    explanation: "The correct answer is D. All of the above",
    topic: "NISM RA Practice"
  },
  {
    id: 5087,
    text: "Pricing of products and services in the market mainly depends on ________.",
    options: [{ id: "A", text: "The integrity of the management" }, { id: "B", text: "Demand and Supply" }, { id: "C", text: "Distribution reach" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Demand and Supply",
    topic: "NISM RA Practice"
  },
  {
    id: 5088,
    text: "The SEBI Act empowers SEBI to take following actions EXCEPT - ________.",
    options: [{ id: "A", text: "Impound and retain the proceeds or securities in respect of any transaction which is in violation or prima facie in violation of regulations" }, { id: "B", text: "Develop and Administer certification exam" }, { id: "C", text: "Suspend trading in a security at a Stock Exchange" }, { id: "D", text: "Suspend an office bearer of a SEBI registered entity" }],
    correct: "B",
    explanation: "The correct answer is B. Develop and Administer certification exam",
    topic: "NISM RA Practice"
  },
  {
    id: 5089,
    text: "The important factor(s) for long term sustainability of a business with regard to competition is/are ________.",
    options: [{ id: "A", text: "Easy exit for the business" }, { id: "B", text: "Strong entry barriers" }, { id: "C", text: "No entry barriers" }, { id: "D", text: "All of the above" }],
    correct: "B",
    explanation: "The correct answer is B. Strong entry barriers",
    topic: "NISM RA Practice"
  },
  {
    id: 5090,
    text: "The investor receives only one time cash inflow in which of the following asset?",
    options: [{ id: "A", text: "Gold" }, { id: "B", text: "Equity" }, { id: "C", text: "Bonds" }, { id: "D", text: "Both 2 and 3" }],
    correct: "A",
    explanation: "The correct answer is A. Gold",
    topic: "NISM RA Practice"
  },
  {
    id: 5091,
    text: "The job of a Research Analyst involves ________.",
    options: [{ id: "A", text: "Taking investment decisions" }, { id: "B", text: "Convincing the investors to buy securities" }, { id: "C", text: "Data collection and its analysis" }, { id: "D", text: "All of the above" }],
    correct: "C",
    explanation: "The correct answer is C. Data collection and its analysis",
    topic: "NISM RA Practice"
  }
];

export const testSeries: TestSeries[] = [
  {
    id: "nism-ra",
    name: "NISM Series XV: Research Analyst",
    description: "Covers fundamental analysis, technical analysis, valuation, research report preparation, and SEBI regulations for research analysts.",
    totalQuestions: questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: questions
  },
  {
    id: "nism-ra-mock2",
    name: "NISM RA: Mock Test 2",
    description: "NISM Series XV Research Analyst practice set covering regulations, valuation, financial analysis and more.",
    totalQuestions: mock2Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock2Questions
  },
  {
    id: "nism-ra-mock3",
    name: "NISM RA: Mock Test 3",
    description: "NISM Series XV Research Analyst practice set covering all exam topics.",
    totalQuestions: mock3Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock3Questions
  },
  {
    id: "nism-ra-mock4",
    name: "NISM RA: Mock Test 4",
    description: "NISM Series XV Research Analyst practice set covering all exam topics.",
    totalQuestions: mock4Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock4Questions
  },
  {
    id: "nism-ra-mock5",
    name: "NISM RA: Mock Test 5",
    description: "NISM Series XV Research Analyst practice set covering all exam topics.",
    totalQuestions: mock5Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock5Questions
  },
  {
    id: "nism-ra-mock6",
    name: "NISM RA: Mock Test 6",
    description: "NISM Series XV Research Analyst practice set covering all exam topics.",
    totalQuestions: mock6Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock6Questions
  },
  {
    id: "nism-mfd",
    name: "NISM Series V-A: Mutual Fund Distributor",
    description: "Covers mutual fund basics, NAV, scheme types, regulations, investor services, and tax aspects of mutual fund investments.",
    totalQuestions: questions.length,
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
    totalQuestions: questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: [...questions].sort(() => Math.random() - 0.5)
  },
  {
    id: "nism-ia",
    name: "NISM Series X-A: Investment Adviser (Mock 1)",
    description: "Covers investment advisory, financial planning, securities analysis, and SEBI Investment Adviser regulations.",
    totalQuestions: questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: questions
  },
  {
    id: "nism-ia-mock2",
    name: "NISM Series X-A: Investment Adviser (Mock 2)",
    description: "Advanced practice set for financial planning, asset allocation, and client advisory framework.",
    totalQuestions: mock2Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock2Questions
  },
  {
    id: "nism-ia-mock3",
    name: "NISM Series X-A: Investment Adviser (Mock 3)",
    description: "Comprehensive mock test covering investment products, taxation, and regulatory requirements.",
    totalQuestions: mock3Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock3Questions
  },
  {
    id: "nism-ia-mock4",
    name: "NISM Series X-A: Investment Adviser (Mock 4)",
    description: "Practical scenarios in risk profiling, retirement planning, and code of conduct.",
    totalQuestions: mock4Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock4Questions
  },
  {
    id: "nism-ia-mock5",
    name: "NISM Series X-A: Investment Adviser (Mock 5)",
    description: "Full exam simulation covering portfolio construction, risk management, and ethical advisory.",
    totalQuestions: mock5Questions.length,
    duration: 120,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: mock5Questions
  }
];
