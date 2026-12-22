"use strict";

/* =========================================
   FINORA - TRANSACTIONS MANAGEMENT
   Synced with Dashboard, Wallet, Categories & Settings
   Responsive | Mobile Drawer | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

const showFormBtn = document.getElementById("show-transaction-form");
const closeFormBtn = document.getElementById("close-transaction-form");
const formSection = document.getElementById("transaction-form-section");
const formHeadingEl = formSection?.querySelector(".section-header h3");
const transactionForm = document.getElementById("transaction-form");

const typeSelect = document.getElementById("transaction-type");
const titleInput = document.getElementById("transaction-title");
const amountInput = document.getElementById("transaction-amount");
const categoryField = document.getElementById("category-field");
const categorySelect = document.getElementById("transaction-category");
const accountSelect = document.getElementById("transaction-account");
const destinationField = document.getElementById("destination-account-field");
const destinationSelect = document.getElementById("destination-account");
const dateInput = document.getElementById("transaction-date");
const descriptionInput = document.getElementById("transaction-description");

// Summary Cards
const totalIncomeEl = document.getElementById("transactions-total-income");
const totalExpenseEl = document.getElementById("transactions-total-expense");
const balanceEl = document.getElementById("transactions-balance");
const countEl = document.getElementById("transactions-count");

// Filters
const searchInput = document.getElementById("transaction-search");
const filterTypeSelect = document.getElementById("filter-type");
const filterCategorySelect = document.getElementById("filter-category");
const filterAccountSelect = document.getElementById("filter-account");
const filterStartDateInput = document.getElementById("filter-start-date");
const filterEndDateInput = document.getElementById("filter-end-date");
const applyFiltersBtn = document.getElementById("apply-filters");
const resetFiltersBtn = document.getElementById("reset-filters");

// Table & Export
const exportBtn = document.getElementById("export-transactions");
const tableContainer = document.querySelector(".transactions-table-section .table-container");
const transactionsListBody = document.getElementById("transactions-list");
const emptyStateEl = document.getElementById("transactions-empty-state");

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

const BUILTIN_CATEGORIES = [
    { id: "salary", type: "income", nameFa: "حقوق و دستمزد", nameEn: "Salary" },
    { id: "business", type: "income", nameFa: "درآمد کسب‌وکار", nameEn: "Business Income" },
    { id: "freelance", type: "income", nameFa: "پروژه و فریلنسری", nameEn: "Freelance Projects" },
    { id: "investment", type: "income", nameFa: "سرمایه‌گذاری", nameEn: "Investment" },
    { id: "other-income", type: "income", nameFa: "سایر درآمدها", nameEn: "Other Income" },
    { id: "food", type: "expense", nameFa: "خوراک و مواد غذایی", nameEn: "Food & Groceries" },
    { id: "housing", type: "expense", nameFa: "مسکن و خانه", nameEn: "Housing" },
    { id: "transport", type: "expense", nameFa: "حمل‌ونقل", nameEn: "Transportation" },
    { id: "vehicle", type: "expense", nameFa: "خودرو و موتورسیکلت", nameEn: "Vehicle & Motorcycle" },
    { id: "shopping", type: "expense", nameFa: "خرید و پوشاک", nameEn: "Shopping & Clothing" },
    { id: "health", type: "expense", nameFa: "سلامت و درمان", nameEn: "Health" },
    { id: "education", type: "expense", nameFa: "آموزش", nameEn: "Education" },
    { id: "entertainment", type: "expense", nameFa: "تفریح و سرگرمی", nameEn: "Entertainment" },
    { id: "bills", type: "expense", nameFa: "قبوض و ارتباطات", nameEn: "Bills & Communication" },
    { id: "other-expense", type: "expense", nameFa: "سایر هزینه‌ها", nameEn: "Other Expenses" }
];

let editingTransactionId = null;
let currentFilteredTransactions = [];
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

        transactionsDescription: "مدیریت و بررسی درآمدها و هزینه‌های شما",
        manageTransactions: "مدیریت تراکنش‌ها",
        manageTransactionsDescription: "تمام درآمدها، هزینه‌ها و انتقال‌های مالی خود را در یک مکان مدیریت کنید.",
        addTransaction: "ثبت تراکنش جدید",

        totalIncome: "کل درآمد",
        selectedPeriodIncome: "درآمد در بازه انتخاب‌شده",
        totalExpenses: "کل هزینه",
        selectedPeriodExpenses: "هزینه در بازه انتخاب‌شده",
        remainingAmount: "مانده درآمد",
        incomeMinusExpenses: "درآمد منهای هزینه‌ها",
        transactionCount: "تعداد تراکنش‌ها",
        registeredTransactions: "تراکنش‌های ثبت‌شده",

        newTransaction: "ثبت تراکنش جدید",
        editTransactionTitle: "ویرایش تراکنش",
        newTransactionDescription: "اطلاعات تراکنش مالی خود را وارد کنید.",
        transactionType: "نوع تراکنش",
        expense: "هزینه",
        income: "درآمد",
        transfer: "انتقال بین حساب‌ها",
        transactionTitle: "عنوان تراکنش",
        titlePlaceholder: "مثلاً خرید مواد غذایی",
        amount: "مبلغ",
        amountPlaceholder: "مبلغ را به ریال وارد کنید",
        currencyUnit: "ریال",
        category: "دسته‌بندی",
        selectCategory: "انتخاب دسته‌بندی",
        incomeCategories: "درآمد",
        expenseCategories: "هزینه",
        account: "حساب",
        destinationAccount: "حساب مقصد",
        date: "تاریخ",
        description: "توضیحات",
        descriptionPlaceholder: "توضیحات بیشتر...",
        saveTransaction: "ثبت تراکنش",
        updateTransaction: "ذخیره تغییرات",
        clearForm: "پاک کردن فرم",

        searchAndFilter: "جست‌وجو و فیلتر تراکنش‌ها",
        search: "جست‌وجو",
        searchPlaceholder: "جست‌وجوی تراکنش...",
        allTypes: "همه تراکنش‌ها",
        allCategories: "همه دسته‌بندی‌ها",
        allAccounts: "همه حساب‌ها",
        startDate: "از تاریخ",
        endDate: "تا تاریخ",
        applyFilters: "اعمال فیلترها",
        resetFilters: "حذف فیلترها",

        allTransactions: "تمام تراکنش‌ها",
        allTransactionsDescription: "فهرست کامل تراکنش‌های ثبت‌شده",
        export: "خروجی گرفتن",
        actions: "عملیات",
        edit: "ویرایش",
        delete: "حذف",

        noTransactions: "تراکنشی وجود ندارد.",
        noTransactionsDescription: "برای شروع، اولین تراکنش مالی خود را ثبت کنید.",

        rial: "ریال",
        toman: "تومان",
        uncategorized: "بدون دسته‌بندی",
        transferShort: "انتقال",
        sameAccountError: "حساب مبدأ و حساب مقصد نمی‌توانند یکسان باشند.",
        invalidAmountError: "لطفاً مبلغ معتبری بزرگ‌تر از صفر وارد کنید.",
        confirmDelete: "آیا از حذف این تراکنش مطمئن هستید؟ موجودی حساب مربوطه نیز اصلاح خواهد شد.",
        noDataToExport: "تراکنشی برای خروجی گرفتن وجود ندارد.",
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

        transactionsDescription: "Manage and review your income and expenses",
        manageTransactions: "Manage Transactions",
        manageTransactionsDescription: "Manage all your income, expenses, and transfers in one place.",
        addTransaction: "Add Transaction",

        totalIncome: "Total Income",
        selectedPeriodIncome: "Income in selected view",
        totalExpenses: "Total Expenses",
        selectedPeriodExpenses: "Expenses in selected view",
        remainingAmount: "Remaining Balance",
        incomeMinusExpenses: "Income minus expenses",
        transactionCount: "Transactions",
        registeredTransactions: "Recorded transactions",

        newTransaction: "New Transaction",
        editTransactionTitle: "Edit Transaction",
        newTransactionDescription: "Enter the details of your financial transaction.",
        transactionType: "Transaction Type",
        expense: "Expense",
        income: "Income",
        transfer: "Account Transfer",
        transactionTitle: "Title",
        titlePlaceholder: "e.g. Grocery shopping",
        amount: "Amount",
        amountPlaceholder: "Enter amount in IRR",
        currencyUnit: "IRR",
        category: "Category",
        selectCategory: "Select Category",
        incomeCategories: "Income",
        expenseCategories: "Expense",
        account: "Account",
        destinationAccount: "Destination Account",
        date: "Date",
        description: "Description",
        descriptionPlaceholder: "Additional notes...",
        saveTransaction: "Save Transaction",
        updateTransaction: "Update Transaction",
        clearForm: "Clear Form",

        searchAndFilter: "Search & Filter Transactions",
        search: "Search",
        searchPlaceholder: "Search transactions...",
        allTypes: "All Transactions",
        allCategories: "All Categories",
        allAccounts: "All Accounts",
        startDate: "From Date",
        endDate: "To Date",
        applyFilters: "Apply Filters",
        resetFilters: "Reset Filters",

        allTransactions: "All Transactions",
        allTransactionsDescription: "Complete list of recorded transactions",
        export: "Export CSV",
        actions: "Actions",
        edit: "Edit",
        delete: "Delete",

        noTransactions: "No transactions found.",
        noTransactionsDescription: "Add your first financial transaction to get started.",

        rial: "IRR",
        toman: "Toman",
        uncategorized: "Uncategorized",
        transferShort: "Transfer",
        sameAccountError: "Source and destination accounts cannot be the same.",
        invalidAmountError: "Please enter a valid amount greater than zero.",
        confirmDelete: "Are you sure you want to delete this transaction? Account balance will be adjusted accordingly.",
        noDataToExport: "There are no transactions to export.",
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

function saveStorageArray(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error saving ${key}:`, error);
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

function getAllCategories() {
    const stored = loadStorageArray(STORAGE_KEYS.categories);
    return stored.length > 0 ? stored : BUILTIN_CATEGORIES;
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
    return catValue;
}


/* =========================================
   6. WALLET BALANCE SYNCHRONIZATION
========================================= */

