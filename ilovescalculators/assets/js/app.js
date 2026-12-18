// iLovesCalc — Shared UI, Category Dropdown Popups & Calculator Engines (/assets/js/app.js)

const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', locale: 'en-US', rate: 1, name: 'US Dollar' },
  EUR: { code: 'EUR', symbol: '€', locale: 'de-DE', rate: 0.92, name: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', rate: 0.79, name: 'British Pound' },
  CAD: { code: 'CAD', symbol: 'C$', locale: 'en-CA', rate: 1.38, name: 'Canadian Dollar' },
  AUD: { code: 'AUD', symbol: 'A$', locale: 'en-AU', rate: 1.52, name: 'Australian Dollar' },
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', rate: 84.5, name: 'Indian Rupee' }
};

let currentCurrency = 'USD';
if (!CURRENCIES[currentCurrency]) currentCurrency = 'USD';

function cur() { return CURRENCIES[currentCurrency]; }

function fmtMoney(amount, decimals = 0) {
  const safe = Number.isFinite(amount) ? amount : 0;
  const c = cur();
  return c.symbol + safe.toLocaleString(c.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toast-message').textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.remove('translate-y-4', 'opacity-0'), 10);
  setTimeout(() => {
    t.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => t.classList.add('hidden'), 300);
  }, 2800);
}

function copyToClipboard(text, message) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showToast(message || 'Copied to clipboard!');
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('ilovescalc_theme', isDark ? 'dark' : 'light');
}

function toggleMobileMenu() {
  const el = document.getElementById('mobile-menu-drawer');
  if (el) el.classList.toggle('hidden');
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem('ilovescalc_history_v2') || '[]').slice(0, 10); } catch { return []; }
}

function addHistoryEntry(tool, summary) {
  const list = getHistory();
  list.unshift({
    tool,
    summary,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  localStorage.setItem('ilovescalc_history_v2', JSON.stringify(list.slice(0, 10)));
  renderHistoryDrawer();
  showToast('Saved to local browser history!');
}

function clearHistory() {
  localStorage.removeItem('ilovescalc_history_v2');
  renderHistoryDrawer();
  showToast('History cleared');
}

function renderHistoryDrawer() {
  const list = getHistory();
  const badge = document.getElementById('history-badge');
  if (badge) badge.textContent = list.length;
  const box = document.getElementById('history-list');
  if (!box) return;
  box.innerHTML = list.length ? list.map(item => `
    <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
      <div class="flex justify-between text-xs text-slate-400 mb-1"><span class="font-bold text-blue-600 dark:text-blue-400">${escapeHtml(item.tool)}</span><span>${item.time}</span></div>
      <div class="text-sm font-semibold">${escapeHtml(item.summary)}</div>
    </div>
  `).join('') : `<div class="text-center py-12 text-sm text-slate-400">No saved calculations yet.</div>`;
}

function toggleHistoryDrawer() {
  const drawer = document.getElementById('history-drawer');
  if (!drawer) return;
  drawer.classList.toggle('hidden');
  renderHistoryDrawer();
}

function changeCurrency(code) {
  if (!CURRENCIES[code]) return;
  currentCurrency = code;
  localStorage.setItem('ilovescalc_currency', code);
  showToast(`Currency updated to ${CURRENCIES[code].symbol} ${CURRENCIES[code].code}`);
  if (typeof window.onCurrencyUpdated === 'function') {
    window.onCurrencyUpdated();
  }
}

// Common Header Category Bar: All + Category Dropdown Popups
function renderCategoryNavBar(activeCat = '') {
  const bar = document.getElementById('category-nav-bar');
  if (!bar || !window.CATEGORY_META) return;
  bar.innerHTML = window.ORDERED_CATEGORIES.map(cat => {
    const meta = window.CATEGORY_META[cat];
    const slug = cat.toLowerCase();
    const active = activeCat === cat;
    return `<a href="${(document.documentElement.dataset.siteRoot || "")}categories/${slug}" class="category-pill ${active ? 'is-active' : ''}">${meta.label}</a>`;
  }).join('') + `<button id="category-history-button" type="button" onclick="toggleHistoryDrawer()" class="category-pill" style="margin-left:auto;flex:none">History</button>`;
}

function handleCategoryPillClick(cat, event) {
  if (event) event.stopPropagation();
  const group = event.currentTarget.closest('.cat-dropdown-group');
  const isMobile = window.innerWidth < 768;

  if (isMobile) {
    const alreadyOpen = group.classList.contains('is-open');
    document.querySelectorAll('.cat-dropdown-group.is-open').forEach(el => el.classList.remove('is-open'));
    if (!alreadyOpen) group.classList.add('is-open');
    return;
  }

  if (window.PAGE_TYPE === 'home' && typeof filterHomeCategory === 'function') {
    filterHomeCategory(cat);
  } else {
    window.location.href = (document.documentElement.dataset.siteRoot || '') + 'index?category=' + encodeURIComponent(cat);
  }
}

document.addEventListener('click', e => {
  if (!e.target.closest('.cat-dropdown-group')) {
    document.querySelectorAll('.cat-dropdown-group.is-open').forEach(el => el.classList.remove('is-open'));
  }
});

// Global Instant Search
function buildSearchDropdownHTML(matches) {
  return matches.map(m => `
    <a href="${(document.documentElement.dataset.siteRoot || "")}calculators/${m.slug}" class="flex items-start gap-3 p-3.5 hover:bg-blue-50/70 dark:hover:bg-slate-800 transition group">
      <span class="w-9 h-9 rounded-xl bg-blue-50 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center text-base shrink-0 mt-0.5 transition">${m.icon}</span>
      <div class="min-w-0 flex-1 space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">${m.name}</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">${m.category}</span>
        </div>
        <div class="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 truncate">https://ilovescalc.com/calculators/${m.slug}</div>
        <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-snug">${m.desc}</p>
      </div>
    </a>
  `).join('');
}

function wireSearchBox(inputEl, dropdownEl, listEl) {
  if (!inputEl || !dropdownEl || !listEl) return;
  inputEl.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (window.PAGE_TYPE === 'home' && typeof renderDirectory === 'function') {
      renderDirectory(q);
    }
    if (!q) {
      dropdownEl.classList.add('hidden');
      return;
    }
    const matches = (window.ILOVESCALC_DATA || []).filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.formula.toLowerCase().includes(q)
    ).slice(0, 6);

    if (matches.length) {
      listEl.innerHTML = buildSearchDropdownHTML(matches);
      dropdownEl.classList.remove('hidden');
    } else {
      dropdownEl.classList.add('hidden');
    }
  });
}

function setErrorBanner(id, message) {
  const el = document.getElementById(id);
  if (!el) return;
  if (message) {
    el.textContent = message;
    el.classList.remove('hidden');
  } else {
    el.textContent = '';
    el.classList.add('hidden');
  }
}

