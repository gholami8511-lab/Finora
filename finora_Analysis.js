"use strict";

/* =========================================
   FINORA - FINANCIAL ANALYSIS
   Synced with Dashboard, Transactions, Wallet, Categories & Settings
   Responsive | Mobile Drawer | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

const periodSelect = document.getElementById("analysis-period");
const accountSelect = document.getElementById("analysis-account");

// KPI Cards
const savingsRateEl = document.getElementById("kpi-savings-rate");
const savingsRateBadgeEl = document.getElementById("savings-rate-badge");
const dailyExpenseEl = document.getElementById("kpi-daily-expense");
const expenseRatioEl = document.getElementById("kpi-expense-ratio");
const largestExpenseEl = document.getElementById("kpi-largest-expense");
const largestExpenseTitleEl = document.getElementById("kpi-largest-expense-title");

// Projection Elements
const projectionStatusBadgeEl = document.getElementById("projection-status-badge");
const projectionSpentEl = document.getElementById("projection-spent-so-far");
const projectionEstimatedTotalEl = document.getElementById("projection-estimated-total");
const projectionEstimatedBalanceEl = document.getElementById("projection-estimated-balance");
const projectionUsagePercentEl = document.getElementById("projection-usage-percent");
const projectionProgressBarEl = document.getElementById("projection-progress-bar");

// Charts & Breakdown
const trendChartContainer = document.getElementById("monthly-trend-chart");
const trendEmptyEl = document.getElementById("trend-empty-state");

const expenseDonutLayoutEl = document.getElementById("expense-donut-layout");
const expenseDonutChartEl = document.getElementById("expense-donut-chart");
const donutTotalExpenseEl = document.getElementById("donut-total-expense");
const expenseBreakdownListEl = document.getElementById("expense-breakdown-list");
const expenseBreakdownEmptyEl = document.getElementById("expense-breakdown-empty");

const incomeBreakdownListEl = document.getElementById("income-breakdown-list");
const incomeBreakdownEmptyEl = document.getElementById("income-breakdown-empty");

const periodComparisonListEl = document.getElementById("period-comparison-list");
const smartInsightsListEl = document.getElementById("smart-insights-list");

// Topbar Controls
const languageButton = document.getElementById("language-btn");
const themeButton = document.querySelector(".theme-btn");
const topbarUserAvatar = document.getElementById("topbar-user-avatar");
const topbarUserName = document.getElementById("topbar-user-name");

// Mobile Sidebar Drawer Elements
const sidebarEl = document.getElementById("sidebar");
const sidebarOverlayEl = document.getElementById("sidebar-overlay");
const menuToggleBtn = document.getElementById("menu-toggle-btn");
const sidebarCloseBtn = document.getElementById("sidebar-close-btn");

// Notifications Elements
const notificationWrapper = document.getElementById("notification-wrapper");
const notificationBtn = document.getElementById("notification-btn");
const notificationBadge = document.getElementById("notification-badge");
const notificationPanel = document.getElementById("notification-panel");
const notificationList = document.getElementById("notification-list");


/* =========================================
   2. MOBILE SIDEBAR DRAWER
========================================= */

function openMobileSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.add("open");
    if (sidebarOverlayEl) sidebarOverlayEl.classList.add("active");
    document.body.classList.add("sidebar-open");
    if (menuToggleBtn) menuToggleBtn.setAttribute("aria-expanded", "true");
}

function closeMobileSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.remove("open");
    if (sidebarOverlayEl) sidebarOverlayEl.classList.remove("active");
    document.body.classList.remove("sidebar-open");
    if (menuToggleBtn) menuToggleBtn.setAttribute("aria-expanded", "false");
}

if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", () => {
        if (sidebarEl?.classList.contains("open")) {
            closeMobileSidebar();
        } else {
            openMobileSidebar();
        }
    });
}

if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
}

if (sidebarOverlayEl) {
    sidebarOverlayEl.addEventListener("click", closeMobileSidebar);
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && sidebarEl?.classList.contains("open")) {
        closeMobileSidebar();
    }
});

if (sidebarEl) {
    sidebarEl.querySelectorAll("a.nav-item, a.nav-subitem, a.nav-toggle-main").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 900) {
                closeMobileSidebar();
            }
        });
    });
}

window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && sidebarEl?.classList.contains("open")) {
        closeMobileSidebar();
    }
});


/* =========================================
   3. STORAGE KEYS & STATE
========================================= */

const STORAGE_KEYS = {
    transactions: "finora_transactions",
    accounts: "finora_wallet_accounts",
    categories: "finora_categories",
    settings: "finora_settings"
};

const DEFAULT_SETTINGS = {
    userName: "",
    userEmail: "",
    userAvatar: "U",
    currencyDisplay: "dual",
    monthlyExpenseLimit: 0,
    defaultTxType: "expense",
    enableAlerts: true
};

const COLOR_PALETTE = [
    "#10B981", "#3B82F6", "#F59E0B", "#F87171",
    "#A855F7", "#14B8A6", "#EC4899", "#6366F1"
];

let currentLanguage =
    localStorage.getItem("finora-language") ||
    localStorage.getItem("finora_language") ||
    "fa";


/* =========================================
   4. TRANSLATIONS
========================================= */