function applyTransactionToBalances(tx, direction = 1) {
    const accounts = loadStorageArray(STORAGE_KEYS.accounts);
    if (accounts.length === 0) return;

    const amount = (Number(tx.amount) || 0) * direction;
    if (amount === 0) return;

    let changed = false;

    if (tx.type === "income") {
        const acc = accounts.find(a => a.id === tx.account || a.name === tx.account);
        if (acc) {
            acc.balance = (Number(acc.balance) || 0) + amount;
            changed = true;
        }
    } else if (tx.type === "expense") {
        const acc = accounts.find(a => a.id === tx.account || a.name === tx.account);
        if (acc) {
            acc.balance = (Number(acc.balance) || 0) - amount;
            changed = true;
        }
    } else if (tx.type === "transfer") {
        const src = accounts.find(a => a.id === tx.account || a.name === tx.account);
        const dst = accounts.find(a => a.id === tx.destination || a.name === tx.destination);
        if (src) {
            src.balance = (Number(src.balance) || 0) - amount;
            changed = true;
        }
        if (dst) {
            dst.balance = (Number(dst.balance) || 0) + amount;
            changed = true;
        }
    }

    if (changed) {
        saveStorageArray(STORAGE_KEYS.accounts, accounts);
    }
}


/* =========================================
   7. DYNAMIC DROPDOWNS (ACCOUNTS & CATEGORIES)
========================================= */