function buildLoanCalculatorCard(prefix, calc, isHomeHero = false) {
  const rate = cur().rate;
  const defaultPrincipal = Math.round(400000 * rate);
  const minP = Math.round(10000 * rate);
  const maxP = Math.round(2500000 * rate);
  const stepP = Math.max(100, Math.round(5000 * rate));
  const defaultExtra = Math.round(200 * rate);

  return `
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-900/60">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-md">${calc.category}</span>
            ${isHomeHero
              ? `<h2 class="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${calc.name} (${cur().symbol} ${cur().code})</h2>`
              : `<h1 class="font-display text-lg sm:text-2xl font-bold text-slate-900 dark:text-white">${calc.name} (${cur().symbol} ${cur().code})</h1>`
            }
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${calc.desc}</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" onclick="resetLoanInputs('${prefix}', ${defaultPrincipal}, ${defaultExtra})" class="px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 transition">Reset</button>
          <button type="button" onclick="saveLoanHistory('${prefix}', '${escapeHtml(calc.name)}')" class="px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 transition">Save</button>
          <button type="button" onclick="copyLoanSummary('${prefix}', '${escapeHtml(calc.name)}')" class="px-3 py-1.5 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition">Copy Result</button>
        </div>
      </div>

      <div id="${prefix}-error" role="alert" class="hidden mx-4 sm:mx-6 mt-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300"></div>

      <div class="grid grid-cols-1 md:grid-cols-12">
        <div class="md:col-span-7 p-4 sm:p-6 space-y-5 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800">
          <div>
            <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
              <label for="${prefix}-amount" class="text-sm font-semibold">Loan / Principal Amount</label>
              <div class="relative flex items-center">
                <span class="absolute left-3 text-slate-400 text-xs font-bold">${cur().symbol}</span>
                <input type="number" id="${prefix}-amount" value="${defaultPrincipal}" min="100" max="1000000000" step="${stepP}" oninput="syncAndCalcLoan('${prefix}', 'input')" class="w-36 sm:w-40 pl-8 pr-3 py-2 text-right font-bold text-base sm:text-sm rounded-xl border border-blue-200 dark:border-slate-700 bg-blue-50/50 dark:bg-slate-800 tabular-nums" />
              </div>
            </div>
            <input type="range" id="${prefix}-amount-slider" aria-label="Loan Amount Slider" min="${minP}" max="${maxP}" step="${stepP}" value="${defaultPrincipal}" oninput="syncAndCalcLoan('${prefix}', 'slider')" class="w-full" />
          </div>

          <div>
            <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
              <label for="${prefix}-rate" class="text-sm font-semibold">Annual Interest Rate (APR %)</label>
              <div class="relative flex items-center">
                <input type="number" id="${prefix}-rate" value="6.5" min="0" max="45" step="0.1" oninput="syncAndCalcLoan('${prefix}', 'input')" class="w-28 pl-3 pr-7 py-2 text-right font-bold text-base sm:text-sm rounded-xl border border-blue-200 dark:border-slate-700 bg-blue-50/50 dark:bg-slate-800 tabular-nums" />
                <span class="absolute right-3 text-slate-400 text-xs font-bold">%</span>
              </div>
            </div>
            <input type="range" id="${prefix}-rate-slider" aria-label="Interest Rate Slider" min="0" max="25" step="0.1" value="6.5" oninput="syncAndCalcLoan('${prefix}', 'slider')" class="w-full" />
          </div>

          <div>
            <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
              <label for="${prefix}-years" class="text-sm font-semibold">Loan Term (Years)</label>
              <input type="number" id="${prefix}-years" value="30" min="1" max="50" step="1" oninput="syncAndCalcLoan('${prefix}', 'input')" class="w-28 px-3 py-2 text-right font-bold text-base sm:text-sm rounded-xl border border-blue-200 dark:border-slate-700 bg-blue-50/50 dark:bg-slate-800 tabular-nums" />
            </div>
            <input type="range" id="${prefix}-years-slider" aria-label="Loan Term Slider" min="1" max="40" step="1" value="30" oninput="syncAndCalcLoan('${prefix}', 'slider')" class="w-full" />
          </div>

          <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <label for="${prefix}-extra" class="text-xs font-bold text-slate-800 dark:text-slate-200">Extra Monthly Principal</label>
              <span class="block text-[11px] text-slate-400">Accelerate payoff & cut interest</span>
            </div>
            <div class="relative flex items-center self-end sm:self-auto">
              <span class="absolute left-2.5 text-slate-400 text-xs font-bold">${cur().symbol}</span>
              <input type="number" id="${prefix}-extra" value="${defaultExtra}" min="0" step="25" oninput="calculateLoan('${prefix}')" class="w-32 pl-7 pr-2.5 py-2 text-right font-bold text-base sm:text-xs rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 tabular-nums" />
            </div>
          </div>
        </div>

        <div class="md:col-span-5 p-4 sm:p-6 bg-slate-50/60 dark:bg-slate-950/40 flex flex-col justify-between space-y-4">
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estimated Monthly Payment</span>
            <div id="${prefix}-monthly" class="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-0.5 tabular-nums">$0</div>
            <div id="${prefix}-savings-pill" class="hidden mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold"></div>
          </div>

          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col items-center">
            <div class="relative w-32 h-32">
              <svg viewBox="0 0 36 36" class="w-full h-full -rotate-90" aria-label="Principal vs Interest Donut Chart">
                <circle cx="18" cy="18" r="14" fill="transparent" stroke="#f59e0b" stroke-width="4.2"></circle>
                <circle id="${prefix}-donut-arc" cx="18" cy="18" r="14" fill="transparent" stroke="#2563eb" stroke-width="4.2" stroke-dasharray="50 100" stroke-linecap="round" class="transition-all duration-500"></circle>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="text-[10px] uppercase font-semibold text-slate-400">Principal</span>
                <span id="${prefix}-donut-pct" class="text-sm font-extrabold tabular-nums">50%</span>
              </div>
            </div>
            <div class="w-full mt-3 space-y-1.5 text-xs">
              <div class="flex justify-between"><span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-blue-600"></span>Principal</span><strong id="${prefix}-out-p" class="tabular-nums">$0</strong></div>
              <div class="flex justify-between"><span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Total Interest</span><strong id="${prefix}-out-i" class="tabular-nums">$0</strong></div>
              <div class="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex justify-between font-bold"><span>Total Cost</span><span id="${prefix}-out-t" class="tabular-nums">$0</span></div>
            </div>
          </div>

          <button type="button" onclick="document.getElementById('${prefix}-amort-box').classList.toggle('hidden')" class="w-full py-2.5 px-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-semibold transition">
            Toggle Yearly Amortization & Balance Chart
          </button>
        </div>
      </div>

      <div id="${prefix}-amort-box" class="hidden border-t border-slate-200 dark:border-slate-800 p-4 sm:p-6 bg-white dark:bg-slate-900 space-y-5">
        <div>
          <h3 class="font-display font-bold text-sm mb-2">Remaining Principal Balance Over Time</h3>
          <div id="${prefix}-bar-chart" class="h-32 flex items-end gap-1 pt-4 px-2 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/70 dark:border-slate-800"></div>
        </div>
        <div class="overflow-x-auto max-h-64 rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-slate-50 dark:bg-slate-800 sticky top-0 uppercase text-slate-500">
              <tr><th class="p-2.5">Year</th><th class="p-2.5 text-right">Principal</th><th class="p-2.5 text-right">Interest</th><th class="p-2.5 text-right">Ending Balance</th></tr>
            </thead>
            <tbody id="${prefix}-tbody" class="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function resetLoanInputs(prefix, defP, defExtra) {
  document.getElementById(`${prefix}-amount`).value = defP;
  document.getElementById(`${prefix}-amount-slider`).value = defP;
  document.getElementById(`${prefix}-rate`).value = 6.5;
  document.getElementById(`${prefix}-rate-slider`).value = 6.5;
  document.getElementById(`${prefix}-years`).value = 30;
  document.getElementById(`${prefix}-years-slider`).value = 30;
  document.getElementById(`${prefix}-extra`).value = defExtra;
  calculateLoan(prefix);
}

function syncAndCalcLoan(prefix, source) {
  ['amount', 'rate', 'years'].forEach(field => {
    const inp = document.getElementById(`${prefix}-${field}`);
    const sld = document.getElementById(`${prefix}-${field}-slider`);
    if (!inp || !sld) return;
    if (source === 'slider') inp.value = sld.value;
    else sld.value = inp.value;
  });
  calculateLoan(prefix);
}

