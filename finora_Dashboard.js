"use strict";

/* =========================================
   FINORA - FINANCIAL DASHBOARD
   Synced with Transactions, Wallet, Categories & Settings
   Responsive | Mobile Drawer | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

const periodSelect = document.getElementById("financial-period");
const chartPeriodSelect = document.getElementById("dashboard-chart-period");

const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const remainingBalanceEl = document.getElementById("remaining-balance");
const transactionCountEl = document.getElementById("transaction-count");

const trendChartContainer = document.getElementById("dashboard-trend-chart");
const expenseChartContainer = document.getElementById("dashboard-expense-chart");

const recentTransactionsList = document.getElementById("recent-transactions-list");
const accountsListEl = document.getElementById("accounts-list");

const expensePercentageEl = document.getElementById("expense-percentage");
const remainingPercentageEl = document.getElementById("remaining-percentage");
const topExpenseCategoryEl = document.getElementById("top-expense-category");
const financialInsightsList = document.getElementById("financial-insights-list");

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

        dashboardDescription: "نمای کلی وضعیت مالی شما",
        welcome: "خوش آمدید!",
        welcomeDescription: "وضعیت مالی خود را در یک نگاه بررسی کنید.",
        period: "بازه زمانی:",
        currentMonth: "ماه جاری",
        lastMonth: "ماه گذشته",
        last30Days: "۳۰ روز اخیر",
        custom: "همه زمان‌ها",

        income: "کل درآمد",
        monthlyIncome: "مجموع درآمد در بازه انتخاب‌شده",
        expense: "کل هزینه",
        monthlyExpense: "مجموع هزینه در بازه انتخاب‌شده",
        balance: "مانده درآمد",
        remainingIncome: "درآمد منهای هزینه‌ها",
        count: "تعداد تراکنش‌ها",
        transactionCount: "تراکنش‌های ثبت‌شده در این بازه",

        incomeExpenseChart: "درآمد و هزینه",
        chartPeriod0: "این ماه",
        chartPeriod1: "ماه گذشته",
        chartPeriod2: "۶ ماه اخیر",
        chartPeriod3: "یک سال اخیر",
        expenseCategories: "محل مصرف درآمد",
        noChartData: "داده‌ای برای رسم نمودار در این بازه وجود ندارد.",
        noExpenseChartData: "هزینه‌ای در این بازه ثبت نشده است.",

        recentTransactions: "آخرین تراکنش‌ها",
        viewAll: "مشاهده همه",
        title: "عنوان",
        category: "دسته‌بندی",
        account: "حساب",
        date: "تاریخ",
        amount: "مبلغ",
        type: "نوع",
        noTransactions: "هنوز تراکنشی ثبت نشده است.",

        noAccounts: "هنوز حسابی ثبت نشده است.",
        bankAccount: "حساب بانکی",
        cashWallet: "کیف پول نقدی",
        otherAccount: "سایر حساب‌ها",

        expensePercentage: "درصد هزینه از درآمد",
        remainingPercentage: "درصد درآمد باقی‌مانده",
        topCategory: "بیشترین دسته هزینه",
        insights: "نکات مهم مالی",
        noInsights: "پس از ثبت تراکنش‌ها، تحلیل‌های مالی اینجا نمایش داده می‌شوند.",

        incomeType: "درآمد",
        expenseType: "هزینه",
        transferType: "انتقال",
        rial: "ریال",
        toman: "تومان",
        weekLabel: "هفته",
        noNotifications: "اعلان جدیدی وجود ندارد.",
        uncategorized: "سایر / بدون دسته"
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

        dashboardDescription: "Overview of your financial status",
        welcome: "Welcome!",
        welcomeDescription: "Check your financial status at a glance.",
        period: "Period:",
        currentMonth: "Current Month",
        lastMonth: "Last Month",
        last30Days: "Last 30 Days",
        custom: "All Time",

        income: "Total Income",
        monthlyIncome: "Total income in selected period",
        expense: "Total Expense",
        monthlyExpense: "Total expenses in selected period",
        balance: "Remaining Balance",
        remainingIncome: "Income minus expenses",
        count: "Transactions",
        transactionCount: "Recorded transactions in this period",

        incomeExpenseChart: "Income & Expense",
        chartPeriod0: "This Month",
        chartPeriod1: "Last Month",
        chartPeriod2: "Last 6 Months",
        chartPeriod3: "Last Year",
        expenseCategories: "Expense Breakdown",
        noChartData: "No transaction data available for this chart period.",
        noExpenseChartData: "No expenses recorded in this period.",

        recentTransactions: "Recent Transactions",
        viewAll: "View All",
        title: "Title",
        category: "Category",
        account: "Account",
        date: "Date",
        amount: "Amount",
        type: "Type",
        noTransactions: "No transactions recorded yet.",

        noAccounts: "No accounts registered yet.",
        bankAccount: "Bank Account",
        cashWallet: "Cash Wallet",
        otherAccount: "Other Account",

        expensePercentage: "Expense-to-Income Ratio",
        remainingPercentage: "Remaining Income Share",
        topCategory: "Top Expense Category",
        insights: "Key Financial Insights",
        noInsights: "Financial insights will appear here once transactions are recorded.",

        incomeType: "Income",
        expenseType: "Expense",
        transferType: "Transfer",
        rial: "IRR",
        toman: "Toman",
        weekLabel: "Week",
        noNotifications: "No new notifications.",
        uncategorized: "Other / Uncategorized"
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   5. DATA LOADING & FORMATTING HELPERS
========================================= */

