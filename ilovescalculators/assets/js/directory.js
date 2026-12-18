
(() => {
  'use strict';

  // ==========================================
  // 1. CALCULATOR DIRECTORY
  // ==========================================

  const data = [
    { slug: "mortgage-loan-calculator", name: "Mortgage & Loan Payment Calculator", category: "Finance", desc: "Calculate monthly US mortgage principal & interest (P&I), total interest paid, amortization curve, and extra payment savings." },
    { slug: "401k-compound-interest-calculator", name: "401(k) & Compound Interest Calculator", category: "Finance", desc: "Forecast long-term US 401(k), Roth IRA, and index fund wealth with monthly contributions, annual step-up raises, and compound growth charts." },
    { slug: "us-federal-income-tax-calculator", name: "US Federal Income Tax & Take-Home Pay Calculator", category: "Finance", desc: "Calculate progressive US Federal income tax brackets, FICA payroll taxes (Social Security & Medicare), effective tax rate, and net take-home pay." },
    { slug: "auto-loan-calculator", name: "Auto Loan Monthly Payment Calculator", category: "Finance", desc: "Estimate monthly car loan payments, total interest, and payoff timeline across 36, 48, 60, or 72-month financing terms." },
    { slug: "credit-card-payoff-calculator", name: "Credit Card Debt Payoff Calculator", category: "Finance", desc: "Calculate months to become debt-free and total interest saved when paying off high-APR credit card balances." },
    { slug: "savings-goal-calculator", name: "High-Yield Savings & Emergency Fund Calculator", category: "Finance", desc: "Calculate how quickly monthly deposits grow in an FDIC-insured High-Yield Savings Account (HYSA)." },
    { slug: "sales-tax-gst-calculator", name: "Sales Tax & Reverse VAT/GST Calculator", category: "Finance", desc: "Calculate US state/local sales tax additions or reverse-extract pre-tax subtotal from any total receipt." },
    { slug: "discount-sale-price-calculator", name: "Discount & Retail Markdown Calculator", category: "Finance", desc: "Calculate final sale price and exact dollar savings on retail markdowns and promo codes." },
    { slug: "roi-investment-return-calculator", name: "ROI (Return on Investment) & CAGR Calculator", category: "Finance", desc: "Measure total percentage Return on Investment (ROI) and net dollar profit or loss." },
    { slug: "simple-interest-calculator", name: "Simple Interest & Treasury Note Calculator", category: "Finance", desc: "Compute non-compounding simple interest for short-term notes, bridge loans, and Treasury bills." },

    { slug: "exponent-power-calculator", name: "Exponent & Power Calculator (xⁿ & Roots Solver)", category: "Math", desc: "Calculate any base raised to an exponent (xⁿ), negative exponents, fractional roots, and scientific notation instantly." },
    { slug: "ratio-proportion-calculator", name: "Ratio & Proportion Calculator (A:B = C:D Solver)", category: "Math", desc: "Solve proportions (A : B = C : D), simplify ratios to lowest integer terms, and scale screen resolutions or recipes." },
    { slug: "percentage-calculator", name: "Percentage Calculator (3-in-1 Math Solver)", category: "Math", desc: "Calculate X% of Y and measure percentage increase or decrease between any two values." },
    { slug: "quadratic-equation-solver", name: "Quadratic Equation Solver (ax² + bx + c = 0)", category: "Math", desc: "Solve any quadratic equation for real or complex roots, discriminant (Δ), and parabola vertex coordinates." },
    { slug: "standard-deviation-statistics-calculator", name: "Mean, Median & Standard Deviation Calculator", category: "Math", desc: "Compute arithmetic mean, median, sample standard deviation, and sum from any list of numbers." },
    { slug: "lcm-gcd-calculator", name: "LCM & GCD (GCF) Calculator", category: "Math", desc: "Find the Least Common Multiple (LCM) and Greatest Common Factor/Divisor (GCF/GCD) using Euclid’s algorithm." },
    { slug: "area-volume-geometry-calculator", name: "Area, Perimeter & Circle Geometry Calculator", category: "Math", desc: "Calculate rectangle square footage area, perimeter, and circle area for math and home projects." },
    { slug: "random-number-generator", name: "Cryptographic Random Number Generator", category: "Math", desc: "Generate unbiased random integers within any Min–Max range powered by Web Crypto API." },
    { slug: "basic-calculator", name: "Basic Calculator", category: "Math", desc: "A clean four-function calculator for everyday arithmetic.", icon: "＋" },
    { slug: "scientific-calculator", name: "Scientific Calculator", category: "Math", desc: "Evaluate trigonometric, logarithmic, exponential and scientific expressions.", icon: "ƒx" },

    { slug: "bmi-calculator", name: "BMI (Body Mass Index) Calculator", category: "Health", desc: "Calculate adult Body Mass Index using US Imperial (lbs, ft/in) units with CDC weight category and healthy weight range." },
    { slug: "calorie-bmr-calculator", name: "Daily Calorie & BMR (TDEE) Calculator", category: "Health", desc: "Estimate Basal Metabolic Rate (Mifflin-St Jeor) and Total Daily Energy Expenditure (TDEE) for fat loss or muscle gain." },
    { slug: "daily-water-intake-calculator", name: "Daily Water & Hydration Calculator", category: "Health", desc: "Calculate recommended daily water intake in US fluid ounces (fl oz), cups, and liters based on weight and exercise." },
    { slug: "ideal-body-weight-calculator", name: "Ideal Body Weight (Devine Formula) Calculator", category: "Health", desc: "Estimate healthy target weight ranges by height using clinical medical reference formulas." },
    { slug: "target-heart-rate-calculator", name: "Target Heart Rate & Zone 2 Cardio Calculator", category: "Health", desc: "Compute maximum heart rate and Zone 2 aerobic fat-burn BPM ranges by age." },
    { slug: "daily-protein-intake-calculator", name: "Daily Protein Intake Calculator", category: "Health", desc: "Calculate daily protein grams for general wellness, weight loss, or strength training." },

    { slug: "length-converter", name: "Length Converter (Feet, Inches, Miles, Meters, km)", category: "Converters", desc: "Convert US Customary feet and inches into meters, centimeters, and inches." },
    { slug: "weight-mass-converter", name: "Weight & Mass Converter (lbs, oz, kg, grams)", category: "Converters", desc: "Convert US pounds (lbs) and ounces (oz) to kilograms (kg) and grams (g)." },
    { slug: "temperature-converter", name: "Temperature Converter (°F, °C, Kelvin)", category: "Converters", desc: "Convert US Fahrenheit (°F) to Celsius (°C) and Kelvin (K) for weather, baking, and science." },
    { slug: "digital-storage-converter", name: "Digital Storage Converter (MB, GB, TB, GiB)", category: "Converters", desc: "Convert gigabytes into megabytes, decimal terabytes (TB), and binary gibibytes (GiB)." },
    { slug: "speed-converter", name: "Speed Converter (mph, km/h, m/s, knots)", category: "Converters", desc: "Convert US miles per hour (mph) to kilometers per hour (km/h), meters per second, and knots." },
    { slug: "land-area-converter", name: "Real Estate & Land Area Converter (Sq Ft, Acres, Hectares)", category: "Converters", desc: "Convert Square Feet (sq ft) into Acres, Square Yards, and Square Meters for US real estate." },

    { slug: "age-calculator", name: "Exact Age & Birthday Milestone Calculator", category: "Other", desc: "Calculate exact chronological age in years and total weeks lived for milestones and paperwork." },
    { slug: "password-generator", name: "Cryptographic Strong Password Generator", category: "Other", desc: "Generate uncrackable, high-entropy random passwords locally in your browser using Web Crypto API." },
    { slug: "word-character-counter", name: "Word, Character & Reading Time Counter", category: "Other", desc: "Count words, characters, sentences, and estimated reading time in real time." },
    { slug: "tip-bill-splitter-calculator", name: "US Restaurant Tip & Bill Splitter Calculator", category: "Other", desc: "Calculate standard US restaurant gratuity (15%, 18%, 20%, 25%) and split the check per person." },
    { slug: "trip-fuel-cost-calculator", name: "Road Trip Gas & Fuel Cost Calculator", category: "Other", desc: "Calculate gallons of gasoline needed and total fuel expense using trip miles and vehicle MPG." },
    { slug: "days-between-dates-calculator", name: "Days & Business Weekdays Counter", category: "Other", desc: "Convert total calendar days into weeks and estimated Monday–Friday business weekdays." },
    { slug: "electricity-bill-cost-calculator", name: "Appliance Electricity & kWh Cost Calculator", category: "Other", desc: "Estimate monthly and annual utility bill cost for any appliance based on wattage and daily runtime." },
    { slug: "love-compatibility-calculator", name: "Love Compatibility Calculator", category: "Love", desc: "A playful name-based compatibility score for entertainment.", icon: "♡" },
    { slug: "love-percentage-calculator", name: "Love Percentage Calculator", category: "Love", desc: "Generate a lighthearted love percentage for two names.", icon: "%" },
    { slug: "age-difference-calculator", name: "Age Difference Calculator", category: "Other", desc: "Compare two dates of birth and calculate the exact age gap.", icon: "Δ" }
  ];

  // ==========================================
  // 2. SMART SEARCH KEYWORDS
  // ==========================================

  const searchAliases = {
    "mortgage-loan-calculator": "home loan house loan mortgage payment monthly payment home financing emi",
    "auto-loan-calculator": "car loan vehicle auto payment car financing",
    "percentage-calculator": "percent percentage percent of increase decrease change math",
    "bmi-calculator": "bmi body mass index body weight height healthy weight",
    "us-federal-income-tax-calculator": "tax income tax salary paycheck take home pay federal tax",
    "401k-compound-interest-calculator": "401k retirement compound interest roth ira investment growth",
    "sales-tax-gst-calculator": "sales tax gst vat reverse tax receipt",
    "discount-sale-price-calculator": "discount sale price savings coupon markdown",
    "calorie-bmr-calculator": "calories bmr tdee daily energy metabolism",
    "daily-water-intake-calculator": "water hydration drinking water fluid ounces",
    "length-converter": "length distance feet inches miles meters",
    "weight-mass-converter": "weight mass pounds lbs ounces kilograms grams",
    "temperature-converter": "temperature fahrenheit celsius kelvin weather",
    "speed-converter": "speed mph kmh kilometers miles per hour",
    "love-percentage-calculator": "love percent relationship couple compatibility",
    "tip-bill-splitter-calculator": "tip gratuity restaurant bill split",
    "trip-fuel-cost-calculator": "gas fuel petrol road trip gasoline mpg travel cost",
    "credit-card-payoff-calculator": "credit card debt payoff interest balance payment",
    "savings-goal-calculator": "savings money emergency fund deposits interest",
    "roi-investment-return-calculator": "roi return investment profit loss percentage cagr",
    "ratio-proportion-calculator": "ratio proportion fraction scale equivalent",
    "quadratic-equation-solver": "quadratic equation algebra roots polynomial",
    "exponent-power-calculator": "exponent power square cube root indices",
    "standard-deviation-statistics-calculator": "mean median average statistics standard deviation",
    "lcm-gcd-calculator": "lcm gcd gcf greatest common factor least common multiple",
    "ideal-body-weight-calculator": "ideal weight healthy body weight height",
    "target-heart-rate-calculator": "heart rate pulse cardio zone bpm",
    "daily-protein-intake-calculator": "protein grams nutrition fitness muscle",
    "password-generator": "password secure random strong password generator",
    "word-character-counter": "word count character count text reading time",
    "days-between-dates-calculator": "date days weekdays business days calendar",
    "electricity-bill-cost-calculator": "electricity energy power bill kwh appliance cost",
    "area-volume-geometry-calculator": "area perimeter geometry circle square rectangle"
  };

  // ==========================================
  // 3. SEARCH ENGINE
  // ==========================================

  function normalizeSearch(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function findMatches(query) {
    const normalizedQuery = normalizeSearch(query);

    if (!normalizedQuery) return [];

    const words = normalizedQuery.split(/\s+/);

    return data
      .map((item, index) => {
        const name = normalizeSearch(item.name);
        const category = normalizeSearch(item.category);
        const slug = normalizeSearch(item.slug);
        const desc = normalizeSearch(item.desc);
        const aliases = normalizeSearch(searchAliases[item.slug] || "");

        const searchableText =
          `${name} ${category} ${slug} ${desc} ${aliases}`;

        // All typed words must match somewhere.
        const allWordsMatch = words.every(word =>
          searchableText.includes(word)
        );

        if (!allWordsMatch) return null;

        let score = 0;

        words.forEach(word => {
          if (name.includes(word)) score += 12;
          if (slug.includes(word)) score += 9;
          if (aliases.includes(word)) score += 8;
          if (category.includes(word)) score += 5;
          if (desc.includes(word)) score += 3;
        });

        if (name.includes(normalizedQuery)) score += 15;
        if (slug.includes(normalizedQuery)) score += 10;

        return { item, score, index };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, 8)
      .map(result => result.item);
  }

  // Resolve all internal destinations from the current document's declared
  // site root. This works both on a hosted domain and when opened via file://.
  function sitePath(path) {
    const root = document.documentElement.getAttribute("data-site-root") || "";
    return root + String(path || "").replace(/^\/+/, "");
  }

  function openCalculator(item) {
    if (!item) return;
    window.location.href = sitePath("calculators/" + encodeURIComponent(item.slug));
  }

  // ==========================================
  // 4. SEARCH RESULT PANELS
  // ==========================================

  const searchInput = document.getElementById("site-search");
  const headerResults = document.getElementById("site-search-results");
  const heroInput = document.getElementById("hero-search");

  let heroResults = document.getElementById("hero-search-results");

  if (heroInput && !heroResults) {
    heroResults = document.createElement("div");
    heroResults.id = "hero-search-results";
    heroResults.className = "search-results";
    heroResults.hidden = true;

    heroResults.style.cssText =
      "position:relative;width:100%;margin-top:8px;z-index:30;";

    const heroForm = document.getElementById("hero-search-form");

    if (heroForm) {
      heroForm.insertAdjacentElement("afterend", heroResults);
    }
  }

  function renderSearchResults(query, panel) {
    if (!panel) return [];

    panel.replaceChildren();

    if (!query.trim()) {
      panel.hidden = true;
      return [];
    }

    const matches = findMatches(query);

    if (!matches.length) {
      const message = document.createElement("div");

      message.className = "search-no-results";
      message.textContent =
        "No calculators found. Try mortgage, BMI, percentage or another keyword.";

      message.style.cssText =
        "padding:14px;color:var(--muted);font-size:13px;";

      panel.appendChild(message);
      panel.hidden = false;

      return [];
    }

    matches.forEach((item, index) => {
      const link = document.createElement("a");

      link.href = sitePath("calculators/" + encodeURIComponent(item.slug));

      link.className = "search-result-item";
      link.setAttribute("role", "option");
      link.dataset.index = String(index);

      link.style.cssText =
        "display:block;padding:11px 14px;" +
        "text-decoration:none;" +
        "border-bottom:1px solid var(--line);" +
        "color:var(--ink);";

      const title = document.createElement("strong");
      title.textContent = item.name;

      const detail = document.createElement("span");
      detail.textContent = item.category + " · Open calculator";

      detail.style.cssText =
        "display:block;color:var(--muted);" +
        "font-size:11px;margin-top:3px;";

      link.append(title, detail);
      panel.appendChild(link);
    });

    panel.hidden = false;

    return matches;
  }

  // ==========================================
  // 5. CONNECT BOTH SEARCH BOXES
  // ==========================================

  function connectSearch(input, panel) {
    if (!input || !panel) return;

    let activeIndex = -1;

    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", panel.id);
    input.setAttribute("aria-expanded", "false");

    function updateResults() {
      activeIndex = -1;

      renderSearchResults(input.value, panel);

      input.setAttribute(
        "aria-expanded",
        String(!panel.hidden)
      );
    }

    input.addEventListener("input", updateResults);

    input.addEventListener("keydown", event => {
      const links = panel.querySelectorAll("a.search-result-item");

      if (event.key === "Escape") {
        panel.hidden = true;
        input.setAttribute("aria-expanded", "false");
        activeIndex = -1;
        return;
      }

      if (event.key === "ArrowDown" && links.length) {
        event.preventDefault();

        activeIndex = Math.min(
          activeIndex + 1,
          links.length - 1
        );
      } else if (event.key === "ArrowUp" && links.length) {
        event.preventDefault();

        activeIndex = Math.max(activeIndex - 1, 0);
      } else if (event.key === "Enter") {
        const matches = findMatches(input.value);

        if (matches.length) {
          event.preventDefault();

          openCalculator(
            matches[activeIndex >= 0 ? activeIndex : 0]
          );
        } else {
          updateResults();
        }

        return;
      } else {
        return;
      }

      links.forEach((link, index) => {
        link.style.background =
          index === activeIndex
            ? "var(--surface-hover, var(--line))"
            : "";
      });
    });
  }

  connectSearch(searchInput, headerResults);
  connectSearch(heroInput, heroResults);

  // ==========================================
  // 6. HOMEPAGE SEARCH FORM
  // ==========================================

  const heroForm = document.getElementById("hero-search-form");

  if (heroForm && heroInput) {
    heroForm.addEventListener("submit", event => {
      event.preventDefault();

      const matches = findMatches(heroInput.value);

      if (matches.length) {
        openCalculator(matches[0]);
      } else {
        renderSearchResults(heroInput.value, heroResults);
        heroInput.focus();
      }
    });
  }

  // ==========================================
  // 7. CLOSE SEARCH WHEN CLICKING OUTSIDE
  // ==========================================

  document.addEventListener("click", event => {
    const clickedHeader = event.target.closest(".header-search");
    const clickedHero =
      event.target.closest("#hero-search-form") ||
      event.target.closest("#hero-search-results");

    if (!clickedHeader && headerResults) {
      headerResults.hidden = true;
      searchInput?.setAttribute("aria-expanded", "false");
    }

    if (!clickedHero && heroResults) {
      heroResults.hidden = true;
      heroInput?.setAttribute("aria-expanded", "false");
    }
  });

  // ==========================================
  // 8. THEME TOGGLE - ORIGINAL FEATURE
  // ==========================================

  const toggle = document.getElementById("theme-toggle");

  if (toggle) {
    try {
      if (localStorage.getItem("ilovescalc_theme") === "dark") {
        document.documentElement.classList.add("dark");
      }
    } catch (error) {
      // Theme still works for the current page if storage is unavailable.
    }

    toggle.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");

      try {
        localStorage.setItem(
          "ilovescalc_theme",
          document.documentElement.classList.contains("dark")
            ? "dark"
            : "light"
        );
      } catch (error) {
        // Ignore storage restrictions.
      }
    });
  }

  // ==========================================
  // 9. MOBILE SEARCH BUTTON - ORIGINAL FEATURE
  // ==========================================

  const mobile = document.getElementById("mobile-search-toggle");

  if (mobile) {
    mobile.addEventListener("click", () => {
      if (searchInput) {
        searchInput.focus();

        searchInput.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }

  // ==========================================
  // 10. RECENT CALCULATION HISTORY - ORIGINAL
  // ==========================================

  const historyToggle = document.getElementById("history-toggle");
  const historyPanel = document.getElementById("history-panel");
  const historyItems = document.getElementById("history-items");

  const escapeHTML = value =>
    String(value || "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const readHistory = () => {
    try {
      return JSON.parse(
        localStorage.getItem("ilovescalc_history_v2") || "[]"
      ).slice(0, 10);
    } catch (error) {
      return [];
    }
  };

  const drawHistory = () => {
    if (!historyItems) return;

    const items = readHistory();

    historyItems.innerHTML = items.length
      ? items.map(item => `
          <div style="padding:9px 0;border-bottom:1px solid var(--line)">
            <strong style="display:block;color:var(--ink)">
              ${escapeHTML(item.tool || "Calculation")}
            </strong>
            <span>${escapeHTML(item.summary || "")}</span>
            <small style="display:block;margin-top:3px">
              ${escapeHTML(item.time || "")}
            </small>
          </div>
        `).join("")
      : "No saved calculations yet.";
  };

  if (historyToggle && historyPanel) {
    historyToggle.addEventListener("click", () => {
      historyPanel.hidden = !historyPanel.hidden;

      historyToggle.setAttribute(
        "aria-expanded",
        String(!historyPanel.hidden)
      );

      if (!historyPanel.hidden) {
        drawHistory();
      }
    });

    document
      .getElementById("history-clear")
      ?.addEventListener("click", () => {
        try {
          localStorage.removeItem("ilovescalc_history_v2");
        } catch (error) {
          // Ignore storage restrictions.
        }

        drawHistory();
      });

    document.addEventListener("click", event => {
      if (
        !event.target.closest("#history-panel") &&
        !event.target.closest("#history-toggle")
      ) {
        historyPanel.hidden = true;
        historyToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

})();