function populateAccountSelects(walletAccounts, allTransactions) {
    const accountEntries = [];
    const seen = new Set();

    if (walletAccounts.length > 0) {
        walletAccounts.forEach(acc => {
            if (!seen.has(acc.id)) {
                seen.add(acc.id);
                accountEntries.push({ value: acc.id, label: acc.name });
            }
        });
    } else {
        ["melli", "mellat", "cash"].forEach(id => {
            seen.add(id);
            accountEntries.push({ value: id, label: getAccountName(id, walletAccounts) });
        });
    }

    allTransactions.forEach(tx => {
        [tx.account, tx.destination].forEach(accId => {
            if (accId && !seen.has(accId)) {
                seen.add(accId);
                accountEntries.push({ value: accId, label: getAccountName(accId, walletAccounts) });
            }
        });
    });

    if (accountSelect) {
        const prev = accountSelect.value;
        accountSelect.replaceChildren();
        accountEntries.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.value;
            opt.textContent = item.label;
            accountSelect.appendChild(opt);
        });
        if ([...accountSelect.options].some(o => o.value === prev)) {
            accountSelect.value = prev;
        }
    }

    if (destinationSelect) {
        const prevDest = destinationSelect.value;
        destinationSelect.replaceChildren();
        accountEntries.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.value;
            opt.textContent = item.label;
            destinationSelect.appendChild(opt);
        });
        if ([...destinationSelect.options].some(o => o.value === prevDest)) {
            destinationSelect.value = prevDest;
        } else if (destinationSelect.options.length > 1) {
            destinationSelect.selectedIndex = 1;
        }
    }

    if (filterAccountSelect) {
        const prevFilter = filterAccountSelect.value || "all";
        filterAccountSelect.replaceChildren();

        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = t("allAccounts");
        filterAccountSelect.appendChild(allOpt);

        accountEntries.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.value;
            opt.textContent = item.label;
            filterAccountSelect.appendChild(opt);
        });

        if ([...filterAccountSelect.options].some(o => o.value === prevFilter)) {
            filterAccountSelect.value = prevFilter;
        }
    }
}