function loadStorageArray(key) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error(`Error reading ${key}:`, error);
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

    if (mode === "rial") {
        return `${formatNumber(rial)} ${t("rial")}`;
    }
    if (mode === "toman") {
        return `${formatNumber(toman)} ${t("toman")}`;
    }
    return `${formatNumber(rial)} ${t("rial")} (${formatNumber(toman)} ${t("toman")})`;
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(`${dateStr}T12:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;

    return new Intl.DateTimeFormat(
        currentLanguage === "fa" ? "fa-IR" : "en-US",
        { year: "numeric", month: "short", day: "numeric" }
    ).format(d);
}

function parseTxDate(dateStr) {
    if (!dateStr) return null;
    const d = new Date(`${dateStr}T12:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
}

function getCategoryMeta(catKey, categories, index = 0) {
    const fallbackColor = COLOR_PALETTE[index % COLOR_PALETTE.length];
    if (!catKey) {
        return { name: t("uncategorized"), color: fallbackColor };
    }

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


/* =========================================
   6. TOPBAR PROFILE & NOTIFICATIONS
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
   7. PERIOD FILTERING
========================================= */

function filterTransactionsByPeriod(allTransactions) {
    const period = periodSelect ? periodSelect.value : "current-month";
    if (period === "custom") return [...allTransactions];

    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();

    return allTransactions.filter(tx => {
        const d = parseTxDate(tx.date);
        if (!d) return false;

        if (period === "current-month") {
            return d.getFullYear() === curY && d.getMonth() === curM;
        }

        if (period === "last-month") {
            const prev = new Date(curY, curM - 1, 1);
            return d.getFullYear() === prev.getFullYear() && d.getMonth() === prev.getMonth();
        }

        if (period === "last-30-days") {
            const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            return d >= thirtyDaysAgo && d <= now;
        }

        return true;
    });
}


/* =========================================
   8. RENDER SUMMARY CARDS
========================================= */

function renderSummaryCards(filteredTransactions) {
    let totalIncome = 0;
    let totalExpense = 0;

    filteredTransactions.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") totalIncome += amount;
        if (tx.type === "expense") totalExpense += amount;
    });

    const remaining = totalIncome - totalExpense;

    if (totalIncomeEl) totalIncomeEl.textContent = formatMoney(totalIncome);
    if (totalExpenseEl) totalExpenseEl.textContent = formatMoney(totalExpense);
    if (remainingBalanceEl) remainingBalanceEl.textContent = formatMoney(remaining);
    if (transactionCountEl) transactionCountEl.textContent = formatNumber(filteredTransactions.length);
}


/* =========================================
   9. RENDER CHARTS (TREND & EXPENSE BREAKDOWN)
========================================= */