const translations = {
    fa: {
        dashboard: "داشبورد",
        transactions: "تراکنش‌ها",
        accounts: "حساب‌ها و کیف پول‌ها",
        categories: "دسته‌بندی‌ها",
        navAllCategories: "همه دسته‌بندی‌ها",
        navExpenseCategories: "دسته‌های هزینه",
        navIncomeCategories: "دسته‌های درآمد",
        analysis: "تحلیل مالی",
        reports: "گزارش‌های مالی",
        settings: "تنظیمات",
        notifications: "اعلان‌ها",
        user: "کاربر",
        lightMode: "تم روشن",
        darkMode: "تم تاریک",

        analysisDescription: "بررسی عمیق روند درآمد، الگوهای هزینه و سلامت مالی شما",
        analysisOverviewTitle: "شاخص‌ها و تحلیل رفتار مالی",
        analysisOverviewDesc: "عملکرد مالی خود را در بازه‌های مختلف مقایسه کنید و نقاط قابل بهبود را بشناسید.",
        period: "بازه زمانی:",
        currentMonth: "ماه جاری",
        last3Months: "۳ ماه اخیر",
        last6Months: "۶ ماه اخیر",
        lastYear: "یک سال اخیر",
        allTime: "کل دوره",
        account: "حساب:",
        allAccounts: "همه حساب‌ها",

        savingsRate: "نرخ پس‌انداز",
        savingsRateDesc: "درصد درآمد باقی‌مانده در این بازه",
        dailyAvgExpense: "میانگین هزینه روزانه",
        dailyAvgExpenseDesc: "میانگین مخارج در هر روز",
        expenseToIncomeRatio: "نسبت هزینه به درآمد",
        expenseToIncomeDesc: "سهم مخارج از کل درآمد دوره",
        largestExpense: "بزرگ‌ترین هزینه دوره",

        monthProjectionTitle: "وضعیت مصرف و پیش‌بینی پایان ماه",
        monthProjectionDesc: "برآورد هزینه‌ها تا پایان ماه جاری بر اساس الگوی خرج روزانه شما",
        spentSoFar: "هزینه تا امروز",
        estimatedMonthEnd: "پیش‌بینی کل هزینه ماه",
        projectedBalance: "مانده پیش‌بینی‌شده ماه",
        incomeUsageProgress: "میزان مصرف درآمد ماه جاری",

        monthlyTrendTitle: "روند ماهانه درآمد و هزینه",
        monthlyTrendDesc: "مقایسه مجموع درآمد و مخارج در ۶ ماه اخیر",
        income: "درآمد",
        expense: "هزینه",
        noAnalysisData: "داده‌ای برای نمایش وجود ندارد.",
        noAnalysisDataHint: "پس از ثبت تراکنش‌ها، نمودار روند ماهانه اینجا ترسیم می‌شود.",

        expenseBreakdownTitle: "تفکیک هزینه‌ها بر اساس دسته‌بندی",
        expenseBreakdownDesc: "سهم هر دسته از کل مخارج بازه انتخاب‌شده",
        totalExpenseLabel: "کل هزینه",
        noExpenseData: "هزینه‌ای در این بازه ثبت نشده است.",
        noExpenseDataHint: "با ثبت هزینه‌ها، سهم هر دسته‌بندی اینجا نمایش داده می‌شود.",

        incomeBreakdownTitle: "سهم منابع درآمدی",
        incomeBreakdownDesc: "ترکیب درآمدهای ثبت‌شده در بازه انتخاب‌شده",
        noIncomeData: "درآمدی در این بازه ثبت نشده است.",
        noIncomeDataHint: "با ثبت درآمدها، تفکیک منابع درآمدی اینجا نمایش داده می‌شود.",

        periodComparisonTitle: "مقایسه با ماه گذشته",
        periodComparisonDesc: "تغییرات درآمد، هزینه و پس‌انداز نسبت به ماه قبل",

        smartInsightsTitle: "تحلیل‌ها و پیشنهادهای هوشمند مالی",
        smartInsightsDesc: "نتیجه‌گیری‌های خودکار بر اساس رفتار مالی ثبت‌شده شما",

        statusExcellent: "عالی",
        statusGood: "مطلوب",
        statusWarning: "نیازمند توجه",
        statusDanger: "هشدار کسری",
        statusNoData: "بدون داده",

        compIncome: "درآمد ماه جاری",
        compExpense: "هزینه ماه جاری",
        compSavings: "خالص پس‌انداز ماه جاری",
        noChange: "بدون تغییر",

        rial: "ریال",
        toman: "تومان",
        uncategorized: "سایر / بدون دسته",
        noNotifications: "اعلان جدیدی وجود ندارد."
    },

    en: {
        dashboard: "Dashboard",
        transactions: "Transactions",
        accounts: "Accounts & Wallets",
        categories: "Categories",
        navAllCategories: "All Categories",
        navExpenseCategories: "Expense Categories",
        navIncomeCategories: "Income Categories",
        analysis: "Financial Analysis",
        reports: "Financial Reports",
        settings: "Settings",
        notifications: "Notifications",
        user: "User",
        lightMode: "Light Mode",
        darkMode: "Dark Mode",

        analysisDescription: "Deep insights into your income trends, spending habits, and financial health",
        analysisOverviewTitle: "Financial Behavior & KPIs",
        analysisOverviewDesc: "Compare your financial performance across timeframes and spot areas for improvement.",
        period: "Period:",
        currentMonth: "Current Month",
        last3Months: "Last 3 Months",
        last6Months: "Last 6 Months",
        lastYear: "Last Year",
        allTime: "All Time",
        account: "Account:",
        allAccounts: "All Accounts",

        savingsRate: "Savings Rate",
        savingsRateDesc: "Share of income saved in this period",
        dailyAvgExpense: "Daily Avg. Expense",
        dailyAvgExpenseDesc: "Average spending per day",
        expenseToIncomeRatio: "Expense-to-Income Ratio",
        expenseToIncomeDesc: "Expenses share of total period income",
        largestExpense: "Largest Expense",

        monthProjectionTitle: "Current Month Projection",
        monthProjectionDesc: "Estimated end-of-month expenses based on your daily spending pace",
        spentSoFar: "Spent So Far",
        estimatedMonthEnd: "Projected Monthly Expense",
        projectedBalance: "Projected Month Balance",
        incomeUsageProgress: "Current Month Income Usage",

        monthlyTrendTitle: "Monthly Income vs Expense",
        monthlyTrendDesc: "Comparison of income and expenses over the last 6 months",
        income: "Income",
        expense: "Expense",
        noAnalysisData: "No data available to display.",
        noAnalysisDataHint: "Record transactions to view your monthly trend chart here.",

        expenseBreakdownTitle: "Expense Breakdown by Category",
        expenseBreakdownDesc: "Share of each category in the selected period",
        totalExpenseLabel: "Total Expense",
        noExpenseData: "No expenses recorded in this period.",
        noExpenseDataHint: "Record expenses to view category breakdown here.",

        incomeBreakdownTitle: "Income Sources Share",
        incomeBreakdownDesc: "Breakdown of recorded income in the selected period",
        noIncomeData: "No income recorded in this period.",
        noIncomeDataHint: "Record income to view sources breakdown here.",

        periodComparisonTitle: "Month-over-Month Comparison",
        periodComparisonDesc: "Changes in income, expenses, and savings vs last month",

        smartInsightsTitle: "Smart Financial Insights",
        smartInsightsDesc: "Automated takeaways based on your recorded financial activity",

        statusExcellent: "Excellent",
        statusGood: "Healthy",
        statusWarning: "Caution",
        statusDanger: "Deficit Alert",
        statusNoData: "No Data",

        compIncome: "Current Month Income",
        compExpense: "Current Month Expense",
        compSavings: "Current Month Net Savings",
        noChange: "No Change",

        rial: "IRR",
        toman: "Toman",
        uncategorized: "Other / Uncategorized",
        noNotifications: "No new notifications."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   5. STORAGE & FORMATTING HELPERS
========================================= */

function loadStorageArray(key) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error(`Error loading ${key}:`, error);
        return [];
    }
}

