"use strict";

/* =========================================
   FINORA - FINANCIAL REPORTS
   Synced with Dashboard, Transactions, Wallet, Categories & Settings
   Responsive | Mobile Drawer | Print-Ready | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

// Filters & Actions
const startDateInput = document.getElementById("report-start-date");
const endDateInput = document.getElementById("report-end-date");
const typeSelect = document.getElementById("report-type");
const accountSelect = document.getElementById("report-account");
const categorySelect = document.getElementById("report-category");

const applyFiltersBtn = document.getElementById("apply-report-filters");
const resetFiltersBtn = document.getElementById("reset-report-filters");
const exportCsvBtn = document.getElementById("export-report-csv");
const printReportBtn = document.getElementById("print-report-btn");

// Summary Cards
const totalIncomeEl = document.getElementById("report-total-income");
const totalExpenseEl = document.getElementById("report-total-expense");
const netBalanceEl = document.getElementById("report-net-balance");
const txCountEl = document.getElementById("report-tx-count");

// Table & Empty State
const tableContainer = document.querySelector(".reports-table-section .table-container");
const tableBodyEl = document.getElementById("report-table-body");
const emptyStateEl = document.getElementById("report-empty-state");
const metaSubtitleEl = document.getElementById("report-meta-subtitle");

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

let currentReportRows = [];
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

        reportsDescription: "تولید گزارش‌های دقیق، فیلترشده و آماده چاپ یا خروجی CSV",
        reportsOverviewTitle: "مرکز گزارش‌گیری فینورا",
        reportsOverviewDesc: "بازه زمانی و حساب‌های موردنظر خود را انتخاب کنید تا گزارش خلاصه و جزئیات تراکنش‌ها آماده شود.",
        exportCsv: "خروجی CSV",
        printReport: "چاپ / PDF",

        reportFiltersTitle: "فیلترهای گزارش",
        startDate: "از تاریخ",
        endDate: "تا تاریخ",
        transactionType: "نوع تراکنش",
        allTypes: "همه تراکنش‌ها",
        income: "درآمد",
        expense: "هزینه",
        transfer: "انتقال بین حساب‌ها",
        account: "حساب",
        allAccounts: "همه حساب‌ها",
        category: "دسته‌بندی",
        allCategories: "همه دسته‌بندی‌ها",
        generateReport: "تولید گزارش",
        resetFilters: "حذف فیلترها",

        totalIncome: "کل درآمد",
        reportPeriodIncome: "جمع درآمد در بازه گزارش",
        totalExpenses: "کل هزینه",
        reportPeriodExpense: "جمع هزینه در بازه گزارش",
        netBalance: "تراز خالص",
        incomeMinusExpenses: "درآمد منهای هزینه‌ها",
        transactionCount: "تعداد تراکنش‌ها",
        includedInReport: "تراکنش‌های لحاظ‌شده در گزارش",

        detailedReportTitle: "جدول تفصیلی گزارش",
        detailedReportDesc: "فهرست کامل اقلام موجود در گزارش انتخاب‌شده",
        date: "تاریخ",
        transactionTitle: "عنوان",
        amount: "مبلغ",
        description: "توضیحات",

        noReportData: "تراکنشی با این فیلترها یافت نشد.",
        noReportDataHint: "فیلترها را تغییر دهید یا بازه زمانی دیگری را انتخاب کنید.",
        noDataToExport: "تراکنشی برای خروجی گرفتن وجود ندارد.",
        rial: "ریال",
        toman: "تومان",
        transferShort: "انتقال",
        uncategorized: "بدون دسته‌بندی",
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

        reportsDescription: "Generate accurate, filtered reports ready for print or CSV export",
        reportsOverviewTitle: "Finora Reporting Center",
        reportsOverviewDesc: "Select your desired timeframe and accounts to prepare a summary and detailed transaction report.",
        exportCsv: "Export CSV",
        printReport: "Print / PDF",

        reportFiltersTitle: "Report Filters",
        startDate: "From Date",
        endDate: "To Date",
        transactionType: "Transaction Type",
        allTypes: "All Transactions",
        income: "Income",
        expense: "Expense",
        transfer: "Account Transfer",
        account: "Account",
        allAccounts: "All Accounts",
        category: "Category",
        allCategories: "All Categories",
        generateReport: "Generate Report",
        resetFilters: "Reset Filters",

        totalIncome: "Total Income",
        reportPeriodIncome: "Total income in report period",
        totalExpenses: "Total Expenses",
        reportPeriodExpense: "Total expenses in report period",
        netBalance: "Net Balance",
        incomeMinusExpenses: "Income minus expenses",
        transactionCount: "Transactions",
        includedInReport: "Transactions included in report",

        detailedReportTitle: "Detailed Report Table",
        detailedReportDesc: "Complete list of items included in the selected report",
        date: "Date",
        transactionTitle: "Title",
        amount: "Amount",
        description: "Description",

        noReportData: "No transactions match these filters.",
        noReportDataHint: "Adjust your filters or choose a different date range.",
        noDataToExport: "There is no data to export.",
        rial: "IRR",
        toman: "Toman",
        transferShort: "Transfer",
        uncategorized: "Uncategorized",
        noNotifications: "No new notifications."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   5. STORAGE & FORMAT HELPERS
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

function formatMoney(rialAmount) {
    const settings = loadSettings();
    const mode = settings.currencyDisplay || "dual";
    const rial = Math.round(Number(rialAmount) || 0);
    const toman = Math.trunc(rial / 10);

    if (mode === "rial") return `${formatNumber(rial)} ${t("rial")}`;
    if (mode === "toman") return `${formatNumber(toman)} ${t("toman")}`;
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

function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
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

function getCategoryName(catValue, categories) {
    if (!catValue) return t("uncategorized");
    const norm = String(catValue).trim().toLowerCase();
    const match = categories.find(
        c =>
            String(c.id || "").toLowerCase() === norm ||
            String(c.nameFa || "").toLowerCase() === norm ||
            String(c.nameEn || "").toLowerCase() === norm
    );

    if (match) {
        return currentLanguage === "fa" ? match.nameFa : match.nameEn;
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

    return builtInNames[currentLanguage]?.[catValue] || catValue;
}

function getTypeLabel(type) {
    if (type === "income") return t("income");
    if (type === "expense") return t("expense");
    if (type === "transfer") return t("transferShort");
    return type || "-";
}


/* =========================================
   6. DYNAMIC FILTER DROPDOWNS
========================================= */