function renderTrendChart(allTransactions) {
    if (!trendChartContainer) return;
    trendChartContainer.replaceChildren();

    const mode = chartPeriodSelect ? chartPeriodSelect.value : "last-6-months";
    const now = new Date();
    const buckets = [];

    if (mode === "current-month" || mode === "last-month") {
        const targetYear = mode === "current-month"
            ? now.getFullYear()
            : new Date(now.getFullYear(), now.getMonth() - 1, 1).getFullYear();
        const targetMonth = mode === "current-month"
            ? now.getMonth()
            : new Date(now.getFullYear(), now.getMonth() - 1, 1).getMonth();

        for (let w = 1; w <= 4; w++) {
            buckets.push({
                key: `W${w}`,
                label: `${t("weekLabel")} ${formatNumber(w)}`,
                income: 0,
                expense: 0
            });
        }

        allTransactions.forEach(tx => {
            const d = parseTxDate(tx.date);
            if (!d || d.getFullYear() !== targetYear || d.getMonth() !== targetMonth) return;
            const weekIndex = Math.min(3, Math.floor((d.getDate() - 1) / 7));
            const amount = Number(tx.amount) || 0;
            if (tx.type === "income") buckets[weekIndex].income += amount;
            if (tx.type === "expense") buckets[weekIndex].expense += amount;
        });
    } else {
        const monthsCount = mode === "last-year" ? 12 : 6;
        for (let i = monthsCount - 1; i >= 0; i--) {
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
            const d = parseTxDate(tx.date);
            if (!d) return;
            const bucket = buckets.find(b => b.year === d.getFullYear() && b.month === d.getMonth());
            if (!bucket) return;
            const amount = Number(tx.amount) || 0;
            if (tx.type === "income") bucket.income += amount;
            if (tx.type === "expense") bucket.expense += amount;
        });
    }

    const maxVal = Math.max(...buckets.flatMap(b => [b.income, b.expense]), 0);

    if (maxVal === 0) {
        const empty = document.createElement("p");
        empty.textContent = t("noChartData");
        trendChartContainer.appendChild(empty);
        return;
    }

    const wrap = document.createElement("div");
    wrap.className = "dash-bars-wrap";

    buckets.forEach(bucket => {
        const group = document.createElement("div");
        group.className = "dash-bar-group";

        const cols = document.createElement("div");
        cols.className = "dash-bar-cols";

        const incBar = document.createElement("div");
        incBar.className = "dash-bar income";
        incBar.style.height = `${Math.max(3, (bucket.income / maxVal) * 100)}%`;
        incBar.title = `${t("incomeType")}: ${formatMoney(bucket.income)}`;

        const expBar = document.createElement("div");
        expBar.className = "dash-bar expense";
        expBar.style.height = `${Math.max(3, (bucket.expense / maxVal) * 100)}%`;
        expBar.title = `${t("expenseType")}: ${formatMoney(bucket.expense)}`;

        cols.append(incBar, expBar);

        const label = document.createElement("span");
        label.className = "dash-bar-label";
        label.textContent = bucket.label;

        group.append(cols, label);
        wrap.appendChild(group);
    });

    trendChartContainer.appendChild(wrap);
}

function renderExpenseCategoryChart(filteredTransactions, categories) {
    if (!expenseChartContainer) return;
    expenseChartContainer.replaceChildren();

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
        const empty = document.createElement("p");
        empty.textContent = t("noExpenseChartData");
        expenseChartContainer.appendChild(empty);
        return;
    }

    const topCategories = [...expenseMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const list = document.createElement("div");
    list.className = "dash-cat-list";

    topCategories.forEach(([catKey, amount], idx) => {
        const meta = getCategoryMeta(catKey, categories, idx);
        const percent = (amount / totalExpense) * 100;

        const item = document.createElement("div");
        item.className = "dash-cat-item";

        const row = document.createElement("div");
        row.className = "dash-cat-row";

        const nameStrong = document.createElement("strong");
        nameStrong.textContent = meta.name;

        const valSpan = document.createElement("span");
        valSpan.textContent = `${formatMoney(amount)} (${formatPercent(percent)})`;

        row.append(nameStrong, valSpan);

        const track = document.createElement("div");
        track.className = "dash-cat-track";

        const fill = document.createElement("div");
        fill.className = "dash-cat-fill";
        fill.style.width = `${Math.min(100, percent)}%`;
        fill.style.background = meta.color;

        track.appendChild(fill);
        item.append(row, track);
        list.appendChild(item);
    });

    expenseChartContainer.appendChild(list);
}