function loadSettings() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.settings);
        if (!raw) return { ...DEFAULT_SETTINGS };
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_SETTINGS, ...(parsed && typeof parsed === "object" ? parsed : {}) };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

function formatNumber(num) {
    return new Intl.NumberFormat(
        currentLanguage === "fa" ? "fa-IR" : "en-US",
        { maximumFractionDigits: 0 }
    ).format(Number(num) || 0);
}

function formatPercent(num) {
    const val = Math.round((Number(num) || 0) * 10) / 10;
    const formatted = new Intl.NumberFormat(
        currentLanguage === "fa" ? "fa-IR" : "en-US",
        { maximumFractionDigits: 1 }
    ).format(val);
    return currentLanguage === "fa" ? `${formatted}٪` : `${formatted}%`;
}

function formatMoney(rialAmount) {
    const settings = loadSettings();
    const mode = settings.currencyDisplay || "dual";
    const rial = Math.round(Number(rialAmount) || 0);
    const toman = Math.trunc(rial / 10);

    if (mode === "rial") return `${formatNumber(rial)} ${t("rial")}`;
    if (mode === "toman") return `${formatNumber(toman)} ${t("toman")}`;
    return `${formatNumber(rial)} ${t("rial")} (${formatNumber(toman)} ${t("toman")})`;
}

function formatCompactMoney(rialAmount) {
    const settings = loadSettings();
    const mode = settings.currencyDisplay || "dual";
    const rial = Math.round(Number(rialAmount) || 0);
    const toman = Math.trunc(rial / 10);

    if (mode === "rial") return `${formatNumber(rial)} ${t("rial")}`;
    return `${formatNumber(toman)} ${t("toman")}`;
}