function calculateLoan(prefix) {
  const amtEl = document.getElementById(`${prefix}-amount`);
  if (!amtEl) return;
  const rawP = parseFloat(amtEl.value);
  const rawApr = parseFloat(document.getElementById(`${prefix}-rate`).value);
  const rawYears = parseInt(document.getElementById(`${prefix}-years`).value, 10);
  const rawExtra = parseFloat(document.getElementById(`${prefix}-extra`).value) || 0;

  if (!Number.isFinite(rawP) || rawP <= 0) { setErrorBanner(`${prefix}-error`, 'Please enter a valid loan amount greater than 0.'); return; }
  if (!Number.isFinite(rawApr) || rawApr < 0 || rawApr > 60) { setErrorBanner(`${prefix}-error`, 'Please enter a valid annual interest rate between 0% and 60%.'); return; }
  if (!Number.isFinite(rawYears) || rawYears < 1 || rawYears > 50) { setErrorBanner(`${prefix}-error`, 'Please enter a loan term between 1 and 50 years.'); return; }
  if (rawExtra < 0) { setErrorBanner(`${prefix}-error`, 'Extra monthly principal cannot be negative.'); return; }
  setErrorBanner(`${prefix}-error`, '');

  const P = rawP, apr = rawApr, years = rawYears, extra = rawExtra;
  const N = years * 12;
  const r = apr / 12 / 100;
  const baseMonthly = r === 0 ? P / N : (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
  const baseInterest = Math.max(0, baseMonthly * N - P);

  let bal = P, totalInt = 0, rows = [], yrP = 0, yrI = 0, monthsActual = 0;
  for (let m = 1; m <= N && bal > 0.01; m++) {
    monthsActual++;
    const interestM = bal * r;
    let principalM = Math.min(bal, (baseMonthly - interestM) + extra);
    bal -= principalM;
    totalInt += interestM;
    yrP += principalM;
    yrI += interestM;
    if (m % 12 === 0 || bal <= 0.01) {
      rows.push({ year: Math.ceil(m / 12), p: yrP, i: yrI, bal: Math.max(0, bal) });
      yrP = 0; yrI = 0;
    }
  }

  const totalPaid = P + totalInt;
  const pPct = totalPaid > 0 ? Math.round((P / totalPaid) * 100) : 100;
  const circ = 2 * Math.PI * 14;

  document.getElementById(`${prefix}-monthly`).textContent = fmtMoney(baseMonthly + extra, 2);
  document.getElementById(`${prefix}-out-p`).textContent = fmtMoney(P);
  document.getElementById(`${prefix}-out-i`).textContent = fmtMoney(totalInt);
  document.getElementById(`${prefix}-out-t`).textContent = fmtMoney(totalPaid);
  document.getElementById(`${prefix}-donut-arc`).setAttribute('stroke-dasharray', `${(pPct / 100) * circ} ${circ}`);
  document.getElementById(`${prefix}-donut-pct`).textContent = `${pPct}%`;

  const pill = document.getElementById(`${prefix}-savings-pill`);
  const savedInt = Math.max(0, baseInterest - totalInt);
  const savedMos = Math.max(0, N - monthsActual);
  if (extra > 0 && savedInt > 10) {
    pill.textContent = `Saves ${fmtMoney(savedInt)} & ${savedMos} mos!`;
    pill.classList.remove('hidden');
  } else {
    pill.classList.add('hidden');
  }

  const barChart = document.getElementById(`${prefix}-bar-chart`);
  if (barChart && P > 0) {
    barChart.innerHTML = rows.map(row => {
      const hPct = Math.max(4, Math.round((row.bal / P) * 100));
      return `<div title="Year ${row.year}: ${fmtMoney(row.bal)}" style="height:${hPct}%" class="flex-1 bg-blue-600/80 hover:bg-blue-500 rounded-t transition-all"></div>`;
    }).join('');
  }
  const tbody = document.getElementById(`${prefix}-tbody`);
  if (tbody) {
    tbody.innerHTML = rows.map(row => `
      <tr>
        <td class="p-2.5 font-semibold">Yr ${row.year}</td>
        <td class="p-2.5 text-right text-blue-600 dark:text-blue-400">${fmtMoney(row.p)}</td>
        <td class="p-2.5 text-right text-amber-500">${fmtMoney(row.i)}</td>
        <td class="p-2.5 text-right text-slate-500">${fmtMoney(row.bal)}</td>
      </tr>
    `).join('');
  }
}

function saveLoanHistory(prefix, name) {
  const m = document.getElementById(`${prefix}-monthly`).textContent;
  const p = document.getElementById(`${prefix}-out-p`).textContent;
  const r = document.getElementById(`${prefix}-rate`).value;
  addHistoryEntry(name, `${m}/mo on ${p} @ ${r}% APR`);
}

function copyLoanSummary(prefix, name) {
  const txt = `${name} (iLovesCalc):\nMonthly Payment: ${document.getElementById(`${prefix}-monthly`).textContent}\nPrincipal: ${document.getElementById(`${prefix}-out-p`).textContent}\nTotal Interest: ${document.getElementById(`${prefix}-out-i`).textContent}\nTotal Cost: ${document.getElementById(`${prefix}-out-t`).textContent}`;
  copyToClipboard(txt, 'Calculation summary copied!');
}

function mountCalculatorEngine(calc) {
  const slot = document.getElementById('calculator-interactive-slot');
  if (!slot) return;

  if (calc.engine === 'loan') {
    slot.innerHTML = buildLoanCalculatorCard('detail-loan', calc, false);
    calculateLoan('detail-loan');
    return;
  }

  slot.innerHTML = `
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-900/60">
        <div>
          <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-md">${calc.category}</span>
          <h1 class="font-display text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">${calc.name}</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${calc.desc}</p>
        </div>
        <button type="button" onclick="saveGenericResult('${escapeHtml(calc.name)}')" class="shrink-0 self-start sm:self-auto px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition">Save Result</button>
      </div>
      <div id="engine-error" role="alert" class="hidden mx-4 sm:mx-6 mt-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300"></div>
      <div id="engine-mount" class="p-4 sm:p-8"></div>
    </div>
  `;

  const mount = document.getElementById('engine-mount');
  const c = cur();

  switch (calc.engine) {
    case 'power': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div class="md:col-span-6 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label for="pow-base" class="block text-xs font-bold uppercase text-slate-500">Base Number (x)</label><input type="number" id="pow-base" value="2" step="any" oninput="runPower()" class="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-lg tabular-nums" /></div>
              <div><label for="pow-exp" class="block text-xs font-bold uppercase text-slate-500">Exponent / Power (n)</label><input type="number" id="pow-exp" value="10" step="any" oninput="runPower()" class="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-lg tabular-nums" /></div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="setPowerPreset(2,10)" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-xs font-semibold">2¹⁰ = 1,024</button>
              <button type="button" onclick="setPowerPreset(10,6)" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-xs font-semibold">10⁶ = 1M</button>
              <button type="button" onclick="setPowerPreset(5,-2)" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-xs font-semibold">5⁻² = 0.04</button>
              <button type="button" onclick="setPowerPreset(144,0.5)" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-xs font-semibold">144⁰·⁵ (√144)</button>
            </div>
          </div>
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center space-y-2">
            <span id="pow-expr" class="text-xs font-bold uppercase text-slate-400">2 ^ 10</span>
            <div id="pow-res" data-primary-result class="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums break-all">1,024</div>
            <div id="pow-sci" class="text-xs font-mono text-slate-500">Scientific Notation: 1.0240e+3</div>
          </div>
        </div>
      `;
      runPower();
      break;
    }
    case 'ratio': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div class="md:col-span-7 space-y-4">
            <div class="text-xs font-bold uppercase text-blue-600 dark:text-blue-400">Proportion Solver: A : B = C : D</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
              <div><label for="rat-a" class="block text-xs font-bold text-slate-400">A</label><input type="number" id="rat-a" value="16" step="any" oninput="runRatio()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="rat-b" class="block text-xs font-bold text-slate-400">B</label><input type="number" id="rat-b" value="9" step="any" oninput="runRatio()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="rat-c" class="block text-xs font-bold text-slate-400">C (Target)</label><input type="number" id="rat-c" value="1920" step="any" oninput="runRatio()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="rat-d" class="block text-xs font-bold text-emerald-600">D (Solved)</label><input type="text" id="rat-d" readonly value="1080" class="w-full mt-1 px-3 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-extrabold text-base sm:text-sm tabular-nums" /></div>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <button type="button" onclick="setRatioPreset(16,9,1920)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-blue-50">16:9 HD Video</button>
              <button type="button" onclick="setRatioPreset(4,3,1024)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-blue-50">4:3 Classic</button>
              <button type="button" onclick="setRatioPreset(24,36,100)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-blue-50">24:36 Simplify</button>
            </div>
          </div>
          <div class="md:col-span-5 bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3 text-center">
            <span class="text-xs font-semibold uppercase text-slate-400">Solved Proportion & Lowest Terms</span>
            <div id="rat-main" data-primary-result class="font-display text-xl sm:text-2xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums">16 : 9 = 1920 : 1080</div>
            <div id="rat-simp" class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Simplified A:B = 16 : 9</div>
            <div id="rat-pct" class="text-xs text-slate-500">A is 64.0% & B is 36.0% of total</div>
          </div>
        </div>
      `;
      runRatio();
      break;
    }
    case 'compound': {
      const initVal = Math.round(15000 * c.rate);
      const moVal = Math.round(650 * c.rate);
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div class="md:col-span-6 space-y-4">
            <div><label for="cmp-init" class="block text-xs font-bold uppercase text-slate-400">Starting Balance (${c.symbol} ${c.code})</label><input type="number" id="cmp-init" value="${initVal}" min="0" oninput="runCompound()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            <div><label for="cmp-mo" class="block text-xs font-bold uppercase text-slate-400">Monthly Contribution (${c.symbol} ${c.code})</label><input type="number" id="cmp-mo" value="${moVal}" min="0" oninput="runCompound()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            <div class="grid grid-cols-3 gap-3">
              <div><label for="cmp-rate" class="block text-xs font-bold text-slate-400">Return %</label><input type="number" id="cmp-rate" value="8" step="0.5" min="0" max="50" oninput="runCompound()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="cmp-yrs" class="block text-xs font-bold text-slate-400">Years</label><input type="number" id="cmp-yrs" value="25" min="1" max="50" oninput="runCompound()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="cmp-step" class="block text-xs font-bold text-slate-400">Step-Up %</label><input type="number" id="cmp-step" value="3" min="0" max="20" oninput="runCompound()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            </div>
          </div>
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div class="text-center">
              <span class="text-xs font-semibold uppercase text-slate-400">Projected Future Value</span>
              <div id="cmp-fv" data-primary-result class="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1 tabular-nums">$0</div>
            </div>
            <div class="flex justify-between text-xs"><span class="text-slate-500">Total Principal Invested</span><strong id="cmp-inv" class="tabular-nums">$0</strong></div>
            <div class="flex justify-between text-xs"><span class="text-slate-500">Compound Investment Gains</span><strong id="cmp-gain" class="text-emerald-600 dark:text-emerald-400 tabular-nums">$0</strong></div>
            <div id="cmp-bars" class="h-28 flex items-end gap-1 pt-3 px-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800"></div>
          </div>
        </div>
      `;
      runCompound();
      break;
    }
    case 'ustax': {
      const grossInit = Math.round(95000 * c.rate);
      const kInit = Math.round(6000 * c.rate);
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div class="md:col-span-6 space-y-4">
            <div><label for="tax-gross" class="block text-xs font-bold uppercase text-slate-400">2025 Gross W-2 Income (${c.symbol} ${c.code})</label><input type="number" id="tax-gross" value="${grossInit}" min="0" step="1000" oninput="runUsTax()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            <div><label for="tax-status" class="block text-xs font-bold uppercase text-slate-400">Filing Status</label>
              <select id="tax-status" onchange="runUsTax()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm">
                <option value="single">Single (${fmtMoney(15750 * c.rate)} Standard Deduction)</option>
                <option value="married">Married Filing Jointly (${fmtMoney(31500 * c.rate)} Deduction)</option>
              </select>
            </div>
            <div><label for="tax-401k" class="block text-xs font-bold uppercase text-slate-400">Traditional 401(k) Contributions (${c.symbol})</label><input type="number" id="tax-401k" value="${kInit}" min="0" step="500" oninput="runUsTax()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
          </div>
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3 text-xs">
            <div class="text-center pb-3 border-b border-slate-200 dark:border-slate-800">
              <span class="uppercase font-semibold text-slate-400">Net Monthly Take-Home Pay</span>
              <div id="tax-net-mo" data-primary-result class="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">$0</div>
            </div>
            <div class="flex justify-between"><span>Federal Income Tax</span><strong id="tax-fed" class="text-amber-600 tabular-nums">$0</strong></div>
            <div class="flex justify-between"><span>FICA Payroll Tax (7.65%)</span><strong id="tax-fica" class="text-amber-600 tabular-nums">$0</strong></div>
            <div class="flex justify-between"><span>Effective Total Tax Rate</span><strong id="tax-eff" class="tabular-nums">0%</strong></div>
            <div class="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-bold text-sm"><span>Annual Net Take-Home</span><span id="tax-net-yr" class="tabular-nums">$0</span></div>
          </div>
        </div>
      `;
      runUsTax();
      break;
    }
    case 'quadratic': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div class="md:col-span-6 space-y-4">
            <div class="text-xs font-bold uppercase text-blue-600">Coefficients for ax² + bx + c = 0</div>
            <div class="grid grid-cols-3 gap-3">
              <div><label for="qd-a" class="block text-xs font-bold text-slate-400">a</label><input type="number" id="qd-a" value="2" step="any" oninput="runQuadratic()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
              <div><label for="qd-b" class="block text-xs font-bold text-slate-400">b</label><input type="number" id="qd-b" value="-7" step="any" oninput="runQuadratic()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
              <div><label for="qd-c" class="block text-xs font-bold text-slate-400">c</label><input type="number" id="qd-c" value="3" step="any" oninput="runQuadratic()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
            </div>
          </div>
          <div class="md:col-span-6 bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center space-y-2">
            <span class="text-xs font-semibold uppercase text-slate-400">Solved Roots</span>
            <div id="qd-roots" data-primary-result class="font-display text-xl sm:text-2xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums">x₁ = 3, x₂ = 0.5</div>
            <div id="qd-disc" class="text-xs text-slate-500">Discriminant Δ = 25 • Vertex: (1.75, -3.125)</div>
          </div>
        </div>
      `;
      runQuadratic();
      break;
    }
    case 'bmi': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div class="space-y-4">
            <div><label for="bmi-lbs" class="block text-xs font-bold uppercase text-slate-400">Weight (lbs)</label><input type="number" id="bmi-lbs" value="170" min="30" max="700" oninput="runBmi()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label for="bmi-ft" class="block text-xs font-bold uppercase text-slate-400">Height (Feet)</label><input type="number" id="bmi-ft" value="5" min="2" max="8" oninput="runBmi()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
              <div><label for="bmi-in" class="block text-xs font-bold uppercase text-slate-400">Height (Inches)</label><input type="number" id="bmi-in" value="10" min="0" max="11" oninput="runBmi()" class="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
            </div>
          </div>
          <div class="bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center space-y-2">
            <span class="text-xs font-semibold uppercase text-slate-400">Your CDC Body Mass Index</span>
            <div id="bmi-val" data-primary-result class="font-display text-4xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums">24.4</div>
            <div id="bmi-cat" class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Normal Weight</div>
            <p id="bmi-range" class="text-xs text-slate-500 pt-2"></p>
          </div>
        </div>
      `;
      runBmi();
      break;
    }
    case 'bmr': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div><label for="bmr-sex" class="block text-xs font-bold text-slate-400">Sex</label><select id="bmr-sex" onchange="runBmr()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm"><option value="m">Male</option><option value="f">Female</option></select></div>
              <div><label for="bmr-age" class="block text-xs font-bold text-slate-400">Age (Years)</label><input type="number" id="bmr-age" value="32" min="10" max="110" oninput="runBmr()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div><label for="bmr-lbs" class="block text-xs font-bold text-slate-400">Weight (lbs)</label><input type="number" id="bmr-lbs" value="180" min="40" max="700" oninput="runBmr()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
              <div><label for="bmr-in" class="block text-xs font-bold text-slate-400">Height (Inches)</label><input type="number" id="bmr-in" value="71" min="36" max="96" oninput="runBmr()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm" /></div>
            </div>
            <div><label for="bmr-act" class="block text-xs font-bold text-slate-400">Activity Level</label>
              <select id="bmr-act" onchange="runBmr()" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-xs">
                <option value="1.2">Sedentary (Desk job)</option>
                <option value="1.375">Lightly Active (1–3 days/wk)</option>
                <option value="1.55" selected>Moderately Active (3–5 days/wk)</option>
                <option value="1.725">Very Active (6–7 days/wk)</option>
              </select>
            </div>
          </div>
          <div class="bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3 text-xs">
            <div class="text-center pb-2 border-b border-slate-200 dark:border-slate-800">
              <span class="uppercase font-semibold text-slate-400">Maintenance Calories (TDEE)</span>
              <div id="bmr-tdee" data-primary-result class="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1 tabular-nums">0 kcal/day</div>
            </div>
            <div class="flex justify-between"><span>Resting BMR</span><strong id="bmr-rest">0 kcal</strong></div>
            <div class="flex justify-between"><span>Fat Loss Target (−500 kcal)</span><strong id="bmr-cut" class="text-emerald-600">0 kcal</strong></div>
            <div class="flex justify-between"><span>Lean Bulk Target (+300 kcal)</span><strong id="bmr-bulk" class="text-indigo-600">0 kcal</strong></div>
          </div>
        </div>
      `;
      runBmr();
      break;
    }
    case 'percentage': {
      mount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
            <span class="text-xs font-bold uppercase text-blue-600">1. What is X% of Y?</span>
            <div class="flex items-center gap-2">
              <input type="number" id="pct-a" aria-label="Percentage X" value="20" oninput="runPct()" class="w-24 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-base sm:text-sm" />
              <span class="text-xs font-bold shrink-0">% of</span>
              <input type="number" id="pct-b" aria-label="Base value Y" value="450" oninput="runPct()" class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-base sm:text-sm" />
            </div>
            <div id="pct-res1" data-primary-result class="text-xl font-extrabold text-blue-600 tabular-nums">= 90</div>
          </div>
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
            <span class="text-xs font-bold uppercase text-emerald-600">2. % Change from Old to New</span>
            <div class="flex items-center gap-2">
              <input type="number" id="pct-old" aria-label="Old value" value="42000" oninput="runPct()" class="w-1/2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-base sm:text-sm" />
              <span class="text-xs">→</span>
              <input type="number" id="pct-new" aria-label="New value" value="51240" oninput="runPct()" class="w-1/2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-base sm:text-sm" />
            </div>
            <div id="pct-res2" class="text-xl font-extrabold text-emerald-600 tabular-nums">+22.00%</div>
          </div>
        </div>
      `;
      runPct();
      break;
    }
    case 'stats': {
      mount.innerHTML = `
        <div class="space-y-4">
          <div><label for="st-input" class="block text-xs font-bold uppercase text-slate-400">Comma-Separated Numbers</label><input type="text" id="st-input" value="580, 620, 640, 660, 700" oninput="runStats()" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="p-3 rounded-2xl bg-blue-50/70 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Mean (Average)</span><strong id="st-mean" data-primary-result class="text-lg font-extrabold text-blue-600">640</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Median</span><strong id="st-med" class="text-lg font-extrabold">640</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Sample Std Dev</span><strong id="st-sd" class="text-lg font-extrabold text-emerald-600">44.72</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Sum / Count</span><strong id="st-sum" class="text-lg font-extrabold">3200 (5)</strong></div>
          </div>
        </div>
      `;
      runStats();
      break;
    }
    case 'password': {
      mount.innerHTML = `
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-sm sm:text-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 break-all">
            <span id="pw-output" data-primary-result>Click Generate</span>
            <div class="flex gap-2 shrink-0 font-sans">
              <button type="button" onclick="copyToClipboard(document.getElementById('pw-output').textContent, 'Password copied!')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold">Copy</button>
              <button type="button" onclick="runPasswordGen()" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold">Regenerate</button>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <label class="flex items-center gap-2">Length: <input type="number" id="pw-len" value="18" min="8" max="64" onchange="runPasswordGen()" class="w-16 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold" /></label>
            <label class="flex items-center gap-1.5"><input type="checkbox" id="pw-sym" checked onchange="runPasswordGen()" /> Symbols (!@#$)</label>
            <label class="flex items-center gap-1.5"><input type="checkbox" id="pw-num" checked onchange="runPasswordGen()" /> Numbers (0-9)</label>
            <span id="pw-entropy" class="sm:ml-auto text-emerald-600 dark:text-emerald-400"></span>
          </div>
        </div>
      `;
      runPasswordGen();
      break;
    }
    case 'wordcount': {
      mount.innerHTML = `
        <div class="space-y-4">
          <textarea id="wc-text" aria-label="Text input for word count" rows="5" oninput="runWordCount()" placeholder="Paste or type your article, essay, or meta description here..." class="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-base sm:text-sm focus:ring-2 focus:ring-blue-500 outline-none">iLovesCalc provides free online calculators, math solvers and practical everyday tools.</textarea>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="p-3 rounded-2xl bg-blue-50/70 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Words</span><strong id="wc-words" data-primary-result class="text-xl font-extrabold text-blue-600">0</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Characters</span><strong id="wc-chars" class="text-xl font-extrabold">0</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Sentences</span><strong id="wc-sent" class="text-xl font-extrabold">0</strong></div>
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"><span class="text-[11px] text-slate-400 block">Read Time</span><strong id="wc-read" class="text-xl font-extrabold text-emerald-600">0s</strong></div>
          </div>
        </div>
      `;
      runWordCount();
      break;
    }
    default: {
      mountUniversalEngine(mount, calc);
    }
  }
}