/* =========================================
   10. RENDER RECENT TRANSACTIONS
========================================= */

function renderRecentTransactions(filteredTransactions, walletAccounts, categories) {
    if (!recentTransactionsList) return;
    recentTransactionsList.replaceChildren();

    const sorted = [...filteredTransactions]
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
        .slice(0, 6);

    if (sorted.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = t("noTransactions");
        row.appendChild(cell);
        recentTransactionsList.appendChild(row);
        return;
    }

    sorted.forEach(tx => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = tx.title || "-";

        const catCell = document.createElement("td");
        catCell.textContent = tx.type === "transfer" ? "-" : getCategoryMeta(tx.category, categories).name;

        const accCell = document.createElement("td");
        accCell.textContent = tx.type === "transfer"
            ? `${getAccountName(tx.account, walletAccounts)} → ${getAccountName(tx.destination, walletAccounts)}`
            : getAccountName(tx.account, walletAccounts);

        const dateCell = document.createElement("td");
        dateCell.textContent = formatDate(tx.date);

        const amountCell = document.createElement("td");
        const sign = tx.type === "income" ? "+" : tx.type === "expense" ? "-" : "";
        amountCell.style.color =
            tx.type === "income" ? "var(--income)" :
            tx.type === "expense" ? "var(--expense)" : "var(--warning)";
        amountCell.style.fontWeight = "700";
        amountCell.textContent = sign + formatMoney(tx.amount);

        const typeCell = document.createElement("td");
        typeCell.textContent =
            tx.type === "income" ? t("incomeType") :
            tx.type === "expense" ? t("expenseType") : t("transferType");

        row.append(titleCell, catCell, accCell, dateCell, amountCell, typeCell);
        recentTransactionsList.appendChild(row);
    });
}


/* =========================================
   11. RENDER ACCOUNTS OVERVIEW
========================================= */

function getAccountTypeLabel(type) {
    if (type === "bank") return t("bankAccount");
    if (type === "cash") return t("cashWallet");
    return t("otherAccount");
}

function renderAccountsOverview(walletAccounts) {
    if (!accountsListEl) return;
    accountsListEl.replaceChildren();

    if (walletAccounts.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = t("noAccounts");
        accountsListEl.appendChild(empty);
        return;
    }

    walletAccounts.forEach(acc => {
        const card = document.createElement("div");
        card.className = "analysis-item";

        const header = document.createElement("div");
        header.style.display = "flex";
        header.style.justifyContent = "space-between";
        header.style.alignItems = "center";
        header.style.gap = "8px";

        const nameSpan = document.createElement("span");
        nameSpan.style.color = "var(--text)";
        nameSpan.style.fontWeight = "700";
        nameSpan.textContent = acc.name;

        const typeBadge = document.createElement("span");
        typeBadge.style.fontSize = "11px";
        typeBadge.style.color = "var(--primary)";
        typeBadge.textContent = getAccountTypeLabel(acc.type);

        header.append(nameSpan, typeBadge);

        const balanceStrong = document.createElement("strong");
        balanceStrong.textContent = formatMoney(acc.balance);

        card.append(header, balanceStrong);
        accountsListEl.appendChild(card);
    });
}


/* =========================================
   12. MONTHLY ANALYSIS & SMART INSIGHTS
========================================= */