function parseTxDate(dateStr) {
    if (!dateStr) return null;
    const d = new Date(`${dateStr}T12:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
}

function getAccountName(accValue, walletAccounts) {
    if (!accValue) return "-";
    const match = walletAccounts.find(a => a.id === accValue || a.name === accValue);
    if (match) return match.name;

    const defaults = {
        fa: { melli: "بانک ملی", mellat: "بانک ملت", cash: "کیف پول نقدی", "main-bank": "حساب بانکی اصلی", savings: "حساب پس‌انداز" },
        en: { melli: "Melli Bank", mellat: "Mellat Bank", cash: "Cash Wallet", "main-bank": "Main Bank Account", savings: "Savings Account" }
    };
    return defaults[currentLanguage]?.[accValue] || accValue;
}

function getCategoryMeta(catKey, categories, index = 0) {
    const fallbackColor = COLOR_PALETTE[index % COLOR_PALETTE.length];
    if (!catKey) return { name: t("uncategorized"), color: fallbackColor };

    const norm = String(catKey).trim().toLowerCase();
    const match = categories.find(
        c =>
            String(c.id || "").toLowerCase() === norm ||
            String(c.nameFa || "").toLowerCase() === norm ||
            String(c.nameEn || "").toLowerCase() === norm
    );

    if (match) {
        return {
            name: currentLanguage === "fa" ? match.nameFa : match.nameEn,
            color: match.color || fallbackColor
        };
    }

    const builtInNames = {
        fa: {
            salary: "حقوق و دستمزد", business: "درآمد کسب‌وکار", freelance: "پروژه و فریلنسری",
            investment: "سرمایه‌گذاری", "other-income": "سایر درآمدها", food: "خوراک و مواد غذایی",
            housing: "مسکن و خانه", transport: "حمل‌ونقل", vehicle: "خودرو و موتورسیکلت",
            shopping: "خرید و پوشاک", health: "سلامت و درمان", education: "آموزش",
            entertainment: "تفریح و سرگرمی", bills: "قبوض و ارتباطات", "other-expense": "سایر هزینه‌ها"
        },
        en: {
            salary: "Salary", business: "Business Income", freelance: "Freelance Projects",
            investment: "Investment", "other-income": "Other Income", food: "Food & Groceries",
            housing: "Housing", transport: "Transportation", vehicle: "Vehicle & Motorcycle",
            shopping: "Shopping & Clothing", health: "Health", education: "Education",
            entertainment: "Entertainment", bills: "Bills & Communication", "other-expense": "Other Expenses"
        }
    };

    return {
        name: builtInNames[currentLanguage]?.[catKey] || catKey,
        color: fallbackColor
    };
}


/* =========================================
   6. FILTERING & ACCOUNT DROPDOWN
========================================= */

function populateAccountFilter(walletAccounts, allTransactions) {
    if (!accountSelect) return;

    const prev = accountSelect.value || "all";
    accountSelect.replaceChildren();

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = t("allAccounts");
    accountSelect.appendChild(allOpt);

    const seen = new Set();

    walletAccounts.forEach(acc => {
        if (seen.has(acc.id)) return;
        seen.add(acc.id);
        const opt = document.createElement("option");
        opt.value = acc.id;
        opt.textContent = acc.name;
        accountSelect.appendChild(opt);
    });

    allTransactions.forEach(tx => {
        if (tx.account && !seen.has(tx.account)) {
            seen.add(tx.account);
            const opt = document.createElement("option");
            opt.value = tx.account;
            opt.textContent = getAccountName(tx.account, walletAccounts);
            accountSelect.appendChild(opt);
        }
    });

    if ([...accountSelect.options].some(o => o.value === prev)) {
        accountSelect.value = prev;
    }
}

function getFilteredTransactions(allTransactions) {
    const period = periodSelect?.value || "current-month";
    const selectedAccount = accountSelect?.value || "all";
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();

    return allTransactions.filter(tx => {
        if (selectedAccount !== "all" && tx.account !== selectedAccount) return false;
        if (period === "all") return true;

        const d = parseTxDate(tx.date);
        if (!d) return false;

        if (period === "current-month") {
            return d.getFullYear() === curY && d.getMonth() === curM;
        }

        if (period === "last-3-months") {
            const start = new Date(curY, curM - 2, 1);
            return d >= start && d <= now;
        }

        if (period === "last-6-months") {
            const start = new Date(curY, curM - 5, 1);
            return d >= start && d <= now;
        }

        if (period === "last-year") {
            const start = new Date(curY, curM - 11, 1);
            return d >= start && d <= now;
        }

        return true;
    });
}

function getDaysCountForPeriod(filteredTransactions) {
    const period = periodSelect?.value || "current-month";
    const now = new Date();

    if (period === "current-month") return Math.max(1, now.getDate());
    if (period === "last-3-months") return 90;
    if (period === "last-6-months") return 180;
    if (period === "last-year") return 365;

    const dates = filteredTransactions
        .map(tx => parseTxDate(tx.date))
        .filter(Boolean)
        .sort((a, b) => a - b);

    if (dates.length < 2) return 1;
    const diffDays = Math.ceil((dates[dates.length - 1] - dates[0]) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diffDays);
}


/* =========================================
   7. RENDER KPI CARDS & PROJECTION
========================================= */

function renderKPIs(filteredTransactions) {
    let totalIncome = 0;
    let totalExpense = 0;
    let largestExpense = null;

    filteredTransactions.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") totalIncome += amount;
        if (tx.type === "expense") {
            totalExpense += amount;
            if (!largestExpense || amount > largestExpense.amount) {
                largestExpense = { amount, title: tx.title || "-" };
            }
        }
    });

    const savingsRate = totalIncome > 0
        ? ((totalIncome - totalExpense) / totalIncome) * 100
        : 0;
    const expenseRatio = totalIncome > 0
        ? (totalExpense / totalIncome) * 100
        : 0;
    const daysCount = getDaysCountForPeriod(filteredTransactions);
    const dailyAvgExpense = totalExpense / daysCount;

    if (savingsRateEl) savingsRateEl.textContent = formatPercent(savingsRate);

    if (savingsRateBadgeEl) {
        savingsRateBadgeEl.className = "kpi-badge";
        if (totalIncome === 0 && totalExpense === 0) {
            savingsRateBadgeEl.textContent = t("statusNoData");
        } else if (savingsRate >= 25) {
            savingsRateBadgeEl.textContent = t("statusExcellent");
        } else if (savingsRate >= 10) {
            savingsRateBadgeEl.textContent = t("statusGood");
        } else if (savingsRate >= 0) {
            savingsRateBadgeEl.classList.add("warning");
            savingsRateBadgeEl.textContent = t("statusWarning");
        } else {
            savingsRateBadgeEl.classList.add("danger");
            savingsRateBadgeEl.textContent = t("statusDanger");
        }
    }

    if (dailyExpenseEl) dailyExpenseEl.textContent = formatMoney(dailyAvgExpense);
    if (expenseRatioEl) expenseRatioEl.textContent = formatPercent(expenseRatio);
    if (largestExpenseEl) largestExpenseEl.textContent = formatMoney(largestExpense ? largestExpense.amount : 0);
    if (largestExpenseTitleEl) largestExpenseTitleEl.textContent = largestExpense ? largestExpense.title : "---";
}

function renderProjection(allTransactions) {
    const selectedAccount = accountSelect?.value || "all";
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();
    const daysPassed = Math.max(1, now.getDate());
    const daysInMonth = new Date(curY, curM + 1, 0).getDate();

    let monthIncome = 0;
    let monthExpense = 0;

    allTransactions.forEach(tx => {
        if (selectedAccount !== "all" && tx.account !== selectedAccount) return;
        const d = parseTxDate(tx.date);
        if (!d || d.getFullYear() !== curY || d.getMonth() !== curM) return;
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") monthIncome += amount;
        if (tx.type === "expense") monthExpense += amount;
    });

    const projectedTotalExpense = (monthExpense / daysPassed) * daysInMonth;
    const projectedBalance = monthIncome - projectedTotalExpense;
    const usagePercent = monthIncome > 0 ? (monthExpense / monthIncome) * 100 : 0;

    if (projectionSpentEl) projectionSpentEl.textContent = formatMoney(monthExpense);
    if (projectionEstimatedTotalEl) projectionEstimatedTotalEl.textContent = formatMoney(projectedTotalExpense);
    if (projectionEstimatedBalanceEl) projectionEstimatedBalanceEl.textContent = formatMoney(projectedBalance);
    if (projectionUsagePercentEl) projectionUsagePercentEl.textContent = formatPercent(usagePercent);

    if (projectionProgressBarEl) {
        projectionProgressBarEl.style.width = `${Math.min(100, Math.max(0, usagePercent))}%`;
        projectionProgressBarEl.className = "progress-fill";
        if (usagePercent >= 100) projectionProgressBarEl.classList.add("danger");
        else if (usagePercent >= 80) projectionProgressBarEl.classList.add("warning");
    }

    if (projectionStatusBadgeEl) {
        projectionStatusBadgeEl.className = "projection-status-badge";
        if (monthIncome === 0 && monthExpense === 0) {
            projectionStatusBadgeEl.textContent = t("statusNoData");
        } else if (projectedBalance < 0) {
            projectionStatusBadgeEl.classList.add("danger");
            projectionStatusBadgeEl.textContent = t("statusDanger");
        } else if (usagePercent >= 80) {
            projectionStatusBadgeEl.classList.add("warning");
            projectionStatusBadgeEl.textContent = t("statusWarning");
        } else {
            projectionStatusBadgeEl.textContent = t("statusGood");
        }
    }
}


/* =========================================
   8. RENDER CHARTS (TREND, DONUT, INCOME)
========================================= */

function renderMonthlyTrendChart(allTransactions) {
    if (!trendChartContainer) return;
    trendChartContainer.replaceChildren();

    const selectedAccount = accountSelect?.value || "all";
    const now = new Date();
    const buckets = [];

    for (let i = 5; i >= 0; i--) {
        const ref = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const label = new Intl.DateTimeFormat(
            currentLanguage === "fa" ? "fa-IR" : "en-US",
            { month: "short" }
        ).format(ref);

        buckets.push({
            year: ref.getFullYear(),
            month: ref.getMonth(),
            label,
            income: 0,
            expense: 0
        });
    }

    allTransactions.forEach(tx => {
        if (selectedAccount !== "all" && tx.account !== selectedAccount) return;
        const d = parseTxDate(tx.date);
        if (!d) return;
        const bucket = buckets.find(b => b.year === d.getFullYear() && b.month === d.getMonth());
        if (!bucket) return;
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") bucket.income += amount;
        if (tx.type === "expense") bucket.expense += amount;
    });

    const maxVal = Math.max(...buckets.flatMap(b => [b.income, b.expense]), 0);

    if (maxVal === 0) {
        trendChartContainer.hidden = true;
        if (trendEmptyEl) trendEmptyEl.hidden = false;
        return;
    }

    trendChartContainer.hidden = false;
    if (trendEmptyEl) trendEmptyEl.hidden = true;

    const grid = document.createElement("div");
    grid.className = "bar-chart-grid";

    buckets.forEach(bucket => {
        const group = document.createElement("div");
        group.className = "bar-group";

        const pair = document.createElement("div");
        pair.className = "bar-pair";

        const incBar = document.createElement("div");
        incBar.className = "chart-bar income";
        incBar.style.height = `${Math.max(3, (bucket.income / maxVal) * 100)}%`;
        incBar.title = `${t("income")}: ${formatMoney(bucket.income)}`;

        const expBar = document.createElement("div");
        expBar.className = "chart-bar expense";
        expBar.style.height = `${Math.max(3, (bucket.expense / maxVal) * 100)}%`;
        expBar.title = `${t("expense")}: ${formatMoney(bucket.expense)}`;

        pair.append(incBar, expBar);

        const label = document.createElement("span");
        label.className = "bar-label";
        label.textContent = bucket.label;

        group.append(pair, label);
        grid.appendChild(group);
    });

    trendChartContainer.appendChild(grid);
}

function renderExpenseBreakdown(filteredTransactions, categories) {
    if (!expenseDonutLayoutEl || !expenseBreakdownListEl || !expenseDonutChartEl) return;

    const expenseMap = new Map();
    let totalExpense = 0;

    filteredTransactions.forEach(tx => {
        if (tx.type !== "expense") return;
        const amount = Number(tx.amount) || 0;
        if (amount <= 0) return;
        totalExpense += amount;
        const key = tx.category || "uncategorized";
        expenseMap.set(key, (expenseMap.get(key) || 0) + amount);
    });

    if (totalExpense === 0 || expenseMap.size === 0) {
        expenseDonutLayoutEl.hidden = true;
        if (expenseBreakdownEmptyEl) expenseBreakdownEmptyEl.hidden = false;
        return;
    }

    expenseDonutLayoutEl.hidden = false;
    if (expenseBreakdownEmptyEl) expenseBreakdownEmptyEl.hidden = true;

    const sorted = [...expenseMap.entries()].sort((a, b) => b[1] - a[1]);
    if (donutTotalExpenseEl) donutTotalExpenseEl.textContent = formatCompactMoney(totalExpense);

    expenseBreakdownListEl.replaceChildren();
    const gradientParts = [];
    let currentDeg = 0;

    sorted.forEach(([catKey, amount], idx) => {
        const meta = getCategoryMeta(catKey, categories, idx);
        const percent = (amount / totalExpense) * 100;
        const sliceDeg = (amount / totalExpense) * 360;

        gradientParts.push(`${meta.color} ${currentDeg.toFixed(1)}deg ${(currentDeg + sliceDeg).toFixed(1)}deg`);
        currentDeg += sliceDeg;

        if (idx < 6) {
            const item = document.createElement("div");
            item.className = "breakdown-item";

            const row = document.createElement("div");
            row.className = "breakdown-row";

            const nameSpan = document.createElement("span");
            nameSpan.className = "breakdown-name";

            const dot = document.createElement("i");
            dot.className = "breakdown-color";
            dot.style.background = meta.color;

            nameSpan.append(dot, document.createTextNode(meta.name));

            const valueSpan = document.createElement("span");
            valueSpan.className = "breakdown-value";
            valueSpan.textContent = `${formatCompactMoney(amount)} (${formatPercent(percent)})`;

            row.append(nameSpan, valueSpan);
            item.appendChild(row);
            expenseBreakdownListEl.appendChild(item);
        }
    });

    expenseDonutChartEl.style.background = `conic-gradient(${gradientParts.join(", ")})`;
}

function renderIncomeBreakdown(filteredTransactions, categories) {
    if (!incomeBreakdownListEl) return;
    incomeBreakdownListEl.replaceChildren();

    const incomeMap = new Map();
    let totalIncome = 0;

    filteredTransactions.forEach(tx => {
        if (tx.type !== "income") return;
        const amount = Number(tx.amount) || 0;
        if (amount <= 0) return;
        totalIncome += amount;
        const key = tx.category || "uncategorized";
        incomeMap.set(key, (incomeMap.get(key) || 0) + amount);
    });

    if (totalIncome === 0 || incomeMap.size === 0) {
        incomeBreakdownListEl.hidden = true;
        if (incomeBreakdownEmptyEl) incomeBreakdownEmptyEl.hidden = false;
        return;
    }

    incomeBreakdownListEl.hidden = false;
    if (incomeBreakdownEmptyEl) incomeBreakdownEmptyEl.hidden = true;

    const sorted = [...incomeMap.entries()].sort((a, b) => b[1] - a[1]);

    sorted.forEach(([catKey, amount], idx) => {
        const meta = getCategoryMeta(catKey, categories, idx);
        const percent = (amount / totalIncome) * 100;

        const item = document.createElement("div");
        item.className = "income-bar-item";

        const metaRow = document.createElement("div");
        metaRow.className = "income-bar-meta";

        const title = document.createElement("strong");
        title.textContent = meta.name;

        const value = document.createElement("span");
        value.textContent = `${formatMoney(amount)} (${formatPercent(percent)})`;

        metaRow.append(title, value);

        const track = document.createElement("div");
        track.className = "income-bar-track";

        const fill = document.createElement("div");
        fill.className = "income-bar-fill";
        fill.style.width = `${Math.min(100, percent)}%`;
        fill.style.background = meta.color;

        track.appendChild(fill);
        item.append(metaRow, track);
        incomeBreakdownListEl.appendChild(item);
    });
}


/* =========================================
   9. PERIOD COMPARISON & SMART INSIGHTS
========================================= */

function renderPeriodComparison(allTransactions) {
    if (!periodComparisonListEl) return;
    periodComparisonListEl.replaceChildren();

    const selectedAccount = accountSelect?.value || "all";
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();
    const prevDate = new Date(curY, curM - 1, 1);
    const prevY = prevDate.getFullYear();
    const prevM = prevDate.getMonth();

    let curIncome = 0, curExpense = 0;
    let prevIncome = 0, prevExpense = 0;

    allTransactions.forEach(tx => {
        if (selectedAccount !== "all" && tx.account !== selectedAccount) return;
        const d = parseTxDate(tx.date);
        if (!d) return;
        const amount = Number(tx.amount) || 0;

        if (d.getFullYear() === curY && d.getMonth() === curM) {
            if (tx.type === "income") curIncome += amount;
            if (tx.type === "expense") curExpense += amount;
        } else if (d.getFullYear() === prevY && d.getMonth() === prevM) {
            if (tx.type === "income") prevIncome += amount;
            if (tx.type === "expense") prevExpense += amount;
        }
    });

    const curSavings = curIncome - curExpense;
    const prevSavings = prevIncome - prevExpense;

    const rows = [
        { label: t("compIncome"), current: curIncome, previous: prevIncome, goodWhenHigher: true },
        { label: t("compExpense"), current: curExpense, previous: prevExpense, goodWhenHigher: false },
        { label: t("compSavings"), current: curSavings, previous: prevSavings, goodWhenHigher: true }
    ];

    rows.forEach(item => {
        const row = document.createElement("div");
        row.className = "comparison-row";

        const info = document.createElement("div");
        info.className = "comparison-info";

        const span = document.createElement("span");
        span.textContent = item.label;

        const strong = document.createElement("strong");
        strong.textContent = formatMoney(item.current);

        info.append(span, strong);

        const badge = document.createElement("span");
        badge.className = "comparison-change";

        if (item.previous === 0) {
            badge.classList.add("neutral");
            badge.textContent = item.current === 0 ? t("noChange") : "+100%";
        } else {
            const pct = ((item.current - item.previous) / Math.abs(item.previous)) * 100;
            const rounded = Math.round(pct * 10) / 10;
            const sign = rounded > 0 ? "+" : "";
            badge.textContent = `${sign}${formatPercent(rounded)}`;

            if (rounded === 0) {
                badge.classList.add("neutral");
            } else {
                const isPositive = item.goodWhenHigher ? rounded > 0 : rounded < 0;
                badge.classList.add(isPositive ? "positive" : "negative");
            }
        }

        row.append(info, badge);
        periodComparisonListEl.appendChild(row);
    });
}

function renderSmartInsights(filteredTransactions, categories) {
    if (!smartInsightsListEl) return;
    smartInsightsListEl.replaceChildren();

    let totalIncome = 0;
    let totalExpense = 0;
    const catTotals = new Map();

    filteredTransactions.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") totalIncome += amount;
        if (tx.type === "expense") {
            totalExpense += amount;
            const key = tx.category || "uncategorized";
            catTotals.set(key, (catTotals.get(key) || 0) + amount);
        }
    });

    const insights = [];

    if (totalIncome === 0 && totalExpense === 0) {
        insights.push({
            level: "",
            text: currentLanguage === "fa"
                ? "هنوز تراکنشی در این بازه ثبت نشده است. پس از ثبت درآمدها و هزینه‌ها، تحلیل‌های هوشمند اینجا نمایش داده می‌شوند."
                : "No transactions recorded in this period yet. Smart insights will appear once you add income and expenses."
        });
    } else {
        if (totalIncome > 0) {
            const rate = ((totalIncome - totalExpense) / totalIncome) * 100;
            if (rate < 0) {
                insights.push({
                    level: "danger",
                    text: currentLanguage === "fa"
                        ? `مخارج شما در این دوره ${formatMoney(totalExpense - totalIncome)} بیش از درآمد بوده است. بررسی هزینه‌های غیراضطراری توصیه می‌شود.`
                        : `Your expenses exceeded income by ${formatMoney(totalExpense - totalIncome)} in this period. Consider reviewing non-essential costs.`
                });
            } else if (rate >= 25) {
                insights.push({
                    level: "",
                    text: currentLanguage === "fa"
                        ? `عملکرد عالی! توانسته‌اید ${formatPercent(rate)} از درآمد این دوره را پس‌انداز کنید.`
                        : `Great job! You managed to save ${formatPercent(rate)} of your income in this period.`
                });
            } else {
                insights.push({
                    level: "warning",
                    text: currentLanguage === "fa"
                        ? `نرخ پس‌انداز شما ${formatPercent(rate)} است. تلاش برای رساندن آن به بالای ۲۰٪ می‌تواند امنیت مالی بیشتری ایجاد کند.`
                        : `Your savings rate is ${formatPercent(rate)}. Aiming for above 20% can build stronger financial resilience.`
                });
            }
        }

        if (catTotals.size > 0) {
            const [topKey, topVal] = [...catTotals.entries()].sort((a, b) => b[1] - a[1])[0];
            const meta = getCategoryMeta(topKey, categories);
            const share = totalExpense > 0 ? (topVal / totalExpense) * 100 : 0;
            insights.push({
                level: share >= 40 ? "warning" : "",
                text: currentLanguage === "fa"
                    ? `بیشترین سهم هزینه متعلق به «${meta.name}» با ${formatPercent(share)} از کل مخارج (${formatMoney(topVal)}) است.`
                    : `Your largest expense category is "${meta.name}", accounting for ${formatPercent(share)} of total spending (${formatMoney(topVal)}).`
            });
        }
    }

    insights.forEach(item => {
        const card = document.createElement("div");
        card.className = `insight-card ${item.level}`.trim();
        card.textContent = item.text;
        smartInsightsListEl.appendChild(card);
    });
}


/* =========================================
   10. TOPBAR PROFILE & NOTIFICATIONS
========================================= */

function updateTopbarProfile() {
    const settings = loadSettings();
    const displayName = settings.userName.trim() || t("user");
    const avatarChar = (settings.userAvatar.trim() || displayName.charAt(0) || "U").slice(0, 2);

    if (topbarUserName) topbarUserName.textContent = displayName;
    if (topbarUserAvatar) topbarUserAvatar.textContent = avatarChar;
}

function renderNotifications(allTransactions, walletAccounts) {
    if (!notificationList || !notificationBadge) return;

    const settings = loadSettings();
    const alerts = [];
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();

    let monthIncome = 0;
    let monthExpense = 0;

    allTransactions.forEach(tx => {
        const d = parseTxDate(tx.date);
        if (!d || d.getFullYear() !== curY || d.getMonth() !== curM) return;
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") monthIncome += amount;
        if (tx.type === "expense") monthExpense += amount;
    });

    if (settings.enableAlerts !== false && settings.monthlyExpenseLimit > 0) {
        const limit = Number(settings.monthlyExpenseLimit);
        if (monthExpense >= limit) {
            alerts.push({
                level: "danger",
                text: currentLanguage === "fa"
                    ? `هشدار سقف هزینه: مخارج این ماه (${formatMoney(monthExpense)}) از سقف تعیین‌شده (${formatMoney(limit)}) فراتر رفته است.`
                    : `Spending Limit Alert: This month's expenses (${formatMoney(monthExpense)}) exceeded your limit (${formatMoney(limit)}).`
            });
        } else if (monthExpense >= limit * 0.8) {
            alerts.push({
                level: "warning",
                text: currentLanguage === "fa"
                    ? `توجه: بیش از ۸۰٪ از سقف هزینه ماهانه شما (${formatMoney(monthExpense)} از ${formatMoney(limit)}) مصرف شده است.`
                    : `Warning: Over 80% of your monthly spending limit (${formatMoney(monthExpense)} of ${formatMoney(limit)}) has been used.`
            });
        }
    }

    if (monthIncome > 0 && monthExpense > monthIncome) {
        alerts.push({
            level: "danger",
            text: currentLanguage === "fa"
                ? `هشدار تراز منفی: مخارج ماه جاری ${formatMoney(monthExpense - monthIncome)} بیشتر از درآمد ثبت‌شده است.`
                : `Deficit Alert: Current month expenses exceed recorded income by ${formatMoney(monthExpense - monthIncome)}.`
        });
    }

    walletAccounts.forEach(acc => {
        if ((Number(acc.balance) || 0) <= 0) {
            alerts.push({
                level: "warning",
                text: currentLanguage === "fa"
                    ? `موجودی حساب «${acc.name}» صفر یا منفی است.`
                    : `Account "${acc.name}" has zero or negative balance.`
            });
        }
    });

    notificationList.replaceChildren();

    if (alerts.length === 0) {
        notificationBadge.hidden = true;
        const empty = document.createElement("p");
        empty.className = "notification-empty";
        empty.textContent = t("noNotifications");
        notificationList.appendChild(empty);
    } else {
        notificationBadge.hidden = false;
        notificationBadge.textContent = formatNumber(alerts.length);

        alerts.forEach(alert => {
            const item = document.createElement("div");
            item.className = `notification-item ${alert.level}`;
            item.textContent = alert.text;
            notificationList.appendChild(item);
        });
    }
}