function setPowerPreset(b, e) { document.getElementById('pow-base').value = b; document.getElementById('pow-exp').value = e; runPower(); }

function runPower() {
  const rawB = document.getElementById('pow-base').value;
  const rawE = document.getElementById('pow-exp').value;
  const b = parseFloat(rawB), e = parseFloat(rawE);
  if (rawB === '' || rawE === '' || !Number.isFinite(b) || !Number.isFinite(e)) { setErrorBanner('engine-error', 'Please enter valid numeric values for both Base (x) and Exponent (n).'); return; }
  if (b === 0 && e < 0) { setErrorBanner('engine-error', 'Division by zero error: 0 cannot be raised to a negative exponent.'); document.getElementById('pow-res').textContent = 'Undefined'; return; }
  if (b < 0 && !Number.isInteger(e)) { setErrorBanner('engine-error', 'Negative bases with fractional exponents produce complex imaginary numbers.'); document.getElementById('pow-res').textContent = 'Complex Number'; return; }
  const res = Math.pow(b, e);
  if (!Number.isFinite(res)) { setErrorBanner('engine-error', 'Result exceeds standard floating-point range (Overflow). Try a smaller exponent.'); document.getElementById('pow-res').textContent = 'Overflow'; return; }
  setErrorBanner('engine-error', '');
  document.getElementById('pow-expr').textContent = `${b} ^ ${e}`;
  document.getElementById('pow-res').textContent = (Math.abs(res) < 1e12 && Math.abs(res) >= 1e-6) || res === 0 ? res.toLocaleString('en-US', { maximumFractionDigits: 8 }) : res.toExponential(6);
  document.getElementById('pow-sci').textContent = `Scientific Notation: ${res.toExponential(4)}`;
}