function renderMonthlyAnalysis(filteredTransactions, categories) {
    let totalIncome = 0;
    let totalExpense = 0;
    const catTotals = new Map();

    filteredTransactions.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") {
            totalIncome += amount;
        } else if (tx.type === "expense") {
            totalExpense += amount;
            const key = tx.category || "uncategorized";
            catTotals.set(key, (catTotals.get(key) || 0) + amount);
        }
    });

    const expenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;
    const remainingRatio = totalIncome > 0 ? Math.max(0, ((totalIncome - totalExpense) / totalIncome) * 100) : 0;

    if (expensePercentageEl) expensePercentageEl.textContent = formatPercent(expenseRatio);
    if (remainingPercentageEl) remainingPercentageEl.textContent = formatPercent(remainingRatio);

    if (topExpenseCategoryEl) {
        if (catTotals.size === 0) {
            topExpenseCategoryEl.textContent = "---";
        } else {
            const [topCatKey] = [...catTotals.entries()].sort((a, b) => b[1] - a[1])[0];
            topExpenseCategoryEl.textContent = getCategoryMeta(topCatKey, categories).name;
        }
    }

    if (!financialInsightsList) return;
    financialInsightsList.replaceChildren();

    if (totalIncome === 0 && totalExpense === 0) {
        const p = document.createElement("p");
        p.textContent = t("noInsights");
        financialInsightsList.appendChild(p);
        return;
    }

    const notes = [];

    if (totalIncome > 0) {
        if (expenseRatio > 100) {
            notes.push(
                currentLanguage === "fa"
                    ? `• هزینه‌های شما در این بازه ${formatMoney(totalExpense - totalIncome)} بیشتر از درآمد بوده است.`
                    : `• Your expenses exceeded your income by ${formatMoney(totalExpense - totalIncome)} in this period.`
            );
        } else if (expenseRatio >= 80) {
            notes.push(
                currentLanguage === "fa"
                    ? `• ${formatPercent(expenseRatio)} از درآمد این دوره هزینه شده است؛ مدیریت مخارج غیراضطراری توصیه می‌شود.`
                    : `• ${formatPercent(expenseRatio)} of your income was spent; consider trimming non-essential expenses.`
            );
        } else {
            notes.push(
                currentLanguage === "fa"
                    ? `• وضعیت پس‌انداز مطلوب است: ${formatPercent(remainingRatio)} از درآمد شما باقی مانده است.`
                    : `• Healthy savings margin: ${formatPercent(remainingRatio)} of your income remains unspent.`
            );
        }
    }

    if (catTotals.size > 0) {
        const [topKey, topVal] = [...catTotals.entries()].sort((a, b) => b[1] - a[1])[0];
        const catName = getCategoryMeta(topKey, categories).name;
        const share = totalExpense > 0 ? (topVal / totalExpense) * 100 : 0;
        notes.push(
            currentLanguage === "fa"
                ? `• بیشترین هزینه مربوط به «${catName}» با مبلغ ${formatMoney(topVal)} (${formatPercent(share)} از کل هزینه‌ها) است.`
                : `• Highest spending was in "${catName}" at ${formatMoney(topVal)} (${formatPercent(share)} of total expenses).`
        );
    }

    notes.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        financialInsightsList.appendChild(p);
    });
}


/* =========================================
   13. MAIN RENDER PIPELINE
========================================= */

function renderDashboard() {
    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
    const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
    const categories = loadStorageArray(STORAGE_KEYS.categories);

    const filteredTransactions = filterTransactionsByPeriod(allTransactions);

    updateTopbarProfile();
    renderNotifications(allTransactions, walletAccounts);
    renderSummaryCards(filteredTransactions);
    renderTrendChart(allTransactions);
    renderExpenseCategoryChart(filteredTransactions, categories);
    renderRecentTransactions(filteredTransactions, walletAccounts, categories);
    renderAccountsOverview(walletAccounts);
    renderMonthlyAnalysis(filteredTransactions, categories);
}

if (periodSelect) {
    periodSelect.addEventListener("change", renderDashboard);
}

if (chartPeriodSelect) {
    chartPeriodSelect.addEventListener("change", () => {
        const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
        renderTrendChart(allTransactions);
    });
}


/* =========================================
   14. LANGUAGE & THEME MANAGEMENT (Synced)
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
    renderDashboard();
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
    renderDashboard();
});


/* =========================================
   15. INITIALIZE DASHBOARD
========================================= */

function initDashboard() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    applyTheme(savedTheme);
    applyLanguage();
}

initDashboard();