if (notificationBtn && notificationPanel) {
    notificationBtn.addEventListener("click", event => {
        event.stopPropagation();
        const isHidden = notificationPanel.hidden;
        notificationPanel.hidden = !isHidden;
        notificationBtn.setAttribute("aria-expanded", String(isHidden));
    });

    document.addEventListener("click", event => {
        if (notificationWrapper && !notificationWrapper.contains(event.target)) {
            notificationPanel.hidden = true;
            notificationBtn.setAttribute("aria-expanded", "false");
        }
    });
}


/* =========================================
   11. MAIN RENDER PIPELINE
========================================= */

function renderAnalysisPage() {
    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
    const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
    const categories = loadStorageArray(STORAGE_KEYS.categories);

    populateAccountFilter(walletAccounts, allTransactions);
    const filteredTransactions = getFilteredTransactions(allTransactions);

    updateTopbarProfile();
    renderNotifications(allTransactions, walletAccounts);
    renderKPIs(filteredTransactions);
    renderProjection(allTransactions);
    renderMonthlyTrendChart(allTransactions);
    renderExpenseBreakdown(filteredTransactions, categories);
    renderIncomeBreakdown(filteredTransactions, categories);
    renderPeriodComparison(allTransactions);
    renderSmartInsights(filteredTransactions, categories);
}