function populateFilterDropdowns(walletAccounts, categories, allTransactions) {
    if (accountSelect) {
        const prevAcc = accountSelect.value || "all";
        accountSelect.replaceChildren();

        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = t("allAccounts");
        accountSelect.appendChild(allOpt);

        const seen = new Set();

        walletAccounts.forEach(acc => {
            if (!seen.has(acc.id)) {
                seen.add(acc.id);
                const opt = document.createElement("option");
                opt.value = acc.id;
                opt.textContent = acc.name;
                accountSelect.appendChild(opt);
            }
        });

        allTransactions.forEach(tx => {
            [tx.account, tx.destination].forEach(accId => {
                if (accId && !seen.has(accId)) {
                    seen.add(accId);
                    const opt = document.createElement("option");
                    opt.value = accId;
                    opt.textContent = getAccountName(accId, walletAccounts);
                    accountSelect.appendChild(opt);
                }
            });
        });

        if ([...accountSelect.options].some(o => o.value === prevAcc)) {
            accountSelect.value = prevAcc;
        }
    }

    if (categorySelect) {
        const prevCat = categorySelect.value || "all";
        categorySelect.replaceChildren();

        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = t("allCategories");
        categorySelect.appendChild(allOpt);

        const seen = new Set();

        categories.forEach(cat => {
            if (!seen.has(cat.id)) {
                seen.add(cat.id);
                const opt = document.createElement("option");
                opt.value = cat.id;
                opt.textContent = currentLanguage === "fa" ? cat.nameFa : cat.nameEn;
                categorySelect.appendChild(opt);
            }
        });

        allTransactions.forEach(tx => {
            if (tx.category && !seen.has(tx.category)) {
                seen.add(tx.category);
                const opt = document.createElement("option");
                opt.value = tx.category;
                opt.textContent = getCategoryName(tx.category, categories);
                categorySelect.appendChild(opt);
            }
        });

        if ([...categorySelect.options].some(o => o.value === prevCat)) {
            categorySelect.value = prevCat;
        }
    }
}


/* =========================================
   7. FILTERING, SUMMARY & TABLE RENDERING
========================================= */

function getFilteredTransactions(allTransactions) {
    const startDate = startDateInput?.value || "";
    const endDate = endDateInput?.value || "";
    const selectedType = typeSelect?.value || "all";
    const selectedAccount = accountSelect?.value || "all";
    const selectedCategory = categorySelect?.value || "all";

    return allTransactions
        .filter(tx => {
            if (startDate && (!tx.date || tx.date < startDate)) return false;
            if (endDate && (!tx.date || tx.date > endDate)) return false;
            if (selectedType !== "all" && tx.type !== selectedType) return false;
            if (selectedCategory !== "all" && tx.category !== selectedCategory) return false;
            if (
                selectedAccount !== "all" &&
                tx.account !== selectedAccount &&
                tx.destination !== selectedAccount
            ) {
                return false;
            }
            return true;
        })
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function renderSummary(rows) {
    let totalIncome = 0;
    let totalExpense = 0;

    rows.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") totalIncome += amount;
        if (tx.type === "expense") totalExpense += amount;
    });

    const net = totalIncome - totalExpense;

    if (totalIncomeEl) totalIncomeEl.textContent = formatMoney(totalIncome);
    if (totalExpenseEl) totalExpenseEl.textContent = formatMoney(totalExpense);
    if (netBalanceEl) netBalanceEl.textContent = formatMoney(net);
    if (txCountEl) txCountEl.textContent = formatNumber(rows.length);

    if (metaSubtitleEl) {
        metaSubtitleEl.textContent =
            currentLanguage === "fa"
                ? `${formatNumber(rows.length)} تراکنش در گزارش فعلی لحاظ شده است.`
                : `${formatNumber(rows.length)} transaction(s) included in the current report.`;
    }
}

