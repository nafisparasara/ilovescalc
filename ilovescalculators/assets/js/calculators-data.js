window.ILOVESCALC_DATA = [
  {
    "slug": "mortgage-loan-calculator",
    "name": "Mortgage & Loan Payment Calculator",
    "shortName": "Mortgage & Loan",
    "category": "Finance",
    "badge": "Most Popular",
    "icon": "🏠",
    "engine": "loan",
    "desc": "Calculate monthly US mortgage principal & interest (P&I), total interest paid, amortization curve, and extra payment savings.",
    "formula": "M = P × [ r(1 + r)^n ] / [ (1 + r)^n − 1 ]",
    "formulaExplanation": "Your monthly payment (M) spreads the principal loan amount (P) and monthly compounded interest rate (r = APR ÷ 12) evenly across total monthly payments (n = Years × 12). Any extra monthly payment goes 100% toward reducing principal, shrinking future interest.",
    "formulaVars": [
      [
        "M",
        "Monthly principal & interest mortgage payment"
      ],
      [
        "P",
        "Principal loan amount borrowed after down payment"
      ],
      [
        "r",
        "Monthly periodic interest rate (Annual APR ÷ 12 ÷ 100)"
      ],
      [
        "n",
        "Total number of monthly payments (Loan Years × 12)"
      ]
    ],
    "examples": [
      {
        "title": "$400,000 30-Year Fixed US Mortgage at 6.50% APR",
        "text": "Buying a $500,000 home with 20% down ($100,000) leaves a $400,000 principal at 6.50% APR over 30 years (360 months). Monthly P&I is $2,528.27 with $510,178 in total interest."
      },
      {
        "title": "Impact of Adding $200/Month Extra Principal",
        "text": "Adding $200/month extra toward principal on the same $400,000 loan cuts over 5.5 years (67 months) off the term and saves approximately $111,900 in interest."
      }
    ],
    "seoGuide": "In the United States, standard 15-year and 30-year fixed-rate mortgages amortize monthly. Modeling extra monthly principal payments with iLovesCalc helps homebuyers compare loan terms and visualize equity growth before locking a rate.",
    "faqs": [
      {
        "q": "How do extra monthly principal payments reduce mortgage interest?",
        "a": "Every extra dollar paid toward principal directly lowers your remaining loan balance, reducing the interest accrued in all subsequent months."
      },
      {
        "q": "What is PITI in a US mortgage payment?",
        "a": "PITI stands for Principal, Interest, Property Taxes, and Homeowners Insurance. This calculator computes exact Principal & Interest (P&I)."
      },
      {
        "q": "Should I choose a 15-year or 30-year fixed mortgage?",
        "a": "A 15-year mortgage typically carries a 0.50%–0.75% lower APR and cuts total interest by more than half, while a 30-year loan keeps required monthly payments lower."
      }
    ]
  },
  {
    "slug": "401k-compound-interest-calculator",
    "name": "401(k) & Compound Interest Calculator",
    "shortName": "401(k) & Compound",
    "category": "Finance",
    "badge": "Retirement",
    "icon": "📈",
    "engine": "compound",
    "desc": "Forecast long-term US 401(k), Roth IRA, and index fund wealth with monthly contributions, annual step-up raises, and compound growth charts.",
    "formula": "FV = P(1 + r/12)^(12t) + PMT × [ ((1 + r/12)^(12t) − 1) / (r/12) ]",
    "formulaExplanation": "Compound interest reinvests your investment returns every month so that prior gains generate new earnings alongside your recurring monthly contributions (PMT) and annual salary step-up increases.",
    "formulaVars": [
      [
        "FV",
        "Projected future portfolio value"
      ],
      [
        "P",
        "Initial starting investment balance"
      ],
      [
        "PMT",
        "Monthly contribution (employee + employer match)"
      ],
      [
        "r",
        "Expected annual return rate (e.g., 8% S&P 500 average)"
      ],
      [
        "t",
        "Investment horizon in years"
      ]
    ],
    "examples": [
      {
        "title": "$15,000 Starting Balance + $650/Month at 8% Return",
        "text": "Investing $650/month (including employer match) with a 3% annual contribution step-up at 8% annual return grows to over $1,010,000 in 25 years."
      },
      {
        "title": "Starting Early at Age 25 vs. Age 35",
        "text": "Contributing $500/month at 8% from age 25 to 65 (40 years) builds ~$1.74M, whereas waiting until age 35 (30 years) yields ~$745K."
      }
    ],
    "seoGuide": "Consistent monthly investing in tax-advantaged US retirement accounts such as a 401(k) or Roth IRA allows compounding to drive the majority of your ending nest egg.",
    "faqs": [
      {
        "q": "What is a typical annual return assumption for US index funds?",
        "a": "Historically, the S&P 500 has returned roughly 9.5%–10% nominal annually, or 6.5%–7.5% adjusted for inflation."
      },
      {
        "q": "How does the annual step-up percentage work?",
        "a": "It increases your monthly contribution automatically once per year to reflect annual salary raises."
      }
    ]
  },
  {
    "slug": "us-federal-income-tax-calculator",
    "name": "2025 US Federal Income Tax & Take-Home Pay Estimate",
    "shortName": "2025 Federal Tax",
    "category": "Finance",
    "badge": "USA Tax",
    "icon": "🏛️",
    "engine": "ustax",
    "desc": "Estimate 2025 federal income tax and employee FICA on W-2 income using stated filing-status and deduction assumptions.",
    "formula": "Taxable Income = Gross W-2 Income − Standard Deduction − Pre-Tax 401(k)/HSA",
    "formulaExplanation": "Subtract your Standard Deduction and pre-tax 401(k)/HSA contributions from gross pay to get Taxable Income. That amount is taxed progressively across federal brackets (10% to 37%), plus 7.65% FICA payroll taxes.",
    "formulaVars": [
      [
        "Standard Deduction",
        "$15,000 (Single) or $30,000 (Married Filing Jointly)"
      ],
      [
        "Progressive Brackets",
        "10%, 12%, 22%, 24%, 32%, 35%, and 37% marginal tiers"
      ],
      [
        "FICA Taxes",
        "6.2% Social Security (up to wage cap) + 1.45% Medicare"
      ]
    ],
    "examples": [
      {
        "title": "$95,000 Salary for a Single Filer",
        "text": "With a $6,000 pre-tax 401(k) contribution and $15,000 Standard Deduction, taxable income is $74,000—resulting in ~$11,264 federal income tax, $7,268 FICA tax, and ~$5,872/month take-home pay."
      },
      {
        "title": "$160,000 Household Income (Married Filing Jointly)",
        "text": "With a $30,000 joint Standard Deduction and $12,000 401(k) deferral, taxable income drops to $118,000, keeping the household in the 22% marginal bracket."
      }
    ],
    "seoGuide": "This estimator models 2025 federal brackets and standard deductions for Single and Married Filing Jointly. It is a simplified estimate, not a tax return or paycheck withholding calculation.",
    "faqs": [
      {
        "q": "What is the difference between marginal and effective tax rates?",
        "a": "Your marginal rate is the percentage paid on your top dollar of taxable income; your effective tax rate is total tax divided by total gross income."
      },
      {
        "q": "Does this include FICA Social Security and Medicare taxes?",
        "a": "Yes, both the 6.2% Social Security tax and 1.45% Medicare tax are calculated alongside federal income tax."
      }
    ]
  },
  {
    "slug": "auto-loan-calculator",
    "name": "Auto Loan Monthly Payment Calculator",
    "shortName": "Auto Loan",
    "category": "Finance",
    "icon": "🚗",
    "engine": "loan",
    "desc": "Estimate monthly car loan payments, total interest, and payoff timeline across 36, 48, 60, or 72-month financing terms.",
    "formula": "Monthly Payment = [ P × r × (1+r)^n ] / [ (1+r)^n − 1 ]",
    "formulaExplanation": "Calculates fixed monthly vehicle installments from net financed principal (P), monthly APR (r), and term in months (n).",
    "formulaVars": [
      [
        "P",
        "Net vehicle price after down payment and trade-in credit"
      ],
      [
        "r",
        "Monthly auto loan interest rate (APR ÷ 12)"
      ],
      [
        "n",
        "Financing term in months (36 to 72 months)"
      ]
    ],
    "examples": [
      {
        "title": "$32,000 Auto Loan at 5.9% APR for 60 Months",
        "text": "Financing $32,000 over 60 months at 5.9% APR yields a $617.16 monthly payment and $5,029.60 in total interest."
      },
      {
        "title": "Comparing 48-Month vs. 72-Month Financing",
        "text": "Choosing 48 months instead of 72 months on a $30,000 loan at 6% APR saves over $2,050 in interest charges."
      }
    ],
    "seoGuide": "Compare dealer financing offers and credit union APR quotes before signing a vehicle purchase contract.",
    "faqs": [
      {
        "q": "Why do shorter auto loan terms save money?",
        "a": "Shorter terms usually qualify for lower APRs and pay down principal faster, reducing total interest."
      }
    ]
  },
  {
    "slug": "credit-card-payoff-calculator",
    "name": "Credit Card Debt Payoff Calculator",
    "shortName": "Credit Card Payoff",
    "category": "Finance",
    "icon": "💳",
    "engine": "loan",
    "desc": "Calculate months to become debt-free and total interest saved when paying off high-APR credit card balances.",
    "formula": "Months = −ln(1 − (r × Balance) / Payment) / ln(1 + r)",
    "formulaExplanation": "Determines exact payoff duration when committing a fixed monthly payment toward a revolving credit card balance.",
    "formulaVars": [
      [
        "Balance",
        "Current credit card statement balance"
      ],
      [
        "r",
        "Monthly periodic rate (Card APR ÷ 12)"
      ],
      [
        "Payment",
        "Fixed monthly payment committed to debt payoff"
      ]
    ],
    "examples": [
      {
        "title": "Paying Off $8,500 at 21.99% APR",
        "text": "Paying $450/month clears an $8,500 balance in 24 months with $2,084 total interest."
      },
      {
        "title": "Boosting Payment by $150/Month",
        "text": "Increasing monthly payment from $300 to $450 cuts 17 months off payoff time and saves $1,680 in interest."
      }
    ],
    "seoGuide": "Paying a fixed monthly amount well above the minimum payment prevents high-APR compounding from extending debt for years.",
    "faqs": [
      {
        "q": "How does paying down credit cards improve FICO scores?",
        "a": "Lowering your credit utilization ratio below 30% (and ideally under 10%) boosts credit scores rapidly."
      }
    ]
  },
  {
    "slug": "savings-goal-calculator",
    "name": "High-Yield Savings & Emergency Fund Calculator",
    "shortName": "Savings Goal",
    "category": "Finance",
    "icon": "🏦",
    "engine": "compound",
    "desc": "Calculate how quickly monthly deposits grow in an FDIC-insured High-Yield Savings Account (HYSA).",
    "formula": "FV = P(1 + r/12)^(12t) + PMT × [ ((1 + r/12)^(12t) − 1) / (r/12) ]",
    "formulaExplanation": "Projects savings accumulation from your opening balance, monthly transfers, and annual APY.",
    "formulaVars": [
      [
        "P",
        "Initial savings deposit"
      ],
      [
        "PMT",
        "Recurring monthly deposit"
      ],
      [
        "r",
        "Annual Percentage Yield (APY)"
      ]
    ],
    "examples": [
      {
        "title": "Building a $25,000 Emergency Fund at 4.50% APY",
        "text": "Starting with $5,000 and adding $750/month at 4.50% APY reaches $25,000 in 25 months."
      },
      {
        "title": "Saving for a Home Down Payment",
        "text": "Saving $1,200/month at 4.25% APY builds over $62,500 in 4 years."
      }
    ],
    "seoGuide": "Plan emergency funds, wedding savings, or house down payments with transparent interest breakdowns.",
    "faqs": [
      {
        "q": "What is the difference between APR and APY?",
        "a": "APY includes the effect of compounding interest over a year, whereas APR does not."
      }
    ]
  },
  {
    "slug": "sales-tax-gst-calculator",
    "name": "Sales Tax & Reverse VAT/GST Calculator",
    "shortName": "Sales Tax / VAT",
    "category": "Finance",
    "icon": "🧾",
    "engine": "taxsplit",
    "desc": "Calculate US state/local sales tax additions or reverse-extract pre-tax subtotal from any total receipt.",
    "formula": "Total = Net × (1 + Tax%)  |  Pre-Tax Net = Total ÷ (1 + Tax%)",
    "formulaExplanation": "Multiplies net price by (1 + tax rate) for checkout totals, or divides a tax-inclusive receipt by (1 + tax rate) to find pre-tax subtotal.",
    "formulaVars": [
      [
        "Net Price",
        "Pre-tax retail or invoice subtotal"
      ],
      [
        "Tax %",
        "Combined state, county, and municipal tax rate"
      ]
    ],
    "examples": [
      {
        "title": "8.25% Combined US State & Local Sales Tax",
        "text": "A $1,200 laptop with 8.25% sales tax adds $99.00 tax for a $1,299.00 final total."
      },
      {
        "title": "Reverse Extracting Tax from a $540 Receipt",
        "text": "At 8% tax, $540 ÷ 1.08 = $500.00 pre-tax amount and $40.00 tax."
      }
    ],
    "seoGuide": "Calculate checkout totals and bookkeeping tax splits accurately.",
    "faqs": [
      {
        "q": "Which US states have 0% state sales tax?",
        "a": "Alaska, Delaware, Montana, New Hampshire, and Oregon levy no statewide sales tax."
      }
    ]
  },
  {
    "slug": "discount-sale-price-calculator",
    "name": "Discount & Retail Markdown Calculator",
    "shortName": "Discount Calculator",
    "category": "Finance",
    "icon": "🏷️",
    "engine": "discount",
    "desc": "Calculate final sale price and exact dollar savings on retail markdowns and promo codes.",
    "formula": "Sale Price = Original Price × (1 − Discount%/100)",
    "formulaExplanation": "Subtracts the percentage markdown from the original retail price to show exact dollars saved.",
    "formulaVars": [
      [
        "Original Price",
        "MSRP or regular shelf price"
      ],
      [
        "Discount %",
        "Promotional percentage off"
      ]
    ],
    "examples": [
      {
        "title": "35% Off a $240 Jacket",
        "text": "35% off $240 saves $84.00, lowering the price to $156.00."
      },
      {
        "title": "20% Off a $1,500 Appliance",
        "text": "20% off $1,500 saves $300.00 for a $1,200.00 sale price."
      }
    ],
    "seoGuide": "Verify retail sale discounts and wholesale markdowns in seconds.",
    "faqs": [
      {
        "q": "How do stacked discounts work?",
        "a": "20% off followed by an extra 10% off equals 28% total off (0.80 × 0.90 = 0.72), not 30%."
      }
    ]
  },
  {
    "slug": "roi-investment-return-calculator",
    "name": "ROI (Return on Investment) & CAGR Calculator",
    "shortName": "ROI & CAGR",
    "category": "Finance",
    "icon": "📊",
    "engine": "roi",
    "desc": "Measure total percentage Return on Investment (ROI) and net dollar profit or loss.",
    "formula": "ROI % = [ (Final Value − Initial Cost) ÷ Initial Cost ] × 100",
    "formulaExplanation": "Divides net profit (Final Value minus Initial Cost) by Initial Cost and multiplies by 100.",
    "formulaVars": [
      [
        "Initial Cost",
        "Total capital invested including fees"
      ],
      [
        "Final Value",
        "Ending valuation or sale proceeds"
      ]
    ],
    "examples": [
      {
        "title": "$10,000 Investment Growing to $16,500",
        "text": "Net gain is $6,500, representing a +65.00% total ROI."
      },
      {
        "title": "$5,000 Ad Campaign Generating $12,500 Revenue",
        "text": "Net return is $7,500, or +150.00% ROI."
      }
    ],
    "seoGuide": "Compare investment efficiency across stocks, real estate, and business projects.",
    "faqs": [
      {
        "q": "Can ROI be negative?",
        "a": "Yes, when Final Value is less than Initial Cost, ROI shows the exact percentage loss."
      }
    ]
  },
  {
    "slug": "simple-interest-calculator",
    "name": "Simple Interest & Treasury Note Calculator",
    "shortName": "Simple Interest",
    "category": "Finance",
    "icon": "💵",
    "engine": "simpleint",
    "desc": "Compute non-compounding simple interest for short-term notes, bridge loans, and Treasury bills.",
    "formula": "I = P × r × t  |  Maturity Value = P + I",
    "formulaExplanation": "Multiplies principal (P) by annual rate (r) and time in years (t) without compounding prior interest.",
    "formulaVars": [
      [
        "P",
        "Principal amount"
      ],
      [
        "r",
        "Annual interest rate (decimal)"
      ],
      [
        "t",
        "Time duration in years"
      ]
    ],
    "examples": [
      {
        "title": "$20,000 Note at 5.0% for 3 Years",
        "text": "Earns $1,000/year ($3,000 total) for a $23,000 maturity total."
      },
      {
        "title": "$10,000 Short-Term Loan at 6% for 1 Year",
        "text": "Generates $600 in simple interest for $10,600 total repayment."
      }
    ],
    "seoGuide": "Ideal for promissory notes, short-term financing, and non-compounding contracts.",
    "faqs": [
      {
        "q": "How does simple interest differ from compound interest?",
        "a": "Simple interest applies only to original principal, whereas compound interest earns interest on accumulated interest."
      }
    ]
  },
  {
    "slug": "exponent-power-calculator",
    "name": "Exponent & Power Calculator (xⁿ & Roots Solver)",
    "shortName": "Power Calculator",
    "category": "Math",
    "badge": "Popular",
    "icon": "⚡",
    "engine": "power",
    "desc": "Calculate any base raised to an exponent (xⁿ), negative exponents, fractional roots, and scientific notation instantly.",
    "formula": "xⁿ = x × x × ... × x (n times)  |  x⁻ⁿ = 1 ÷ xⁿ",
    "formulaExplanation": "An exponent (n) tells you how many times to multiply the base (x) by itself. Negative exponents take the reciprocal (1 ÷ xⁿ), while fractional exponents like 0.5 compute roots (x^0.5 = √x).",
    "formulaVars": [
      [
        "x (Base)",
        "The base number being raised to a power"
      ],
      [
        "n (Exponent / Power)",
        "Positive, negative, or decimal exponent"
      ],
      [
        "x^(1/n)",
        "Principal nth root (e.g., 144^0.5 = 12)"
      ]
    ],
    "examples": [
      {
        "title": "Calculating 2¹⁰ (Binary Computing Power)",
        "text": "Raising base 2 to the exponent 10 multiplies 2 by itself ten times: 2¹⁰ = 1,024 (1 Kilobyte in binary)."
      },
      {
        "title": "Negative & Fractional Exponents (5⁻² and 144⁰·⁵)",
        "text": "5⁻² equals 1 ÷ 5² = 1/25 = 0.04. Raising 144 to the 0.5 power computes √144 = 12."
      }
    ],
    "seoGuide": "The iLovesCalc Exponent & Power Calculator handles large positive powers, negative reciprocals, decimal exponents, and scientific notation with automatic overflow protection.",
    "faqs": [
      {
        "q": "What is any non-zero number raised to the power of 0?",
        "a": "By the Zero Exponent Rule, x⁰ = 1 for any non-zero number x."
      },
      {
        "q": "How do you calculate a negative exponent?",
        "a": "Take the reciprocal of the positive power: x⁻ⁿ = 1 / xⁿ (for example, 10⁻³ = 1 / 1,000 = 0.001)."
      },
      {
        "q": "What does a fractional power like x^0.5 mean?",
        "a": "A power of 0.5 (or 1/2) equals the square root √x, and 1/3 equals the cube root ∛x."
      }
    ]
  },
  {
    "slug": "ratio-proportion-calculator",
    "name": "Ratio & Proportion Calculator (A:B = C:D Solver)",
    "shortName": "Ratio Calculator",
    "category": "Math",
    "badge": "Math Solver",
    "icon": "⚖️",
    "engine": "ratio",
    "desc": "Solve proportions (A : B = C : D), simplify ratios to lowest integer terms, and scale screen resolutions or recipes.",
    "formula": "A / B = C / D  ⇒  D = (B × C) ÷ A",
    "formulaExplanation": "To solve A : B = C : D for unknown D, cross-multiply B × C and divide by A. To simplify A : B, divide both integers by their Greatest Common Divisor (GCD).",
    "formulaVars": [
      [
        "A : B",
        "Known baseline ratio (e.g., 16 : 9 or 3 : 4)"
      ],
      [
        "C : D",
        "Scaled proportion solving for unknown D"
      ],
      [
        "GCD Simplification",
        "Reduces whole-number ratios to lowest terms"
      ]
    ],
    "examples": [
      {
        "title": "Scaling a 16:9 Display Ratio to 1920px Width",
        "text": "Given 16 : 9 = 1920 : D, cross-multiplying solves D = (9 × 1920) ÷ 16 = 1,080 pixels (1920×1080 Full HD)."
      },
      {
        "title": "Simplifying a 24 : 36 Ratio",
        "text": "Dividing both 24 and 36 by their Greatest Common Divisor (12) simplifies the ratio to 2 : 3."
      }
    ],
    "seoGuide": "Essential for algebra proportions, SAT/ACT math prep, video aspect ratios, culinary scaling, and financial ratios.",
    "faqs": [
      {
        "q": "How do you solve A : B = C : D when D is unknown?",
        "a": "Cross-multiply B and C, then divide by A: D = (B × C) ÷ A."
      },
      {
        "q": "How do you reduce a ratio to simplest form?",
        "a": "Divide both sides of the ratio by their Greatest Common Divisor (GCD)."
      }
    ]
  },
  {
    "slug": "percentage-calculator",
    "name": "Percentage Calculator (3-in-1 Math Solver)",
    "shortName": "Percentage",
    "category": "Math",
    "badge": "Essential",
    "icon": "%",
    "engine": "percentage",
    "desc": "Calculate X% of Y and measure percentage increase or decrease between any two values.",
    "formula": "Part = (P ÷ 100) × Whole  |  % Change = [ (New − Old) ÷ |Old| ] × 100",
    "formulaExplanation": "Converts a percentage into a decimal (P ÷ 100) to find parts of a whole, or divides the difference between New and Old values by the original value.",
    "formulaVars": [
      [
        "P",
        "Percentage rate"
      ],
      [
        "Old / New",
        "Initial and final values for growth or decline"
      ]
    ],
    "examples": [
      {
        "title": "Finding 20% of $450",
        "text": "(20 ÷ 100) × 450 = $90.00."
      },
      {
        "title": "Portfolio Growth from $42,000 to $51,240",
        "text": "((51,240 − 42,000) ÷ 42,000) × 100 = +22.00% gain."
      }
    ],
    "seoGuide": "Fast percentage math for grades, discounts, financial returns, and data analysis.",
    "faqs": [
      {
        "q": "Why does a 20% loss require a 25% gain to recover?",
        "a": "A 20% drop on $100 leaves $80, and $20 is 25% of the new $80 base."
      }
    ]
  },
  {
    "slug": "quadratic-equation-solver",
    "name": "Quadratic Equation Solver (ax² + bx + c = 0)",
    "shortName": "Quadratic Solver",
    "category": "Math",
    "icon": "📐",
    "engine": "quadratic",
    "desc": "Solve any quadratic equation for real or complex roots, discriminant (Δ), and parabola vertex coordinates.",
    "formula": "x = [ −b ± √(b² − 4ac) ] ÷ (2a)",
    "formulaExplanation": "Evaluates the discriminant Δ = b² − 4ac to determine whether the parabola has two real roots (Δ > 0), one repeated real root (Δ = 0), or two complex conjugate roots (Δ < 0).",
    "formulaVars": [
      [
        "a, b, c",
        "Quadratic, linear, and constant coefficients (a ≠ 0)"
      ],
      [
        "Δ = b² − 4ac",
        "Discriminant determining root type"
      ]
    ],
    "examples": [
      {
        "title": "Solving 2x² − 7x + 3 = 0",
        "text": "Discriminant Δ = (−7)² − 4(2)(3) = 25, giving real roots x₁ = 3 and x₂ = 0.5."
      },
      {
        "title": "Complex Roots for x² + 4x + 8 = 0",
        "text": "Δ = 16 − 32 = −16, yielding complex conjugate roots x = −2 ± 2i."
      }
    ],
    "seoGuide": "Built for US Algebra I, Algebra II, Pre-Calculus, and SAT/ACT exam preparation.",
    "faqs": [
      {
        "q": "What if coefficient a equals 0?",
        "a": "When a = 0, the equation is linear (bx + c = 0) with a single root x = −c/b."
      }
    ]
  },
  {
    "slug": "standard-deviation-statistics-calculator",
    "name": "Mean, Median & Standard Deviation Calculator",
    "shortName": "Stats & Std Dev",
    "category": "Math",
    "icon": "📉",
    "engine": "stats",
    "desc": "Compute arithmetic mean, median, sample standard deviation, and sum from any list of numbers.",
    "formula": "s = √[ Σ(xᵢ − x̄)² ÷ (N − 1) ]",
    "formulaExplanation": "Measures the average spread of data points around the sample mean (x̄) using Bessel’s correction (N − 1).",
    "formulaVars": [
      [
        "x̄",
        "Arithmetic mean (average) of the dataset"
      ],
      [
        "s",
        "Sample standard deviation"
      ],
      [
        "N",
        "Total count of numbers"
      ]
    ],
    "examples": [
      {
        "title": "SAT Math Scores [580, 620, 640, 660, 700]",
        "text": "Mean = 640, Median = 640, and Sample Standard Deviation = 44.72."
      },
      {
        "title": "Monthly Sales [$12k, $15k, $14k, $19k]",
        "text": "Mean = $15.0k, Median = $14.5k, Sample Std Dev = $2.94k."
      }
    ],
    "seoGuide": "Analyze test scores, financial volatility, and experimental measurements quickly.",
    "faqs": [
      {
        "q": "What is the difference between Mean and Median?",
        "a": "Mean is the arithmetic average, while Median is the exact middle value when sorted."
      }
    ]
  },
  {
    "slug": "lcm-gcd-calculator",
    "name": "LCM & GCD (GCF) Calculator",
    "shortName": "LCM & GCD",
    "category": "Math",
    "icon": "🔢",
    "engine": "lcmgcd",
    "desc": "Find the Least Common Multiple (LCM) and Greatest Common Factor/Divisor (GCF/GCD) using Euclid’s algorithm.",
    "formula": "LCM(a, b) = |a × b| ÷ GCD(a, b)",
    "formulaExplanation": "Uses the Euclidean algorithm to compute GCD(a, b) and divides |a × b| by GCD to find LCM.",
    "formulaVars": [
      [
        "GCD / GCF",
        "Greatest Common Divisor dividing both integers evenly"
      ],
      [
        "LCM",
        "Smallest positive integer divisible by both numbers"
      ]
    ],
    "examples": [
      {
        "title": "Integers 24 and 36",
        "text": "GCF/GCD(24, 36) = 12, and LCM(24, 36) = 72."
      },
      {
        "title": "Integers 15 and 25",
        "text": "GCF/GCD(15, 25) = 5, and LCM(15, 25) = 75."
      }
    ],
    "seoGuide": "Find common denominators for fractions and simplify algebraic expressions effortlessly.",
    "faqs": [
      {
        "q": "Are GCF and GCD identical?",
        "a": "Yes, Greatest Common Factor (GCF) and Greatest Common Divisor (GCD) mean the exact same value."
      }
    ]
  },
  {
    "slug": "area-volume-geometry-calculator",
    "name": "Area, Perimeter & Circle Geometry Calculator",
    "shortName": "Area & Geometry",
    "category": "Math",
    "icon": "🧊",
    "engine": "geometry",
    "desc": "Calculate rectangle square footage area, perimeter, and circle area for math and home projects.",
    "formula": "Rectangle Area = L × W  |  Perimeter = 2(L + W)  |  Circle Area = πr²",
    "formulaExplanation": "Computes 2D surface area and boundary perimeter from length, width, or radius inputs.",
    "formulaVars": [
      [
        "L, W",
        "Length and width in feet, inches, or meters"
      ],
      [
        "r",
        "Circle radius"
      ]
    ],
    "examples": [
      {
        "title": "12 ft × 15 ft Room Flooring",
        "text": "Area = 180 sq ft of flooring; Perimeter = 54 linear feet of baseboard."
      },
      {
        "title": "Circular Patio with 10 ft Radius",
        "text": "Area = π × 10² = 314.16 sq ft."
      }
    ],
    "seoGuide": "Estimate room square footage, fencing, and geometry homework problems.",
    "faqs": [
      {
        "q": "How much extra flooring should I order for waste?",
        "a": "Add 10% overage to net room square footage for cuts and waste."
      }
    ]
  },
  {
    "slug": "random-number-generator",
    "name": "Cryptographic Random Number Generator",
    "shortName": "Random Number",
    "category": "Math",
    "icon": "🎲",
    "engine": "random",
    "desc": "Generate unbiased random integers within any Min–Max range powered by Web Crypto API.",
    "formula": "Uniform Discrete Distribution over [Min, Max]",
    "formulaExplanation": "Draws hardware-seeded entropy via window.crypto.getRandomValues() to select an integer with uniform probability.",
    "formulaVars": [
      [
        "Min / Max",
        "Inclusive lower and upper integer bounds"
      ]
    ],
    "examples": [
      {
        "title": "Raffle Winner Between 1 and 500",
        "text": "Generates an unbiased integer between 1 and 500 inclusive."
      },
      {
        "title": "Simulating a 20-Sided Die (1 to 20)",
        "text": "Set Min = 1 and Max = 20 for fair tabletop or probability rolls."
      }
    ],
    "seoGuide": "True cryptographic randomness for giveaways, classroom selections, and simulations.",
    "faqs": [
      {
        "q": "Are Min and Max both included?",
        "a": "Yes, both endpoints can be selected with equal probability."
      }
    ]
  },
  {
    "slug": "bmi-calculator",
    "name": "BMI (Body Mass Index) Calculator",
    "shortName": "BMI Calculator",
    "category": "Health",
    "badge": "Popular",
    "icon": "⚖️",
    "engine": "bmi",
    "desc": "Calculate adult Body Mass Index using US Imperial (lbs, ft/in) units with CDC weight category and healthy weight range.",
    "formula": "BMI = [ Weight (lbs) ÷ Height (inches)² ] × 703",
    "formulaExplanation": "Divides body weight in pounds by total height in inches squared and multiplies by 703 to classify adult weight-for-height using CDC guidelines.",
    "formulaVars": [
      [
        "Weight",
        "Body weight in US pounds (lbs)"
      ],
      [
        "Height",
        "Total standing height in inches (Feet × 12 + Inches)"
      ],
      [
        "703",
        "CDC Imperial conversion factor"
      ]
    ],
    "examples": [
      {
        "title": "5′10″ Adult Weighing 170 lbs",
        "text": "Height = 70 inches. BMI = (170 ÷ 4,900) × 703 = 24.4 (CDC Normal Weight: 18.5–24.9)."
      },
      {
        "title": "5′5″ Adult Weighing 140 lbs",
        "text": "Height = 65 inches. BMI = (140 ÷ 4,225) × 703 = 23.3 (Normal Weight)."
      }
    ],
    "seoGuide": "A quick, standard screening indicator for adult weight categories alongside waist circumference and body composition.",
    "faqs": [
      {
        "q": "What is the CDC normal BMI range for adults?",
        "a": "A BMI between 18.5 and 24.9 is categorized as Normal/Healthy Weight."
      }
    ]
  },
  {
    "slug": "calorie-bmr-calculator",
    "name": "Daily Calorie & BMR (TDEE) Calculator",
    "shortName": "Calorie & BMR",
    "category": "Health",
    "badge": "Fitness",
    "icon": "🔥",
    "engine": "bmr",
    "desc": "Estimate Basal Metabolic Rate (Mifflin-St Jeor) and Total Daily Energy Expenditure (TDEE) for fat loss or muscle gain.",
    "formula": "BMR = (10 × kg) + (6.25 × cm) − (5 × age) + s",
    "formulaExplanation": "Computes resting 24-hour calorie burn (BMR) via Mifflin-St Jeor and multiplies by your daily activity factor to determine maintenance TDEE.",
    "formulaVars": [
      [
        "BMR",
        "Calories burned at complete rest over 24 hours"
      ],
      [
        "TDEE",
        "Total Daily Energy Expenditure (BMR × Activity Multiplier)"
      ]
    ],
    "examples": [
      {
        "title": "32-Year-Old Active Male (180 lbs, 5′11″)",
        "text": "Maintenance TDEE is ~2,805 kcal/day; a 500-calorie deficit (~2,305 kcal/day) supports ~1 lb/week fat loss."
      },
      {
        "title": "28-Year-Old Lightly Active Female (140 lbs, 5′5″)",
        "text": "Resting BMR is ~1,383 kcal/day and maintenance TDEE is ~1,902 kcal/day."
      }
    ],
    "seoGuide": "Plan evidence-based calorie targets for weight loss, maintenance, or lean muscle building.",
    "faqs": [
      {
        "q": "How many calories equal 1 pound of body weight?",
        "a": "Approximately 3,500 calories—meaning a 500 kcal/day deficit equals roughly 1 pound per week."
      }
    ]
  },
  {
    "slug": "daily-water-intake-calculator",
    "name": "Daily Water & Hydration Calculator",
    "shortName": "Water Intake",
    "category": "Health",
    "icon": "💧",
    "engine": "water",
    "desc": "Calculate recommended daily water intake in US fluid ounces (fl oz), cups, and liters based on weight and exercise.",
    "formula": "Daily Ounces = (Weight in lbs × 0.5) + (Workout Minutes ÷ 30 × 12)",
    "formulaExplanation": "Starts with 0.5 fluid ounces per pound of body weight and adds 12 fl oz for every 30 minutes of exercise.",
    "formulaVars": [
      [
        "Baseline",
        "0.5 fluid ounces per pound of body weight"
      ],
      [
        "Exercise",
        "+12 fl oz per 30 minutes of physical activity"
      ]
    ],
    "examples": [
      {
        "title": "160 lb Adult Exercising 45 Minutes",
        "text": "80 oz baseline + 18 oz workout hydration = 98 fl oz (~12.3 US cups or 2.9 liters) per day."
      },
      {
        "title": "140 lb Desk Worker (0 Workout Minutes)",
        "text": "140 × 0.5 = 70 fl oz (~8.8 US cups) daily."
      }
    ],
    "seoGuide": "Stay hydrated for optimal focus, digestion, and workout recovery.",
    "faqs": [
      {
        "q": "How many fluid ounces are in 1 US cup?",
        "a": "1 US customary cup equals 8 fluid ounces."
      }
    ]
  },
  {
    "slug": "ideal-body-weight-calculator",
    "name": "Ideal Body Weight (Devine Formula) Calculator",
    "shortName": "Ideal Weight",
    "category": "Health",
    "icon": "🩺",
    "engine": "idealweight",
    "desc": "Estimate healthy target weight ranges by height using clinical medical reference formulas.",
    "formula": "Male: 110.2 lbs + 5.07 lbs/in over 5 ft | Female: 100.3 lbs + 5.07 lbs/in over 5 ft",
    "formulaExplanation": "Applies the clinical Devine reference equation for standing heights above 5 feet (60 inches).",
    "formulaVars": [
      [
        "5 ft Base",
        "60 inches baseline height"
      ],
      [
        "5.07 lbs/in",
        "Incremental weight allowance per inch above 5 feet"
      ]
    ],
    "examples": [
      {
        "title": "5′8″ (68 Inches) Adult",
        "text": "Clinical midpoint weight is ~141 lbs for females and ~151 lbs for males."
      },
      {
        "title": "6′0″ (72 Inches) Adult",
        "text": "Clinical midpoint weight is ~161 lbs for females and ~171 lbs for males."
      }
    ],
    "seoGuide": "A quick clinical reference range to pair with BMI and body composition metrics.",
    "faqs": [
      {
        "q": "Does athletic muscle mass affect ideal weight?",
        "a": "Yes, strength athletes frequently weigh above clinical midpoints while remaining lean."
      }
    ]
  },
  {
    "slug": "target-heart-rate-calculator",
    "name": "Target Heart Rate & Zone 2 Cardio Calculator",
    "shortName": "Heart Rate Zones",
    "category": "Health",
    "icon": "❤️",
    "engine": "heartrate",
    "desc": "Compute maximum heart rate and Zone 2 aerobic fat-burn BPM ranges by age.",
    "formula": "Max HR = 220 − Age  |  Zone 2 = 60%–70% of Max HR",
    "formulaExplanation": "Estimates age-predicted maximum heart rate and calculates aerobic Zone 2 (60%–70%) and cardio Zone 3–4 (70%–85%) BPM targets.",
    "formulaVars": [
      [
        "Max HR",
        "Estimated maximum beats per minute (220 − Age)"
      ],
      [
        "Zone 2",
        "60%–70% Max HR for aerobic endurance"
      ]
    ],
    "examples": [
      {
        "title": "40-Year-Old Runner",
        "text": "Max HR = 180 BPM; Zone 2 aerobic training sits at 108–126 BPM."
      },
      {
        "title": "25-Year-Old Cyclist",
        "text": "Max HR = 195 BPM; Zone 2 sits at 117–137 BPM."
      }
    ],
    "seoGuide": "Optimize cardiovascular workouts and aerobic base conditioning.",
    "faqs": [
      {
        "q": "What is the Zone 2 talk test?",
        "a": "In Zone 2, you can speak in full sentences comfortably while exercising."
      }
    ]
  },
  {
    "slug": "daily-protein-intake-calculator",
    "name": "Daily Protein Intake Calculator",
    "shortName": "Protein Intake",
    "category": "Health",
    "icon": "🥗",
    "engine": "protein",
    "desc": "Calculate daily protein grams for general wellness, weight loss, or strength training.",
    "formula": "Protein (g) = Weight (lbs) × Multiplier (0.36 to 0.90 g/lb)",
    "formulaExplanation": "Multiplies body weight in pounds by an activity-specific protein factor ranging from the USDA RDA (0.36 g/lb) up to athletic hypertrophy targets (0.8–0.9 g/lb).",
    "formulaVars": [
      [
        "0.36 g/lb",
        "USDA RDA minimum for sedentary adults"
      ],
      [
        "0.70–0.90 g/lb",
        "Target for strength training & lean mass retention"
      ]
    ],
    "examples": [
      {
        "title": "175 lb Strength-Training Adult (0.8 g/lb)",
        "text": "Target intake is 140g protein/day (~35g across 4 meals)."
      },
      {
        "title": "150 lb Sedentary Adult (0.4 g/lb)",
        "text": "Target intake is 60g protein/day."
      }
    ],
    "seoGuide": "Plan daily meal protein targets for muscle recovery and satiety.",
    "faqs": [
      {
        "q": "What is the USDA minimum protein RDA?",
        "a": "0.8 grams per kilogram of body weight, or 0.36 grams per pound."
      }
    ]
  },
  {
    "slug": "length-converter",
    "name": "Length Converter (Feet, Inches, Miles, Meters, km)",
    "shortName": "Length Converter",
    "category": "Converters",
    "badge": "US / Metric",
    "icon": "📏",
    "engine": "length",
    "desc": "Convert US Customary feet and inches into meters, centimeters, and inches.",
    "formula": "1 ft = 12 in = 0.3048 m (exact)",
    "formulaExplanation": "Applies the exact international treaty conversion of 1 foot = 0.3048 meters (1 inch = 2.54 cm).",
    "formulaVars": [
      [
        "1 inch",
        "Exactly 2.54 centimeters"
      ],
      [
        "1 foot",
        "12 inches = 0.3048 meters"
      ]
    ],
    "examples": [
      {
        "title": "Converting 6 Feet 0 Inches to Meters",
        "text": "6 feet equals 72 inches, 1.8288 meters, or 182.88 cm."
      },
      {
        "title": "Converting 5 Feet 9 Inches",
        "text": "5′9″ equals 69 inches or 1.7526 meters."
      }
    ],
    "seoGuide": "Accurate US Customary to Metric length conversions for height, engineering, and travel.",
    "faqs": [
      {
        "q": "How many feet are in 1 mile?",
        "a": "5,280 feet (1,609.344 meters)."
      }
    ]
  },
  {
    "slug": "weight-mass-converter",
    "name": "Weight & Mass Converter (lbs, oz, kg, grams)",
    "shortName": "Weight & Mass",
    "category": "Converters",
    "icon": "🏋️",
    "engine": "weight",
    "desc": "Convert US pounds (lbs) and ounces (oz) to kilograms (kg) and grams (g).",
    "formula": "1 lb = 16 oz = 0.45359237 kg (exact)",
    "formulaExplanation": "Converts US avoirdupois pounds and ounces into metric kilograms and grams using exact NIST factors.",
    "formulaVars": [
      [
        "1 lb",
        "0.45359237 kilograms"
      ],
      [
        "1 oz",
        "28.3495 grams"
      ]
    ],
    "examples": [
      {
        "title": "50 lb Airline Checked Bag Limit",
        "text": "50 lbs equals 22.68 kg (22,680 grams)."
      },
      {
        "title": "1 lb 8 oz Package",
        "text": "1.5 lbs equals 0.680 kg or 680 grams."
      }
    ],
    "seoGuide": "Convert luggage weights, shipping parcels, and gym weights between lbs and kg.",
    "faqs": [
      {
        "q": "How many pounds are in 1 kilogram?",
        "a": "Approximately 2.20462 lbs."
      }
    ]
  },
  {
    "slug": "temperature-converter",
    "name": "Temperature Converter (°F, °C, Kelvin)",
    "shortName": "Temperature",
    "category": "Converters",
    "icon": "🌡️",
    "engine": "temp",
    "desc": "Convert US Fahrenheit (°F) to Celsius (°C) and Kelvin (K) for weather, baking, and science.",
    "formula": "°C = (°F − 32) × 5/9  |  K = °C + 273.15",
    "formulaExplanation": "Subtracts 32 from Fahrenheit and multiplies by 5/9 to obtain Celsius, then adds 273.15 for absolute Kelvin.",
    "formulaVars": [
      [
        "32 °F / 0 °C",
        "Freezing point of water"
      ],
      [
        "212 °F / 100 °C",
        "Boiling point of water"
      ]
    ],
    "examples": [
      {
        "title": "72 °F Room Temperature",
        "text": "72 °F equals 22.22 °C (295.37 K)."
      },
      {
        "title": "350 °F Oven Baking Temperature",
        "text": "350 °F equals 176.67 °C."
      }
    ],
    "seoGuide": "Instant weather, cooking, and laboratory temperature conversions.",
    "faqs": [
      {
        "q": "What is normal human body temperature?",
        "a": "98.6 °F equals 37.0 °C."
      }
    ]
  },
  {
    "slug": "digital-storage-converter",
    "name": "Digital Storage Converter (MB, GB, TB, GiB)",
    "shortName": "Digital Storage",
    "category": "Converters",
    "icon": "💾",
    "engine": "storage",
    "desc": "Convert gigabytes into megabytes, decimal terabytes (TB), and binary gibibytes (GiB).",
    "formula": "1 TB = 1,000 GB (Decimal)  |  1 GiB = 10⁹ ÷ 2³⁰ GB (Binary)",
    "formulaExplanation": "Shows both SI decimal capacity used by drive manufacturers and binary GiB capacity reported by operating systems.",
    "formulaVars": [
      [
        "Decimal GB/TB",
        "Base-1000 storage standard"
      ],
      [
        "Binary GiB",
        "Base-1024 operating system memory unit"
      ]
    ],
    "examples": [
      {
        "title": "512 GB Laptop SSD",
        "text": "512 GB = 512,000 MB = 0.512 TB = 476.84 GiB usable OS space."
      },
      {
        "title": "2,000 GB (2 TB) External Drive",
        "text": "2,000 GB = 2.000 TB = 1,862.65 GiB."
      }
    ],
    "seoGuide": "Understand exact SSD, cloud storage, and file size conversions.",
    "faqs": [
      {
        "q": "Why does a 512 GB SSD show ~477 GB in Windows?",
        "a": "Because Windows reports binary GiB (1024³ bytes) while drive makers advertise decimal GB (1000³ bytes)."
      }
    ]
  },
  {
    "slug": "speed-converter",
    "name": "Speed Converter (mph, km/h, m/s, knots)",
    "shortName": "Speed Converter",
    "category": "Converters",
    "icon": "🚀",
    "engine": "speed",
    "desc": "Convert US miles per hour (mph) to kilometers per hour (km/h), meters per second, and knots.",
    "formula": "1 mph = 1.609344 km/h = 0.44704 m/s",
    "formulaExplanation": "Multiplies mph by 1.609344 for km/h, 0.44704 for m/s, and 0.868976 for nautical knots.",
    "formulaVars": [
      [
        "mph",
        "Miles per hour (US highway standard)"
      ],
      [
        "knots",
        "Nautical miles per hour"
      ]
    ],
    "examples": [
      {
        "title": "65 mph US Interstate Highway Speed",
        "text": "65 mph equals 104.61 km/h, 29.06 m/s, or 56.48 knots."
      },
      {
        "title": "100 mph Pitch or Wind Speed",
        "text": "100 mph equals 160.93 km/h or 86.90 knots."
      }
    ],
    "seoGuide": "Convert automotive, aviation, marine, and physics velocity units.",
    "faqs": [
      {
        "q": "How fast is 60 mph in feet per second?",
        "a": "60 mph equals 88 feet per second."
      }
    ]
  },
  {
    "slug": "land-area-converter",
    "name": "Real Estate & Land Area Converter (Sq Ft, Acres, Hectares)",
    "shortName": "Land Area",
    "category": "Converters",
    "icon": "🏡",
    "engine": "areaunit",
    "desc": "Convert Square Feet (sq ft) into Acres, Square Yards, and Square Meters for US real estate.",
    "formula": "1 Acre = 43,560 sq ft = 4,840 sq yd = 4,046.86 sq m",
    "formulaExplanation": "Divides total square feet by 43,560 to compute US acres and converts into square yards and square meters.",
    "formulaVars": [
      [
        "1 Acre",
        "43,560 square feet"
      ],
      [
        "1 Sq Yard",
        "9 square feet"
      ]
    ],
    "examples": [
      {
        "title": "10,890 Sq Ft Suburban Lot",
        "text": "10,890 sq ft equals exactly 0.25 Acres (a quarter-acre lot) or 1,011.7 sq meters."
      },
      {
        "title": "43,560 Sq Ft Parcel",
        "text": "Equals 1.0000 Acre or 4,840 sq yards."
      }
    ],
    "seoGuide": "Compare US residential lot sizes and land acreage listings accurately.",
    "faqs": [
      {
        "q": "How many square feet are in 1 acre?",
        "a": "43,560 square feet."
      }
    ]
  },
  {
    "slug": "age-calculator",
    "name": "Exact Age & Birthday Milestone Calculator",
    "shortName": "Age Calculator",
    "category": "Other",
    "badge": "Popular",
    "icon": "🎂",
    "engine": "age",
    "desc": "Calculate exact chronological age in years and total weeks lived for milestones and paperwork.",
    "formula": "Age = Current Calendar Year − Birth Year (Month/Day Adjusted)",
    "formulaExplanation": "Subtracts birth year from the current year and adjusts by 1 if your birthday month has not yet passed.",
    "formulaVars": [
      [
        "Milestones",
        "US driving (16), voting (18), IRA (59½), Social Security (62/67), Medicare (65)"
      ]
    ],
    "examples": [
      {
        "title": "Born June 1995",
        "text": "Calculates exact completed years and ~1,612+ weeks lived."
      },
      {
        "title": "Born November 1961",
        "text": "Verifies eligibility milestone for Medicare at age 65."
      }
    ],
    "seoGuide": "Instant chronological age verification with zero personal data stored.",
    "faqs": [
      {
        "q": "At what age does standard US Medicare eligibility start?",
        "a": "Age 65."
      }
    ]
  },
  {
    "slug": "password-generator",
    "name": "Cryptographic Strong Password Generator",
    "shortName": "Password Gen",
    "category": "Other",
    "badge": "Security",
    "icon": "🔐",
    "engine": "password",
    "desc": "Generate uncrackable, high-entropy random passwords locally in your browser using Web Crypto API.",
    "formula": "Entropy (bits) = Length × log₂(Character Pool)",
    "formulaExplanation": "Uses hardware-backed browser randomness (window.crypto.getRandomValues) so passwords never leave your device.",
    "formulaVars": [
      [
        "18+ Chars",
        "~118+ bits of entropy — immune to brute-force cracking"
      ]
    ],
    "examples": [
      {
        "title": "18-Character Banking & 401(k) Password",
        "text": "Produces ~118 bits of cryptographic entropy using uppercase, lowercase, digits, and symbols."
      },
      {
        "title": "24-Character Master Vault Password",
        "text": "Generates ~157 bits of entropy completely offline in browser memory."
      }
    ],
    "seoGuide": "Create strong, unique passwords for banking, email, and cloud accounts.",
    "faqs": [
      {
        "q": "Are generated passwords ever sent over the internet?",
        "a": "No, 100% of generation runs locally inside your browser."
      }
    ]
  },
  {
    "slug": "word-character-counter",
    "name": "Word, Character & Reading Time Counter",
    "shortName": "Word Counter",
    "category": "Other",
    "icon": "📝",
    "engine": "wordcount",
    "desc": "Count words, characters, sentences, and estimated reading time in real time.",
    "formula": "Reading Time = Total Words ÷ 225 WPM",
    "formulaExplanation": "Counts whitespace-delimited words, exact characters, sentence endings, and reading time at 225 words per minute.",
    "formulaVars": [
      [
        "225 WPM",
        "Average adult silent reading speed"
      ]
    ],
    "examples": [
      {
        "title": "Checking Google Meta Description Length",
        "text": "Verify your snippet stays within 150–160 characters for clean search display."
      },
      {
        "title": "650-Word College Application Essay",
        "text": "Confirms word limit compliance and ~3 minute reading duration."
      }
    ],
    "seoGuide": "Essential writing utility for students, bloggers, and SEO editors.",
    "faqs": [
      {
        "q": "What is the ideal Google meta description length?",
        "a": "145 to 160 characters."
      }
    ]
  },
  {
    "slug": "tip-bill-splitter-calculator",
    "name": "US Restaurant Tip & Bill Splitter Calculator",
    "shortName": "Tip & Bill Split",
    "category": "Other",
    "icon": "🍽️",
    "engine": "tip",
    "desc": "Calculate standard US restaurant gratuity (15%, 18%, 20%, 25%) and split the check per person.",
    "formula": "Total = Bill × (1 + Tip%/100)",
    "formulaExplanation": "Calculates exact gratuity amount, grand total, and even 2-way split.",
    "formulaVars": [
      [
        "18%–20%",
        "Standard US sit-down dining gratuity"
      ]
    ],
    "examples": [
      {
        "title": "$148 Dinner Check with 20% Tip",
        "text": "20% tip = $29.60; Total = $177.60 ($88.80 per person split 2 ways)."
      },
      {
        "title": "$64 Lunch Check with 18% Tip",
        "text": "18% tip = $11.52; Total = $75.52."
      }
    ],
    "seoGuide": "Quick gratuity calculation for restaurants, cafes, and group dinners.",
    "faqs": [
      {
        "q": "What is standard restaurant tipping in the US?",
        "a": "18% to 20% for good sit-down service."
      }
    ]
  },
  {
    "slug": "trip-fuel-cost-calculator",
    "name": "Road Trip Gas & Fuel Cost Calculator",
    "shortName": "Gas & Trip Cost",
    "category": "Other",
    "icon": "⛽",
    "engine": "fuel",
    "desc": "Calculate gallons of gasoline needed and total fuel expense using trip miles and vehicle MPG.",
    "formula": "Fuel Cost = (Miles ÷ MPG) × Price per Gallon",
    "formulaExplanation": "Divides total trip distance by vehicle fuel economy (MPG) to determine gallons required and total fuel budget.",
    "formulaVars": [
      [
        "MPG",
        "Vehicle miles per gallon fuel economy"
      ]
    ],
    "examples": [
      {
        "title": "450-Mile Highway Trip at 28 MPG",
        "text": "Uses 16.07 gallons, costing ~$55.45 at $3.45/gallon."
      },
      {
        "title": "1,200-Mile Cross-State Road Trip at 32 MPG",
        "text": "Uses 37.50 gallons, costing ~$129.38 at $3.45/gallon."
      }
    ],
    "seoGuide": "Budget US interstate drives and split fuel costs fairly among passengers.",
    "faqs": [
      {
        "q": "How can I improve highway MPG?",
        "a": "Keep tires properly inflated and maintain steady cruising speeds around 55–65 mph."
      }
    ]
  },
  {
    "slug": "days-between-dates-calculator",
    "name": "Days & Business Weekdays Counter",
    "shortName": "Date Difference",
    "category": "Other",
    "icon": "📅",
    "engine": "datediff",
    "desc": "Convert total calendar days into weeks and estimated Monday–Friday business weekdays.",
    "formula": "Weeks = Days ÷ 7  |  Weekdays ≈ Days × (5/7)",
    "formulaExplanation": "Converts calendar days into weeks and estimates standard Monday–Friday business working days.",
    "formulaVars": [
      [
        "Business Days",
        "Monday through Friday workdays"
      ]
    ],
    "examples": [
      {
        "title": "90-Day Escrow or Notice Period",
        "text": "90 calendar days equals 12.9 weeks and ~64 business weekdays."
      },
      {
        "title": "30-Day Billing Cycle",
        "text": "30 days equals 4.3 weeks and ~21 business weekdays."
      }
    ],
    "seoGuide": "Plan project timelines, escrow periods, and sprint schedules.",
    "faqs": [
      {
        "q": "How many weeks are in 90 days?",
        "a": "12 weeks and 6 days (12.86 weeks)."
      }
    ]
  },
  {
    "slug": "electricity-bill-cost-calculator",
    "name": "Appliance Electricity & kWh Cost Calculator",
    "shortName": "Electricity Cost",
    "category": "Other",
    "icon": "🔌",
    "engine": "electricity",
    "desc": "Estimate monthly and annual utility bill cost for any appliance based on wattage and daily runtime.",
    "formula": "Monthly Cost = (Watts ÷ 1,000) × Hours/Day × 30 × $/kWh",
    "formulaExplanation": "Converts appliance wattage into kilowatts (kW), multiplies by monthly operating hours to get kWh, and multiplies by average US residential electricity rates ($0.17/kWh).",
    "formulaVars": [
      [
        "kWh",
        "Kilowatt-hours billed by your electric utility"
      ]
    ],
    "examples": [
      {
        "title": "1,500W Space Heater Running 6 Hours/Day",
        "text": "Consumes 270 kWh/month, costing ~$45.90/month ($550.80/year)."
      },
      {
        "title": "200W Gaming PC Running 4 Hours/Day",
        "text": "Consumes 24 kWh/month, costing ~$4.08/month."
      }
    ],
    "seoGuide": "Identify high-energy household appliances and lower monthly electric bills.",
    "faqs": [
      {
        "q": "What is the average US residential electricity rate?",
        "a": "Approximately $0.16 to $0.18 per kWh."
      }
    ]
  },
  {
    "slug": "basic-calculator",
    "name": "Basic Calculator",
    "shortName": "Basic Calculator",
    "category": "Math",
    "badge": "Tool",
    "icon": "＋",
    "engine": "special",
    "desc": "A clean four-function calculator for everyday arithmetic."
  },
  {
    "slug": "scientific-calculator",
    "name": "Scientific Calculator",
    "shortName": "Scientific Calculator",
    "category": "Math",
    "badge": "Tool",
    "icon": "ƒx",
    "engine": "special",
    "desc": "Evaluate trigonometric, logarithmic, exponential and scientific expressions."
  },
  {
    "slug": "love-compatibility-calculator",
    "name": "Love Compatibility Calculator",
    "shortName": "Love Compatibility Calculator",
    "category": "Love",
    "badge": "Tool",
    "icon": "♡",
    "engine": "special",
    "desc": "A playful name-based compatibility score for entertainment."
  },
  {
    "slug": "love-percentage-calculator",
    "name": "Love Percentage Calculator",
    "shortName": "Love Percentage Calculator",
    "category": "Love",
    "badge": "Tool",
    "icon": "%",
    "engine": "special",
    "desc": "Generate a lighthearted love percentage for two names."
  },
  {
    "slug": "age-difference-calculator",
    "name": "Age Difference Calculator",
    "shortName": "Age Difference Calculator",
    "category": "Other",
    "badge": "Tool",
    "icon": "Δ",
    "engine": "special",
    "desc": "Compare two dates of birth and calculate the exact age gap."
  }
];
window.ORDERED_CATEGORIES = ["Finance", "Math", "Health", "Love", "Converters", "Other"];
window.CATEGORY_META = {
  "Finance": {
    "label": "Finance",
    "icon": "$",
    "desc": "Mortgage, loans, retirement, taxes, savings and everyday money math."
  },
  "Math": {
    "label": "Math",
    "icon": "∑",
    "desc": "Arithmetic, algebra, percentages, statistics, ratios and powers."
  },
  "Health": {
    "label": "Health",
    "icon": "＋",
    "desc": "Wellness estimates for BMI, calories, hydration, heart rate and nutrition."
  },
  "Love": {
    "label": "Love",
    "icon": "♡",
    "desc": "Lighthearted compatibility and date-difference tools for fun."
  },
  "Converters": {
    "label": "Converters",
    "icon": "⇄",
    "desc": "Convert everyday US customary and metric measurements."
  },
  "Other": {
    "label": "Other",
    "icon": "⋯",
    "desc": "Dates, text, passwords, trip costs and practical everyday tools."
  }
};