function populateCategorySelects(categories) {
    if (categorySelect) {
        const prevCat = categorySelect.value;
        categorySelect.replaceChildren();

        const placeholderOpt = document.createElement("option");
        placeholderOpt.value = "";
        placeholderOpt.textContent = t("selectCategory");
        categorySelect.appendChild(placeholderOpt);

        const incomeGroup = document.createElement("optgroup");
        incomeGroup.label = t("incomeCategories");

        const expenseGroup = document.createElement("optgroup");
        expenseGroup.label = t("expenseCategories");

        categories.forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat.id;
            opt.textContent = currentLanguage === "fa" ? cat.nameFa : cat.nameEn;
            if (cat.type === "income") {
                incomeGroup.appendChild(opt);
            } else {
                expenseGroup.appendChild(opt);
            }
        });

        if (incomeGroup.children.length > 0) categorySelect.appendChild(incomeGroup);
        if (expenseGroup.children.length > 0) categorySelect.appendChild(expenseGroup);

        if ([...categorySelect.options].some(o => o.value === prevCat)) {
            categorySelect.value = prevCat;
        }
    }

    if (filterCategorySelect) {
        const prevFilterCat = filterCategorySelect.value || "all";
        filterCategorySelect.replaceChildren();

        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = t("allCategories");
        filterCategorySelect.appendChild(allOpt);

        categories.forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat.id;
            opt.textContent = currentLanguage === "fa" ? cat.nameFa : cat.nameEn;
            filterCategorySelect.appendChild(opt);
        });

        if ([...filterCategorySelect.options].some(o => o.value === prevFilterCat)) {
            filterCategorySelect.value = prevFilterCat;
        }
    }
}


/* =========================================
   8. FORM VISIBILITY & TYPE TOGGLING
========================================= */