function renderTable(rows, walletAccounts, categories) {
    if (!tableBodyEl) return;
    tableBodyEl.replaceChildren();

    if (rows.length === 0) {
        if (tableContainer) tableContainer.hidden = true;
        if (emptyStateEl) emptyStateEl.hidden = false;
        return;
    }

    if (tableContainer) tableContainer.hidden = false;
    if (emptyStateEl) emptyStateEl.hidden = true;

    rows.forEach(tx => {
        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = formatDate(tx.date);

        const titleCell = document.createElement("td");
        titleCell.textContent = tx.title || "-";

        const typeCell = document.createElement("td");
        typeCell.className = `report-${tx.type || "expense"}`;
        typeCell.textContent = getTypeLabel(tx.type);

        const catCell = document.createElement("td");
        catCell.textContent = tx.type === "transfer" ? "-" : getCategoryName(tx.category, categories);

        const accCell = document.createElement("td");
        accCell.textContent = tx.type === "transfer"
            ? `${getAccountName(tx.account, walletAccounts)} → ${getAccountName(tx.destination, walletAccounts)}`
            : getAccountName(tx.account, walletAccounts);

        const amountCell = document.createElement("td");
        const prefix = tx.type === "income" ? "+" : tx.type === "expense" ? "-" : "";
        amountCell.className = `report-${tx.type || "expense"}`;
        amountCell.textContent = prefix + formatMoney(tx.amount);

        const descCell = document.createElement("td");
        descCell.textContent = tx.description || "-";

        row.append(dateCell, titleCell, typeCell, catCell, accCell, amountCell, descCell);
        tableBodyEl.appendChild(row);
    });
}


/* =========================================
   8. FILTER EVENTS, EXPORT CSV & PRINT
========================================= */

if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener("click", renderReportsPage);
}

[startDateInput, endDateInput, typeSelect, accountSelect, categorySelect].forEach(el => {
    if (el) el.addEventListener("change", renderReportsPage);
});

if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
        if (startDateInput) startDateInput.value = "";
        if (endDateInput) endDateInput.value = "";
        if (typeSelect) typeSelect.value = "all";
        if (accountSelect) accountSelect.value = "all";
        if (categorySelect) categorySelect.value = "all";
        renderReportsPage();
    });
}

if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
        if (currentReportRows.length === 0) {
            alert(t("noDataToExport"));
            return;
        }

        const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
        const categories = loadStorageArray(STORAGE_KEYS.categories);

        const headers = [
            "Date", "Title", "Type", "Category", "Account",
            "Destination Account", "Amount (IRR)", "Amount (Toman)", "Description"
        ];

        const rows = currentReportRows.map(tx => [
            tx.date || "",
            tx.title || "",
            getTypeLabel(tx.type),
            tx.type === "transfer" ? "-" : getCategoryName(tx.category, categories),
            getAccountName(tx.account, walletAccounts),
            tx.type === "transfer" ? getAccountName(tx.destination, walletAccounts) : "",
            Number(tx.amount) || 0,
            Math.trunc((Number(tx.amount) || 0) / 10),
            tx.description || ""
        ]);

        const escapeCsv = val => `"${String(val ?? "").replace(/"/g, '""')}"`;
        const csvContent = [headers, ...rows].map(r => r.map(escapeCsv).join(",")).join("\n");

        const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `finora-report-${getTodayISO()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    });
}

if (printReportBtn) {
    printReportBtn.addEventListener("click", () => {
        window.print();
    });
}


/* =========================================
   9. TOPBAR PROFILE & NOTIFICATIONS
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
        if (!tx.date) return;
        const d = new Date(`${tx.date}T12:00:00`);
        if (Number.isNaN(d.getTime()) || d.getFullYear() !== curY || d.getMonth() !== curM) return;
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
   10. MAIN RENDER PIPELINE
========================================= */

function renderReportsPage() {
    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
    const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
    const categories = loadStorageArray(STORAGE_KEYS.categories);

    populateFilterDropdowns(walletAccounts, categories, allTransactions);
    currentReportRows = getFilteredTransactions(allTransactions);

    updateTopbarProfile();
    renderNotifications(allTransactions, walletAccounts);
    renderSummary(currentReportRows);
    renderTable(currentReportRows, walletAccounts, categories);
}


/* =========================================
   11. LANGUAGE & THEME MANAGEMENT (Synced)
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
    renderReportsPage();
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
    renderReportsPage();
});


/* =========================================
   12. INITIALIZE REPORTS PAGE
========================================= */

function initReports() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    applyTheme(savedTheme);
    applyLanguage();
}

initReports();