function setRatioPreset(a, b, c) { document.getElementById('rat-a').value = a; document.getElementById('rat-b').value = b; document.getElementById('rat-c').value = c; runRatio(); }

function runRatio() {
  const a = parseFloat(document.getElementById('rat-a').value);
  const b = parseFloat(document.getElementById('rat-b').value);
  const c = parseFloat(document.getElementById('rat-c').value);
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) { setErrorBanner('engine-error', 'Please fill in numeric values for A, B, and C.'); return; }
  if (a === 0) { setErrorBanner('engine-error', 'Value A cannot be zero because solving D = (B × C) ÷ A requires dividing by A.'); document.getElementById('rat-d').value = 'Undefined'; return; }
  setErrorBanner('engine-error', '');
  const d = (b * c) / a;
  const dStr = Number.isInteger(d) ? d.toString() : d.toFixed(4).replace(/\.?0+$/, '');
  document.getElementById('rat-d').value = dStr;
  document.getElementById('rat-main').textContent = `${a} : ${b} = ${c} : ${dStr}`;
  const gcd = (u, v) => v === 0 ? u : gcd(v, u % v);
  if (Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0) {
    const g = gcd(Math.abs(a), Math.abs(b));
    document.getElementById('rat-simp').textContent = `Simplified A:B = ${a / g} : ${b / g}`;
  } else {
    document.getElementById('rat-simp').textContent = `Ratio Factor (B ÷ A) = ${(b / a).toFixed(4)}`;
  }
  const tot = Math.abs(a) + Math.abs(b);
  if (tot > 0) document.getElementById('rat-pct').textContent = `A is ${((Math.abs(a) / tot) * 100).toFixed(1)}% & B is ${((Math.abs(b) / tot) * 100).toFixed(1)}% of total`;
}

function runCompound() {
  const P = parseFloat(document.getElementById('cmp-init').value);
  const pmt = parseFloat(document.getElementById('cmp-mo').value);
  const ratePct = parseFloat(document.getElementById('cmp-rate').value);
  const yrs = parseInt(document.getElementById('cmp-yrs').value, 10);
  const stepPct = parseFloat(document.getElementById('cmp-step').value) || 0;
  if (!Number.isFinite(P) || P < 0 || !Number.isFinite(pmt) || pmt < 0 || !Number.isFinite(ratePct) || ratePct < 0 || !Number.isFinite(yrs) || yrs < 1 || yrs > 60) {
    setErrorBanner('engine-error', 'Please enter non-negative amounts and a duration between 1 and 60 years.');
    return;
  }
  setErrorBanner('engine-error', '');
  const rate = ratePct / 100, step = stepPct / 100;
  let bal = P, inv = P, curPmt = pmt, yearly = [];
  for (let y = 1; y <= yrs; y++) {
    for (let m = 1; m <= 12; m++) { inv += curPmt; bal = (bal + curPmt) * (1 + rate / 12); }
    yearly.push(bal);
    curPmt *= (1 + step);
  }
  document.getElementById('cmp-fv').textContent = fmtMoney(bal);
  document.getElementById('cmp-inv').textContent = fmtMoney(inv);
  document.getElementById('cmp-gain').textContent = '+' + fmtMoney(Math.max(0, bal - inv));
  const maxV = Math.max(1, bal);
  document.getElementById('cmp-bars').innerHTML = yearly.map((v, i) => `<div title="Year ${i + 1}: ${fmtMoney(v)}" style="height:${Math.max(5, Math.round((v / maxV) * 100))}%" class="flex-1 bg-emerald-500 hover:bg-emerald-400 rounded-t transition-all"></div>`).join('');
}

function runUsTax() {
  const r = cur().rate;
  const gross = parseFloat(document.getElementById('tax-gross').value);
  const k401 = parseFloat(document.getElementById('tax-401k').value) || 0;
  if (!Number.isFinite(gross) || gross < 0 || k401 < 0 || k401 > gross) { setErrorBanner('engine-error', 'Enter a valid non-negative gross income and a traditional 401(k) contribution no greater than gross income.'); return; }
  setErrorBanner('engine-error', '');
  const status = document.getElementById('tax-status').value;
  const stdDed = (status === 'married' ? 31500 : 15750) * r;
  const taxable = Math.max(0, gross - stdDed - k401);
  const brackets = status === 'married'
    ? [[23850 * r, 0.10], [96950 * r, 0.12], [206700 * r, 0.22], [394600 * r, 0.24], [501050 * r, 0.32], [751600 * r, 0.35], [Infinity, 0.37]]
    : [[11925 * r, 0.10], [48475 * r, 0.12], [103350 * r, 0.22], [197300 * r, 0.24], [250525 * r, 0.32], [626350 * r, 0.35], [Infinity, 0.37]];
  let fedTax = 0, prev = 0;
  for (const [cap, rate] of brackets) { if (taxable > prev) { fedTax += (Math.min(taxable, cap) - prev) * rate; prev = cap; } }
  const fica = Math.min(gross, 176100 * r) * 0.062 + gross * 0.0145;
  const netYr = Math.max(0, gross - k401 - fedTax - fica);
  const eff = gross > 0 ? (((fedTax + fica) / gross) * 100).toFixed(1) : '0.0';
  document.getElementById('tax-net-mo').textContent = fmtMoney(netYr / 12) + '/mo';
  document.getElementById('tax-fed').textContent = fmtMoney(fedTax);
  document.getElementById('tax-fica').textContent = fmtMoney(fica);
  document.getElementById('tax-eff').textContent = eff + '%';
  document.getElementById('tax-net-yr').textContent = fmtMoney(netYr);
}

function runQuadratic() {
  const a = parseFloat(document.getElementById('qd-a').value);
  const b = parseFloat(document.getElementById('qd-b').value);
  const c = parseFloat(document.getElementById('qd-c').value);
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) { setErrorBanner('engine-error', 'Please enter valid numeric coefficients a, b, and c.'); return; }
  if (a === 0) { setErrorBanner('engine-error', 'Coefficient "a" cannot be 0 in a quadratic equation (ax² + bx + c = 0).'); document.getElementById('qd-roots').textContent = b !== 0 ? `Linear: x = ${(-c / b).toFixed(4)}` : 'Undefined'; return; }
  setErrorBanner('engine-error', '');
  const disc = b * b - 4 * a * c;
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  if (disc > 0) {
    document.getElementById('qd-roots').textContent = `x₁ = ${((-b + Math.sqrt(disc)) / (2 * a)).toFixed(4)}, x₂ = ${((-b - Math.sqrt(disc)) / (2 * a)).toFixed(4)}`;
  } else if (disc === 0) {
    document.getElementById('qd-roots').textContent = `Double Root: x = ${vx.toFixed(4)}`;
  } else {
    document.getElementById('qd-roots').textContent = `x = ${(-b / (2 * a)).toFixed(3)} ± ${(Math.sqrt(-disc) / (2 * a)).toFixed(3)}i`;
  }
  document.getElementById('qd-disc').textContent = `Discriminant Δ = ${disc.toFixed(2)} • Vertex: (${vx.toFixed(2)}, ${vy.toFixed(2)})`;
}