function syncFormFieldsByType() {
    const txType = typeSelect ? typeSelect.value : "expense";
    const isTransfer = txType === "transfer";

    if (categoryField) {
        categoryField.hidden = isTransfer;
    }
    if (categorySelect) {
        categorySelect.required = !isTransfer;
        if (isTransfer) categorySelect.value = "";
    }

    if (destinationField) {
        destinationField.hidden = !isTransfer;
    }
    if (destinationSelect) {
        destinationSelect.required = isTransfer;
    }
}

function openTransactionForm(editTx = null) {
    if (!formSection || !transactionForm) return;

    const settings = loadSettings();
    const submitBtn = transactionForm.querySelector(".submit-transaction-btn");

    if (editTx) {
        editingTransactionId = editTx.id;
        if (formHeadingEl) formHeadingEl.textContent = t("editTransactionTitle");
        if (submitBtn) submitBtn.textContent = t("updateTransaction");

        if (typeSelect) typeSelect.value = editTx.type || "expense";
        syncFormFieldsByType();

        if (titleInput) titleInput.value = editTx.title || "";
        if (amountInput) amountInput.value = editTx.amount || "";
        if (categorySelect && editTx.type !== "transfer") {
            categorySelect.value = editTx.category || "";
        }
        if (accountSelect) accountSelect.value = editTx.account || "";
        if (destinationSelect && editTx.type === "transfer") {
            destinationSelect.value = editTx.destination || "";
        }
        if (dateInput) dateInput.value = editTx.date || getTodayISO();
        if (descriptionInput) descriptionInput.value = editTx.description || "";
    } else {
        editingTransactionId = null;
        transactionForm.reset();
        if (formHeadingEl) formHeadingEl.textContent = t("newTransaction");
        if (submitBtn) submitBtn.textContent = t("saveTransaction");
        if (typeSelect) typeSelect.value = settings.defaultTxType || "expense";
        if (dateInput) dateInput.value = getTodayISO();
        syncFormFieldsByType();
    }

    formSection.hidden = false;
    formSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeTransactionForm() {
    if (!formSection) return;
    editingTransactionId = null;
    formSection.hidden = true;
}

if (showFormBtn) {
    showFormBtn.addEventListener("click", () => openTransactionForm(null));
}

if (closeFormBtn) {
    closeFormBtn.addEventListener("click", closeTransactionForm);
}

if (typeSelect) {
    typeSelect.addEventListener("change", syncFormFieldsByType);
}

if (transactionForm) {
    transactionForm.addEventListener("reset", () => {
        window.setTimeout(() => {
            const settings = loadSettings();
            if (!editingTransactionId && typeSelect) {
                typeSelect.value = settings.defaultTxType || "expense";
            }
            if (dateInput && !dateInput.value) {
                dateInput.value = getTodayISO();
            }
            syncFormFieldsByType();
        }, 0);
    });

    transactionForm.addEventListener("submit", event => {
        event.preventDefault();

        const type = typeSelect?.value || "expense";
        const title = titleInput?.value.trim() || "";
        const amount = Math.round(Number(amountInput?.value) || 0);
        const category = type === "transfer" ? "" : (categorySelect?.value || "");
        const account = accountSelect?.value || "";
        const destination = type === "transfer" ? (destinationSelect?.value || "") : "";
        const date = dateInput?.value || getTodayISO();
        const description = descriptionInput?.value.trim() || "";

        if (amount <= 0) {
            alert(t("invalidAmountError"));
            return;
        }

        if (type === "transfer" && account === destination) {
            alert(t("sameAccountError"));
            return;
        }

        const transactions = loadStorageArray(STORAGE_KEYS.transactions);

        if (editingTransactionId) {
            const index = transactions.findIndex(item => item.id === editingTransactionId);
            if (index !== -1) {
                const oldTx = transactions[index];
                applyTransactionToBalances(oldTx, -1);

                const updatedTx = {
                    ...oldTx,
                    type,
                    title,
                    amount,
                    category,
                    account,
                    destination,
                    date,
                    description
                };

                transactions[index] = updatedTx;
                applyTransactionToBalances(updatedTx, 1);
            }
        } else {
            const newTx = {
                id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                type,
                title,
                amount,
                category,
                account,
                destination,
                date,
                description
            };

            transactions.unshift(newTx);
            applyTransactionToBalances(newTx, 1);
        }

        saveStorageArray(STORAGE_KEYS.transactions, transactions);
        closeTransactionForm();
        renderTransactionsPage();
    });
}


/* =========================================
   9. FILTERING, SUMMARY & TABLE RENDERING
========================================= */

function getFilteredTransactions(allTransactions) {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const selectedType = filterTypeSelect?.value || "all";
    const selectedCategory = filterCategorySelect?.value || "all";
    const selectedAccount = filterAccountSelect?.value || "all";
    const startDate = filterStartDateInput?.value || "";
    const endDate = filterEndDateInput?.value || "";

    return allTransactions
        .filter(tx => {
            if (selectedType !== "all" && tx.type !== selectedType) return false;
            if (selectedCategory !== "all" && tx.category !== selectedCategory) return false;
            if (
                selectedAccount !== "all" &&
                tx.account !== selectedAccount &&
                tx.destination !== selectedAccount
            ) {
                return false;
            }
            if (startDate && (!tx.date || tx.date < startDate)) return false;
            if (endDate && (!tx.date || tx.date > endDate)) return false;

            if (query) {
                const haystack = `${tx.title || ""} ${tx.description || ""}`.toLowerCase();
                if (!haystack.includes(query)) return false;
            }

            return true;
        })
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function renderSummary(filteredTransactions) {
    let totalIncome = 0;
    let totalExpense = 0;

    filteredTransactions.forEach(tx => {
        const amount = Number(tx.amount) || 0;
        if (tx.type === "income") totalIncome += amount;
        if (tx.type === "expense") totalExpense += amount;
    });

    const net = totalIncome - totalExpense;

    if (totalIncomeEl) totalIncomeEl.textContent = formatMoney(totalIncome);
    if (totalExpenseEl) totalExpenseEl.textContent = formatMoney(totalExpense);
    if (balanceEl) balanceEl.textContent = formatMoney(net);
    if (countEl) countEl.textContent = formatNumber(filteredTransactions.length);
}

function getTypeLabel(type) {
    if (type === "income") return t("income");
    if (type === "expense") return t("expense");
    if (type === "transfer") return t("transferShort");
    return type || "-";
}

function renderTransactionsTable(filteredTransactions, walletAccounts, categories) {
    if (!transactionsListBody) return;
    transactionsListBody.replaceChildren();

    if (filteredTransactions.length === 0) {
        if (tableContainer) tableContainer.hidden = true;
        if (emptyStateEl) emptyStateEl.hidden = false;
        return;
    }

    if (tableContainer) tableContainer.hidden = false;
    if (emptyStateEl) emptyStateEl.hidden = true;

    filteredTransactions.forEach(tx => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = tx.title || "-";

        const typeCell = document.createElement("td");
        typeCell.className = `transaction-${tx.type || "expense"}`;
        typeCell.textContent = getTypeLabel(tx.type);

        const catCell = document.createElement("td");
        catCell.textContent = tx.type === "transfer" ? "-" : getCategoryName(tx.category, categories);

        const accCell = document.createElement("td");
        accCell.textContent = tx.type === "transfer"
            ? `${getAccountName(tx.account, walletAccounts)} → ${getAccountName(tx.destination, walletAccounts)}`
            : getAccountName(tx.account, walletAccounts);

        const dateCell = document.createElement("td");
        dateCell.textContent = formatDate(tx.date);

        const amountCell = document.createElement("td");
        const prefix = tx.type === "income" ? "+" : tx.type === "expense" ? "-" : "";
        amountCell.className = `transaction-${tx.type || "expense"}`;
        amountCell.textContent = prefix + formatMoney(tx.amount);

        const descCell = document.createElement("td");
        descCell.textContent = tx.description || "-";

        const actionsCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "edit-transaction-btn";
        editBtn.textContent = t("edit");
        editBtn.addEventListener("click", () => openTransactionForm(tx));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-transaction-btn";
        deleteBtn.textContent = t("delete");
        deleteBtn.addEventListener("click", () => deleteTransaction(tx.id));

        actionsCell.append(editBtn, deleteBtn);

        row.append(titleCell, typeCell, catCell, accCell, dateCell, amountCell, descCell, actionsCell);
        transactionsListBody.appendChild(row);
    });
}

function deleteTransaction(id) {
    if (!confirm(t("confirmDelete"))) return;

    const transactions = loadStorageArray(STORAGE_KEYS.transactions);
    const target = transactions.find(tx => tx.id === id);
    if (!target) return;

    applyTransactionToBalances(target, -1);
    const remaining = transactions.filter(tx => tx.id !== id);
    saveStorageArray(STORAGE_KEYS.transactions, remaining);

    if (editingTransactionId === id) {
        closeTransactionForm();
    }

    renderTransactionsPage();
}


/* =========================================
   10. FILTER EVENTS & CSV EXPORT
========================================= */

if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener("click", renderTransactionsPage);
}