if (periodSelect) periodSelect.addEventListener("change", renderAnalysisPage);
if (accountSelect) accountSelect.addEventListener("change", renderAnalysisPage);


/* =========================================
   12. LANGUAGE & THEME MANAGEMENT (Synced)
========================================= */

function updateThemeButtonText() {
    if (!themeButton) return;
    const currentTheme = document.documentElement.dataset.theme || "dark";
    themeButton.textContent = currentTheme === "light" ? t("darkMode") : t("lightMode");
}

function applyTheme(theme) {
    const safeTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = safeTheme;
    document.body.classList.toggle("light-theme", safeTheme === "light");
    localStorage.setItem("finora-theme", safeTheme);
    localStorage.setItem("finora_theme", safeTheme);
    updateThemeButtonText();
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[currentLanguage][key] !== undefined) {
            el.textContent = t(key);
        }
    });

    if (languageButton) {
        languageButton.textContent = currentLanguage === "fa" ? "EN" : "FA";
    }

    localStorage.setItem("finora-language", currentLanguage);
    localStorage.setItem("finora_language", currentLanguage);

    updateThemeButtonText();
    renderAnalysisPage();
}

if (languageButton) {
    languageButton.addEventListener("click", () => {
        currentLanguage = currentLanguage === "fa" ? "en" : "fa";
        applyLanguage();
    });
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const isLight = document.documentElement.dataset.theme === "light";
        applyTheme(isLight ? "dark" : "light");
    });
}

window.addEventListener("storage", () => {
    renderAnalysisPage();
});


/* =========================================
   13. INITIALIZE ANALYSIS PAGE
========================================= */

function initAnalysis() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    applyTheme(savedTheme);
    applyLanguage();
}

initAnalysis();