function runStats() {
  const nums = document.getElementById('st-input').value.split(/[,\s]+/).filter(s => s.length > 0).map(Number);
  if (!nums.length || nums.some(n => !Number.isFinite(n))) { setErrorBanner('engine-error', 'Please enter valid numbers separated by commas or spaces.'); return; }
  setErrorBanner('engine-error', '');
  const sorted = [...nums].sort((a, b) => a - b);
  const sum = nums.reduce((acc, v) => acc + v, 0);
  const mean = sum / nums.length;
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const variance = nums.length > 1 ? nums.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (nums.length - 1) : 0;
  document.getElementById('st-mean').textContent = mean.toFixed(2);
  document.getElementById('st-med').textContent = median.toFixed(2);
  document.getElementById('st-sd').textContent = Math.sqrt(variance).toFixed(2);
  document.getElementById('st-sum').textContent = `${sum.toFixed(1)} (${nums.length})`;
}

function runBmi() {
  const lbs = parseFloat(document.getElementById('bmi-lbs').value);
  const ft = parseFloat(document.getElementById('bmi-ft').value);
  const inches = parseFloat(document.getElementById('bmi-in').value) || 0;
  const totalIn = ft * 12 + inches;
  if (!Number.isFinite(lbs) || lbs <= 0 || !Number.isFinite(totalIn) || totalIn <= 12) { setErrorBanner('engine-error', 'Please enter a positive weight and valid height in feet and inches.'); return; }
  setErrorBanner('engine-error', '');
  const bmi = (lbs / (totalIn * totalIn)) * 703;
  document.getElementById('bmi-val').textContent = bmi.toFixed(1);
  const cat = document.getElementById('bmi-cat');
  if (bmi < 18.5) { cat.textContent = 'Underweight (< 18.5)'; cat.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800'; }
  else if (bmi < 25) { cat.textContent = 'Normal Weight (18.5 – 24.9)'; cat.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800'; }
  else if (bmi < 30) { cat.textContent = 'Overweight (25.0 – 29.9)'; cat.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800'; }
  else { cat.textContent = 'Obesity (30.0+)'; cat.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800'; }
  document.getElementById('bmi-range').textContent = `Healthy weight range for ${ft}′${inches}″: ${Math.round((18.5 * totalIn * totalIn) / 703)} lbs – ${Math.round((24.9 * totalIn * totalIn) / 703)} lbs`;
}

function runBmr() {
  const sex = document.getElementById('bmr-sex').value;
  const age = parseFloat(document.getElementById('bmr-age').value);
  const lbs = parseFloat(document.getElementById('bmr-lbs').value);
  const inches = parseFloat(document.getElementById('bmr-in').value);
  if (!Number.isFinite(age) || age < 10 || age > 120 || !Number.isFinite(lbs) || lbs <= 0 || !Number.isFinite(inches) || inches <= 20) { setErrorBanner('engine-error', 'Please enter a valid age (10–120), weight, and height.'); return; }
  setErrorBanner('engine-error', '');
  const bmr = 10 * (lbs * 0.453592) + 6.25 * (inches * 2.54) - 5 * age + (sex === 'm' ? 5 : -161);
  const tdee = bmr * (parseFloat(document.getElementById('bmr-act').value) || 1.55);
  document.getElementById('bmr-tdee').textContent = Math.round(tdee).toLocaleString() + ' kcal/day';
  document.getElementById('bmr-rest').textContent = Math.round(bmr).toLocaleString() + ' kcal';
  document.getElementById('bmr-cut').textContent = Math.max(1200, Math.round(tdee - 500)).toLocaleString() + ' kcal';
  document.getElementById('bmr-bulk').textContent = Math.round(tdee + 300).toLocaleString() + ' kcal';
}

function runPct() {
  const a = parseFloat(document.getElementById('pct-a').value) || 0;
  const b = parseFloat(document.getElementById('pct-b').value) || 0;
  document.getElementById('pct-res1').textContent = '= ' + ((a / 100) * b).toLocaleString(undefined, { maximumFractionDigits: 4 });
  const o = parseFloat(document.getElementById('pct-old').value);
  const n = parseFloat(document.getElementById('pct-new').value) || 0;
  if (!Number.isFinite(o) || o === 0) { setErrorBanner('engine-error', 'Old value cannot be zero when calculating percentage change.'); document.getElementById('pct-res2').textContent = 'Undefined'; return; }
  setErrorBanner('engine-error', '');
  const diff = ((n - o) / Math.abs(o)) * 100;
  document.getElementById('pct-res2').textContent = (diff >= 0 ? '+' : '') + diff.toFixed(2) + '%';
}

function runPasswordGen() {
  const len = Math.min(64, Math.max(8, parseInt(document.getElementById('pw-len').value, 10) || 16));
  const useSym = document.getElementById('pw-sym').checked;
  const useNum = document.getElementById('pw-num').checked;
  let pool = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  if (useNum) pool += '23456789';
  if (useSym) pool += '!@#$%^&*()-_=+[]{}';
  const arr = new Uint32Array(len);
  window.crypto.getRandomValues(arr);
  let pw = '';
  for (let i = 0; i < len; i++) pw += pool[arr[i] % pool.length];
  document.getElementById('pw-output').textContent = pw;
  document.getElementById('pw-entropy').textContent = `Entropy: ~${Math.round(len * Math.log2(pool.length))} bits (Cryptographically Strong)`;
}

function runWordCount() {
  const txt = document.getElementById('wc-text').value;
  const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
  const sents = txt.trim() ? txt.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;
  const secs = Math.round((words / 225) * 60);
  document.getElementById('wc-words').textContent = words;
  document.getElementById('wc-chars').textContent = txt.length;
  document.getElementById('wc-sent').textContent = sents;
  document.getElementById('wc-read').textContent = secs < 60 ? `${secs}s` : `${Math.ceil(secs / 60)} min`;
}

function mountUniversalEngine(mount, calc) {
  const c = cur();
  const field = (id, label, value, type='number', step='any') => `<label class="block text-xs font-bold text-slate-600 dark:text-slate-300">${label}<input id="${id}" type="${type}" ${type==='number'?`step="${step}"`:''} value="${value}" class="w-full mt-1 px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold text-base tabular-nums"></label>`;
  const select = (id,label,opts) => `<label class="block text-xs font-bold text-slate-600 dark:text-slate-300">${label}<select id="${id}" class="w-full mt-1 px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">${opts}</select></label>`;
  const panel = (inputs, note='') => `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">${inputs}</div><div class="mt-5 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60"><span class="text-xs font-bold uppercase text-slate-400">Result</span><div id="uni-main" data-primary-result class="mt-1 text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 break-words"></div><p id="uni-sub" class="mt-2 text-xs text-slate-500 dark:text-slate-400">${note}</p></div>`;
  const listen = (ids, fn) => { ids.forEach(id=>document.getElementById(id).addEventListener('input',fn)); ids.forEach(id=>document.getElementById(id).addEventListener('change',fn)); fn(); };
  const output = (main,sub='') => { document.getElementById('uni-main').textContent=main; document.getElementById('uni-sub').textContent=sub; };
  if (['temp','length','weight','speed'].includes(calc.engine)) {
    const sets={
      temp:{label:'Temperature',units:{'°F':1,'°C':1,'K':1},defaults:['°F','°C'],convert:(v,u)=>u==='°F'?(v-32)*5/9:u==='°C'?v:v-273.15,fromC:(v,u)=>u==='°F'?v*9/5+32:u==='°C'?v:v+273.15,fmt:u=>u},
      length:{label:'Length',units:{'Miles':1609.344,'Yards':0.9144,'Feet':0.3048,'Inches':0.0254,'Kilometers':1000,'Meters':1,'Centimeters':0.01,'Millimeters':0.001},defaults:['Feet','Meters']},
      weight:{label:'Weight',units:{'Pounds (lb)':0.45359237,'Ounces (oz)':0.028349523125,'Stones (st)':6.35029318,'Kilograms (kg)':1,'Grams (g)':0.001,'Milligrams (mg)':0.000001},defaults:['Pounds (lb)','Kilograms (kg)']},
      speed:{label:'Speed',units:{'Miles per hour (mph)':0.44704,'Feet per second (ft/s)':0.3048,'Kilometers per hour (km/h)':1/3.6,'Meters per second (m/s)':1,'Knots (kn)':0.514444},defaults:['Miles per hour (mph)','Kilometers per hour (km/h)']}
    };
    const cfg=sets[calc.engine],opts=Object.keys(cfg.units).map(u=>`<option>${u}</option>`).join('');
    mount.innerHTML=panel(field('uni-a',`${cfg.label} value`,calc.engine==='temp'?72:1)+select('uni-from','Convert from',opts)+select('uni-to','Convert to',opts));
    document.getElementById('uni-from').value=cfg.defaults[0];document.getElementById('uni-to').value=cfg.defaults[1];
    listen(['uni-a','uni-from','uni-to'],()=>{const v=Number(document.getElementById('uni-a').value),from=document.getElementById('uni-from').value,to=document.getElementById('uni-to').value;if(!Number.isFinite(v)){output('Enter a valid value');return}let result;if(calc.engine==='temp'){const celsius=cfg.convert(v,from);result=cfg.fromC(celsius,to)}else result=v*cfg.units[from]/cfg.units[to];output(`${Number(result.toPrecision(10)).toLocaleString('en-US')} ${to}`,`${v} ${from} = ${Number(result.toPrecision(10)).toLocaleString('en-US')} ${to}`)});
    return;
  }
  if(calc.engine==='age'){
    mount.innerHTML=panel(field('uni-a','Date of birth','1995-06-15','date')+`<div class="text-xs text-slate-500 self-end pb-3">Age is calculated using today’s date on your device.</div>`);
    listen(['uni-a'],()=>{const v=document.getElementById('uni-a').value;if(!v){output('Choose a birth date');return}const b=new Date(v+'T12:00:00'),now=new Date();if(b>now){output('Birth date is in the future');return}let y=now.getFullYear()-b.getFullYear(),m=now.getMonth()-b.getMonth(),d=now.getDate()-b.getDate();if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}const next=new Date(now.getFullYear(),b.getMonth(),b.getDate());if(next<new Date(now.getFullYear(),now.getMonth(),now.getDate()))next.setFullYear(now.getFullYear()+1);const days=Math.ceil((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/86400000);output(`${y} years, ${m} months, ${d} days`,`${days.toLocaleString('en-US')} days lived · ${Math.ceil((next-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/86400000)} days until next birthday`)});
    return;
  }
  if(calc.engine==='datediff'){
    const now=new Date(),end=new Date(now.getFullYear(),now.getMonth(),now.getDate()),start=new Date(end);start.setDate(start.getDate()-90);
    const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    mount.innerHTML=panel(field('uni-a','Start date',iso(start),'date')+field('uni-b','End date',iso(end),'date'));
    listen(['uni-a','uni-b'],()=>{const a=document.getElementById('uni-a').value,b=document.getElementById('uni-b').value;if(!a||!b){output('Choose both dates');return}const d1=new Date(a+'T12:00:00'),d2=new Date(b+'T12:00:00');const sign=d2>=d1?1:-1,lo=sign===1?d1:d2,hi=sign===1?d2:d1,days=Math.round((hi-lo)/86400000);let weekdays=0;for(let d=new Date(lo);d<hi;d.setDate(d.getDate()+1)){if(d.getDay()!==0&&d.getDay()!==6)weekdays++}output(`${days.toLocaleString('en-US')} calendar days`,`${(days/7).toFixed(2)} weeks · ${weekdays.toLocaleString('en-US')} weekdays (weekends excluded; public holidays are not excluded)`)});
    return;
  }
  if(calc.engine==='fuel'){
    mount.innerHTML=panel(field('uni-a','Trip distance (miles)',450)+field('uni-b','Vehicle fuel economy (MPG)',28)+field('uni-c','Gas price (USD per gallon)',3.45));
    listen(['uni-a','uni-b','uni-c'],()=>{const d=Number(document.getElementById('uni-a').value),mpg=Number(document.getElementById('uni-b').value),price=Number(document.getElementById('uni-c').value);if(d<0||mpg<=0||price<0||![d,mpg,price].every(Number.isFinite)){output('Enter valid non-negative values and MPG above zero');return}const gal=d/mpg;output(fmtMoney(gal*price,2),`${gal.toFixed(2)} gallons · ${fmtMoney(gal*price/Math.max(d,1),3)} per mile`)});
    return;
  }
  if(calc.engine==='electricity'){
    mount.innerHTML=panel(field('uni-a','Appliance power (watts)',1500)+field('uni-b','Hours used per day',6)+field('uni-c','Electricity price (USD per kWh)',0.17));
    listen(['uni-a','uni-b','uni-c'],()=>{const w=Number(document.getElementById('uni-a').value),h=Number(document.getElementById('uni-b').value),rate=Number(document.getElementById('uni-c').value);if(w<0||h<0||h>24||rate<0||![w,h,rate].every(Number.isFinite)){output('Use valid values; daily hours must be 0–24');return}const kwh=w/1000*h*30;output(`${fmtMoney(kwh*rate,2)} / month`,`${kwh.toFixed(2)} kWh per 30-day month · ${fmtMoney(kwh*rate*12,2)} estimated annual cost`)});
    return;
  }
  if(calc.engine==='tip'){
    mount.innerHTML=panel(field('uni-a',`Restaurant bill (${c.symbol})`,148)+field('uni-b','Tip percentage (%)',20)+field('uni-c','Number of people splitting bill',2,'number','1'));
    listen(['uni-a','uni-b','uni-c'],()=>{const bill=Number(document.getElementById('uni-a').value),pct=Number(document.getElementById('uni-b').value),people=Math.floor(Number(document.getElementById('uni-c').value));if(bill<0||pct<0||people<1||![bill,pct,people].every(Number.isFinite)){output('Enter a non-negative bill and tip, and at least one person');return}const tip=bill*pct/100,total=bill+tip;output(`${fmtMoney(total/people,2)} per person`,`${fmtMoney(tip,2)} tip · ${fmtMoney(total,2)} total · ${people} people`)});
    return;
  }
  if(calc.engine==='simpleint'){
    mount.innerHTML=panel(field('uni-a',`Principal (${c.symbol})`,20000)+field('uni-b','Annual simple interest rate (%)',5)+field('uni-c','Time (years)',3));
    listen(['uni-a','uni-b','uni-c'],()=>{const p=Number(document.getElementById('uni-a').value),r=Number(document.getElementById('uni-b').value),y=Number(document.getElementById('uni-c').value);if(p<0||r<0||y<0||![p,r,y].every(Number.isFinite)){output('Enter valid non-negative values');return}const interest=p*r/100*y;output(fmtMoney(p+interest,2),`${fmtMoney(interest,2)} interest over ${y} years · I = P × r × t`)});
    return;
  }
  const configs = {
    taxsplit: { l1: `Base Price (${c.symbol} ${c.code})`, v1: Math.round(1200 * c.rate), l2: 'Sales Tax / VAT (%)', v2: 8.25, fn: (a, b) => ({ main: fmtMoney(a * (1 + b / 100), 2), sub: `Tax Amount: ${fmtMoney(a * (b / 100), 2)} | Reverse Pre-Tax: ${fmtMoney(a / (1 + b / 100), 2)}` }) },
    discount: { l1: `Original Price (${c.symbol} ${c.code})`, v1: Math.round(240 * c.rate), l2: 'Discount (%)', v2: 35, fn: (a, b) => ({ main: fmtMoney(a * (1 - b / 100), 2), sub: `You Save: ${fmtMoney(a * (b / 100), 2)}` }) },
    roi: { l1: `Initial Investment (${c.symbol} ${c.code})`, v1: Math.round(10000 * c.rate), l2: `Final Value (${c.symbol} ${c.code})`, v2: Math.round(16500 * c.rate), fn: (a, b) => ({ main: `${(((b - a) / Math.max(1, a)) * 100).toFixed(2)}% ROI`, sub: `Net Gain/Loss: ${fmtMoney(b - a, 2)}` }) },
    simpleint: { l1: `Principal (${c.symbol} ${c.code})`, v1: Math.round(20000 * c.rate), l2: 'Annual Rate (%)', v2: 5, fn: (a, b) => ({ main: fmtMoney(a + a * (b / 100) * 3, 2), sub: `3-Year Simple Interest: ${fmtMoney(a * (b / 100) * 3, 2)} (${fmtMoney(a * (b / 100), 2)}/yr)` }) },
    water: { l1: 'Body Weight (lbs)', v1: 160, l2: 'Daily Workout (Minutes)', v2: 45, fn: (a, b) => { const oz = a * 0.5 + (b / 30) * 12; return { main: `${Math.round(oz)} fl oz / day`, sub: `${(oz / 8).toFixed(1)} US Cups • ${(oz * 0.0295735).toFixed(2)} Liters` }; } },
    idealweight: { l1: 'Height (Feet)', v1: 5, l2: 'Additional Inches', v2: 8, fn: (a, b) => { const over = Math.max(0, a * 12 + b - 60); const m = Math.round(110.2 + over * 5.07); const f = Math.round(100.3 + over * 5.07); return { main: `${f} – ${m} lbs`, sub: `Female Midpoint: ${f} lbs | Male Midpoint: ${m} lbs` }; } },
    heartrate: { l1: 'Your Age (Years)', v1: 40, l2: 'Resting HR (BPM)', v2: 65, fn: (a) => { const max = Math.max(80, 220 - a); return { main: `${Math.round(max * 0.6)}–${Math.round(max * 0.7)} BPM`, sub: `Max HR: ${max} BPM | Cardio Zone 3-4: ${Math.round(max * 0.7)}–${Math.round(max * 0.85)} BPM` }; } },
    protein: { l1: 'Body Weight (lbs)', v1: 175, l2: 'Multiplier (0.4=Light, 0.8=Athlete)', v2: 0.8, fn: (a, b) => ({ main: `${Math.round(a * b)}g Protein / day`, sub: `Across 4 meals: ~${Math.round((a * b) / 4)}g per meal` }) },
    lcmgcd: { l1: 'First Integer (A)', v1: 24, l2: 'Second Integer (B)', v2: 36, fn: (a, b) => { const x = Math.round(Math.abs(a)), y = Math.round(Math.abs(b)); const gcd = (u, v) => v === 0 ? u : gcd(v, u % v); const g = gcd(x, y); const l = g === 0 ? 0 : (x / g) * y; return { main: `LCM: ${l} | GCF/GCD: ${g}`, sub: `For positive integers, the GCD is the greatest common divisor.` }; } },
    geometry: { l1: 'Length / Radius (ft)', v1: 12, l2: 'Width / Height (ft)', v2: 15, fn: (a, b) => ({ main: `Area: ${(a * b).toFixed(2)} sq ft`, sub: `Perimeter: ${(2 * (a + b)).toFixed(2)} ft | Circle Area (r=${a}): ${(Math.PI * a * a).toFixed(2)} sq ft` }) },
    random: { l1: 'Minimum Value', v1: 1, l2: 'Maximum Value', v2: 500, fn: (a, b) => { const min = Math.ceil(Math.min(a, b)), max = Math.floor(Math.max(a, b)); if (max < min || !Number.isSafeInteger(min) || !Number.isSafeInteger(max) || max-min+1 > 4294967296) return { main: 'Invalid range', sub: 'Use safe integer bounds with a range no larger than 2^32.' }; const range=max-min+1,limit=Math.floor(4294967296/range)*range; const arr=new Uint32Array(1); let n; do { window.crypto.getRandomValues(arr); n=arr[0]; } while(n>=limit); const r=min+(n%range); return { main: `${r}`, sub: `Uniform integer range [${min}, ${max}]` }; } },
    length: { l1: 'Feet (ft)', v1: 6, l2: 'Additional Inches', v2: 0, fn: (a, b) => { const ft = a + b / 12; return { main: `${(ft * 0.3048).toFixed(4)} Meters`, sub: `${(ft * 12).toFixed(1)} Inches • ${(ft * 30.48).toFixed(2)} cm` }; } },
    weight: { l1: 'US Pounds (lbs)', v1: 50, l2: 'Ounces Extra', v2: 0, fn: (a, b) => { const lbs = a + b / 16; return { main: `${(lbs * 0.45359237).toFixed(3)} kg`, sub: `${Math.round(lbs * 453.592)} grams • ${(lbs * 16).toFixed(1)} oz` }; } },
    temp: { l1: 'Fahrenheit (°F)', v1: 72, l2: 'Reference Offset', v2: 0, fn: (a) => { const celsius = ((a - 32) * 5) / 9; return { main: `${celsius.toFixed(2)} °C`, sub: `${(celsius + 273.15).toFixed(2)} Kelvin` }; } },
    storage: { l1: 'Gigabytes (GB)', v1: 512, l2: 'Quantity', v2: 1, fn: (a, b) => ({ main: `${(a * b * 1000).toLocaleString()} MB`, sub: `${((a * b) / 1000).toFixed(3)} TB • Binary: ${((a * b * 1e9) / Math.pow(1024, 3)).toFixed(2)} GiB` }) },
    speed: { l1: 'Miles per Hour (mph)', v1: 65, l2: 'Hours', v2: 1, fn: (a) => ({ main: `${(a * 1.609344).toFixed(2)} km/h`, sub: `${(a * 0.44704).toFixed(2)} m/s • ${(a * 0.868976).toFixed(2)} knots` }) },
    areaunit: { l1: 'Square Feet (sq ft)', v1: 10890, l2: 'Lots', v2: 1, fn: (a, b) => { const sf = a * b; return { main: `${(sf / 43560).toFixed(4)} Acres`, sub: `${(sf / 9).toFixed(1)} Sq Yards • ${(sf * 0.092903).toFixed(1)} Sq Meters` }; } },
    age: { l1: 'Birth Year', v1: 1995, l2: 'Birth Month (1-12)', v2: 6, fn: (a, b) => { const now = new Date(); let yrs = now.getFullYear() - Math.round(a); if (now.getMonth() + 1 < b) yrs--; return { main: `${Math.max(0, yrs)} Years Old`, sub: `Approx. ${(Math.max(0, yrs) * 52).toLocaleString()} weeks lived` }; } },
    tip: { l1: `Restaurant Bill (${c.symbol} ${c.code})`, v1: Math.round(148 * c.rate), l2: 'Tip (%)', v2: 20, fn: (a, b) => { const tip = a * (b / 100); return { main: `Total: ${fmtMoney(a + tip, 2)}`, sub: `Tip: ${fmtMoney(tip, 2)} | Split 2 Ways: ${fmtMoney((a + tip) / 2, 2)} each` }; } },
    fuel: { l1: 'Trip Distance (Miles)', v1: 450, l2: 'Vehicle MPG', v2: 28, fn: (a, b) => { const gal = a / Math.max(1, b); return { main: `${fmtMoney(gal * 3.45 * c.rate, 2)} Est. Gas`, sub: `${gal.toFixed(2)} Gallons needed (@ ${fmtMoney(3.45 * c.rate, 2)}/gal)` }; } },
    datediff: { l1: 'Total Calendar Days', v1: 90, l2: 'Weeks Buffer', v2: 0, fn: (a, b) => { const d = Math.round(a + b * 7); return { main: `${d} Calendar Days`, sub: `${(d / 7).toFixed(1)} Weeks • ~${Math.round((d * 5) / 7)} Business Weekdays` }; } },
    electricity: { l1: 'Appliance Watts (W)', v1: 1500, l2: 'Hours Used / Day', v2: 6, fn: (a, b) => { const kwhMo = (a / 1000) * b * 30; return { main: `${fmtMoney(kwhMo * 0.17 * c.rate, 2)} / month`, sub: `${kwhMo.toFixed(1)} kWh/mo • ${fmtMoney(kwhMo * 0.17 * 12 * c.rate, 2)} / year` }; } }
  };

  const cfg = configs[calc.engine] || configs.discount;
  mount.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div class="space-y-4">
        <div><label for="uni-a" class="block text-xs font-bold uppercase text-slate-400">${cfg.l1}</label><input type="number" id="uni-a" value="${cfg.v1}" step="any" class="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
        <div><label for="uni-b" class="block text-xs font-bold uppercase text-slate-400">${cfg.l2}</label><input type="number" id="uni-b" value="${cfg.v2}" step="any" class="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base sm:text-sm tabular-nums" /></div>
      </div>
      <div class="bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center space-y-2">
        <span class="text-xs font-semibold uppercase text-slate-400">Calculated Result</span>
        <div id="uni-main" data-primary-result class="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums"></div>
        <p id="uni-sub" class="text-xs text-slate-500 dark:text-slate-400 pt-1"></p>
      </div>
    </div>
  `;
  const updateUni = () => {
    const rawA = document.getElementById('uni-a').value, rawB = document.getElementById('uni-b').value;
    const a = parseFloat(rawA), b = parseFloat(rawB);
    if (rawA === '' || rawB === '' || !Number.isFinite(a) || !Number.isFinite(b)) { setErrorBanner('engine-error', 'Please enter valid numeric inputs in both fields.'); return; }
    if (calc.engine === 'roi' && a <= 0) { setErrorBanner('engine-error', 'Initial investment must be greater than zero.'); return; }
    if (calc.engine === 'discount' && (b < 0 || b > 100)) { setErrorBanner('engine-error', 'Discount must be between 0% and 100%.'); return; }
    if (calc.engine === 'taxsplit' && (b < 0 || b >= 100)) { setErrorBanner('engine-error', 'Enter a tax rate from 0% up to (but not including) 100%.'); return; }
    if (['water','idealweight','heartrate','protein','geometry','areaunit','storage','electricity','fuel','tip','simpleint'].includes(calc.engine) && (a < 0 || b < 0)) { setErrorBanner('engine-error', 'Inputs must be zero or greater.'); return; }
    if (calc.engine === 'lcmgcd' && (!Number.isInteger(a) || !Number.isInteger(b))) { setErrorBanner('engine-error', 'Enter whole numbers to calculate GCD and LCM.'); return; }
    setErrorBanner('engine-error', '');
    const res = cfg.fn(a, b);
    document.getElementById('uni-main').textContent = res.main;
    document.getElementById('uni-sub').textContent = res.sub;
  };
  document.getElementById('uni-a').addEventListener('input', updateUni);
  document.getElementById('uni-b').addEventListener('input', updateUni);
  updateUni();
}

function saveGenericResult(name) {
  const el = document.querySelector('[data-primary-result]');
  addHistoryEntry(name, el ? el.textContent : 'Calculation saved');
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('ilovescalc_theme') === 'dark') document.documentElement.classList.add('dark');
  const curSel = document.getElementById('currency-select');
  if (curSel) curSel.value = currentCurrency;

  renderCategoryNavBar(window.ACTIVE_CATEGORY || 'All');
  renderHistoryDrawer();

  const searchInput = document.getElementById('global-search') || document.getElementById('site-search');
  const searchDropdown = document.getElementById('search-dropdown');
  const mobileSearchInput = document.getElementById('mobile-search');
  const mobileSearchDropdown = document.getElementById('mobile-search-dropdown');

  wireSearchBox(searchInput, searchDropdown, document.getElementById('search-results-list'));
  wireSearchBox(mobileSearchInput, mobileSearchDropdown, document.getElementById('mobile-search-results'));

  document.addEventListener('click', e => {
    if (searchInput && !searchInput.contains(e.target) && searchDropdown && !searchDropdown.contains(e.target)) searchDropdown.classList.add('hidden');
    if (mobileSearchInput && !mobileSearchInput.contains(e.target) && mobileSearchDropdown && !mobileSearchDropdown.contains(e.target)) mobileSearchDropdown.classList.add('hidden');
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });
});