if (searchInput) {
    searchInput.addEventListener("input", renderTransactionsPage);
}

[filterTypeSelect, filterCategorySelect, filterAccountSelect, filterStartDateInput, filterEndDateInput].forEach(el => {
    if (el) el.addEventListener("change", renderTransactionsPage);
});

if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (filterTypeSelect) filterTypeSelect.value = "all";
        if (filterCategorySelect) filterCategorySelect.value = "all";
        if (filterAccountSelect) filterAccountSelect.value = "all";
        if (filterStartDateInput) filterStartDateInput.value = "";
        if (filterEndDateInput) filterEndDateInput.value = "";
        renderTransactionsPage();
    });
}

if (exportBtn) {
    exportBtn.addEventListener("click", () => {
        if (currentFilteredTransactions.length === 0) {
            alert(t("noDataToExport"));
            return;
        }

        const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
        const categories = getAllCategories();

        const headers = [
            "Date", "Title", "Type", "Category", "Account",
            "Destination Account", "Amount (IRR)", "Amount (Toman)", "Description"
        ];

        const rows = currentFilteredTransactions.map(tx => [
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
        link.download = `finora-transactions-${getTodayISO()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    });
}


/* =========================================
   11. TOPBAR PROFILE & NOTIFICATIONS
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
   12. MAIN RENDER PIPELINE
========================================= */

function renderTransactionsPage() {
    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
    const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
    const categories = getAllCategories();

    populateAccountSelects(walletAccounts, allTransactions);
    populateCategorySelects(categories);

    currentFilteredTransactions = getFilteredTransactions(allTransactions);

    updateTopbarProfile();
    renderNotifications(allTransactions, walletAccounts);
    renderSummary(currentFilteredTransactions);
    renderTransactionsTable(currentFilteredTransactions, walletAccounts, categories);
}


/* =========================================
   13. LANGUAGE & THEME MANAGEMENT (Synced)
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

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[currentLanguage][key] !== undefined) {
            el.placeholder = t(key);
        }
    });

    document.querySelectorAll("[data-i18n-label]").forEach(el => {
        const key = el.dataset.i18nLabel;
        if (translations[currentLanguage][key] !== undefined) {
            el.label = t(key);
        }
    });

    if (languageButton) {
        languageButton.textContent = currentLanguage === "fa" ? "EN" : "FA";
    }

    localStorage.setItem("finora-language", currentLanguage);
    localStorage.setItem("finora_language", currentLanguage);

    updateThemeButtonText();
    renderTransactionsPage();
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
    renderTransactionsPage();
});


/* =========================================
   14. INITIALIZE TRANSACTIONS PAGE
========================================= */

function initTransactions() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    if (dateInput && !dateInput.value) {
        dateInput.value = getTodayISO();
    }

    applyTheme(savedTheme);
    applyLanguage();
    syncFormFieldsByType();
}

initTransactions();