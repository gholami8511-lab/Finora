"use strict";

/* =========================================
   FINORA - WALLET & ACCOUNTS MANAGEMENT
   Synced with Dashboard, Transactions & Settings
   Responsive | Mobile Drawer | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

const showAccountFormBtn = document.getElementById("show-account-form");
const closeAccountFormBtn = document.getElementById("close-account-form");
const accountFormSection = document.getElementById("account-form-section");
const accountFormHeadingEl = accountFormSection?.querySelector(".section-header h3");
const accountForm = document.getElementById("account-form");

const accountNameInput = document.getElementById("account-name");
const accountTypeSelect = document.getElementById("account-type");
const accountBalanceInput = document.getElementById("account-balance");
const accountDescInput = document.getElementById("account-description");

// Summary Cards
const totalBalanceEl = document.getElementById("total-balance");
const accountsCountEl = document.getElementById("accounts-count");
const totalDepositsEl = document.getElementById("total-deposits");
const totalWithdrawalsEl = document.getElementById("total-withdrawals");

// Accounts List & Filter
const accountFilterSelect = document.getElementById("account-filter");
const accountsListEl = document.getElementById("accounts-list");
const accountsEmptyStateEl = document.getElementById("accounts-empty-state");

// Money Operation Form (Deposit / Withdrawal)
const moneyOperationForm = document.getElementById("money-operation-form");
const operationTypeSelect = document.getElementById("operation-type");
const operationAccountSelect = document.getElementById("operation-account");
const operationAmountInput = document.getElementById("operation-amount");
const operationDateInput = document.getElementById("operation-date");
const operationDescInput = document.getElementById("operation-description");

// Account History Table
const historyTableContainer = document.querySelector(".account-history-section .table-container");
const historyListBody = document.getElementById("account-history-list");
const historyEmptyStateEl = document.getElementById("history-empty-state");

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
    accounts: "finora_wallet_accounts",
    history: "finora_wallet_history",
    transactions: "finora_transactions",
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

const DEFAULT_ACCOUNTS = [
    {
        id: "melli",
        name: "بانک ملی",
        type: "bank",
        balance: 0,
        description: "حساب بانکی اصلی"
    },
    {
        id: "mellat",
        name: "بانک ملت",
        type: "bank",
        balance: 0,
        description: "حساب بانکی روزمره"
    },
    {
        id: "cash",
        name: "کیف پول نقدی",
        type: "cash",
        balance: 0,
        description: "موجودی نقدی همراه"
    }
];

let editingAccountId = null;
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

        accountsDescription: "مدیریت و بررسی موجودی حساب‌های مالی",
        walletOverview: "نمای کلی حساب‌ها",
        walletOverviewDescription: "تمام حساب‌ها و موجودی مالی خود را در یک مکان مشاهده کنید.",
        addAccount: "افزودن حساب جدید",

        totalBalance: "مجموع موجودی",
        allAccountsBalance: "مجموع موجودی تمام حساب‌ها",
        accountsCount: "تعداد حساب‌ها",
        registeredAccounts: "حساب‌های ثبت‌شده",
        totalDeposits: "مجموع واریزی‌ها",
        allDeposits: "مجموع واریزی‌های ثبت‌شده",
        totalWithdrawals: "مجموع برداشت‌ها",
        allWithdrawals: "مجموع برداشت‌های ثبت‌شده",

        newAccount: "افزودن حساب جدید",
        editAccountTitle: "ویرایش حساب",
        newAccountDescription: "اطلاعات حساب جدید خود را وارد کنید.",
        accountName: "نام حساب",
        accountNamePlaceholder: "مثلاً حساب اصلی",
        accountType: "نوع حساب",
        bankAccount: "حساب بانکی",
        cashWallet: "کیف پول نقدی",
        otherAccount: "سایر حساب‌ها",
        initialBalance: "موجودی اولیه",
        currentBalanceLabel: "موجودی فعلی (ریال)",
        amountPlaceholder: "مبلغ را وارد کنید",
        accountDescription: "توضیحات",
        accountDescriptionPlaceholder: "توضیحات حساب...",
        saveAccount: "ذخیره حساب",
        updateAccount: "ذخیره تغییرات",
        clearForm: "پاک کردن فرم",

        myAccounts: "حساب‌های من",
        myAccountsDescription: "فهرست حساب‌های مالی ثبت‌شده",
        allAccounts: "همه حساب‌ها",
        noAccounts: "هنوز حسابی ثبت نشده است.",
        addFirstAccount: "اولین حساب مالی خود را اضافه کنید.",

        moneyOperations: "واریز و برداشت",
        moneyOperationsDescription: "عملیات مالی حساب‌های خود را ثبت کنید.",
        operationType: "نوع عملیات",
        deposit: "واریز",
        withdrawal: "برداشت",
        operationAccount: "حساب موردنظر",
        selectAccount: "انتخاب حساب",
        operationAmount: "مبلغ",
        operationDate: "تاریخ عملیات",
        description: "توضیحات",
        descriptionPlaceholder: "توضیحات بیشتر...",
        submitOperation: "ثبت عملیات",

        accountHistory: "تاریخچه عملیات حساب‌ها",
        accountHistoryDescription: "فهرست واریزها و برداشت‌های انجام‌شده",
        amount: "مبلغ",
        actions: "عملیات",
        edit: "ویرایش",
        delete: "حذف",
        noHistory: "هنوز عملیات مالی ثبت نشده است.",
        noHistoryDescription: "واریز یا برداشت جدیدی برای حساب‌های خود ثبت کنید.",

        rial: "ریال",
        toman: "تومان",
        noDescription: "بدون توضیحات",
        invalidAmountError: "لطفاً مبلغ معتبری بزرگ‌تر از صفر وارد کنید.",
        selectAccountError: "لطفاً ابتدا یک حساب را انتخاب کنید.",
        insufficientBalanceError: "موجودی این حساب برای انجام برداشت کافی نیست.",
        confirmDeleteAccount: "آیا از حذف این حساب مطمئن هستید؟",
        confirmDeleteHistory: "آیا از حذف این رکورد مطمئن هستید؟ اثر آن روی موجودی حساب اصلاح خواهد شد.",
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

        accountsDescription: "Manage and review balances of your financial accounts",
        walletOverview: "Accounts Overview",
        walletOverviewDescription: "View and manage all your accounts and balances in one place.",
        addAccount: "Add New Account",

        totalBalance: "Total Balance",
        allAccountsBalance: "Combined balance of all accounts",
        accountsCount: "Total Accounts",
        registeredAccounts: "Registered accounts",
        totalDeposits: "Total Deposits",
        allDeposits: "Sum of recorded deposits",
        totalWithdrawals: "Total Withdrawals",
        allWithdrawals: "Sum of recorded withdrawals",

        newAccount: "Add New Account",
        editAccountTitle: "Edit Account",
        newAccountDescription: "Enter the details for your account.",
        accountName: "Account Name",
        accountNamePlaceholder: "e.g. Main Bank Account",
        accountType: "Account Type",
        bankAccount: "Bank Account",
        cashWallet: "Cash Wallet",
        otherAccount: "Other Accounts",
        initialBalance: "Initial Balance",
        currentBalanceLabel: "Current Balance (IRR)",
        amountPlaceholder: "Enter amount in IRR",
        accountDescription: "Description",
        accountDescriptionPlaceholder: "Account notes...",
        saveAccount: "Save Account",
        updateAccount: "Update Account",
        clearForm: "Clear Form",

        myAccounts: "My Accounts",
        myAccountsDescription: "List of registered financial accounts",
        allAccounts: "All Accounts",
        noAccounts: "No accounts found.",
        addFirstAccount: "Add your first financial account to get started.",

        moneyOperations: "Deposit & Withdrawal",
        moneyOperationsDescription: "Record direct deposits or withdrawals on your accounts.",
        operationType: "Operation Type",
        deposit: "Deposit",
        withdrawal: "Withdrawal",
        operationAccount: "Target Account",
        selectAccount: "Select Account",
        operationAmount: "Amount",
        operationDate: "Operation Date",
        description: "Description",
        descriptionPlaceholder: "Additional notes...",
        submitOperation: "Submit Operation",

        accountHistory: "Account Operations History",
        accountHistoryDescription: "Log of recorded deposits and withdrawals",
        amount: "Amount",
        actions: "Actions",
        edit: "Edit",
        delete: "Delete",
        noHistory: "No operations recorded yet.",
        noHistoryDescription: "Record a new deposit or withdrawal for your accounts.",

        rial: "IRR",
        toman: "Toman",
        noDescription: "No description",
        invalidAmountError: "Please enter a valid amount greater than zero.",
        selectAccountError: "Please select a target account first.",
        insufficientBalanceError: "Insufficient balance in the selected account for this withdrawal.",
        confirmDeleteAccount: "Are you sure you want to delete this account?",
        confirmDeleteHistory: "Are you sure you want to delete this record? Its impact on the account balance will be reversed.",
        noNotifications: "No new notifications."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   5. STORAGE & FORMAT HELPERS
========================================= */

function loadAccounts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.accounts);
        if (raw === null) {
            saveAccounts(DEFAULT_ACCOUNTS);
            return [...DEFAULT_ACCOUNTS];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Error loading accounts:", error);
        return [];
    }
}

function saveAccounts(accounts) {
    try {
        localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
    } catch (error) {
        console.error("Error saving accounts:", error);
    }
}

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

function getAccountTypeLabel(type) {
    if (type === "bank") return t("bankAccount");
    if (type === "cash") return t("cashWallet");
    return t("otherAccount");
}


/* =========================================
   6. ACCOUNT FORM (ADD & EDIT)
========================================= */

function openAccountForm(editAcc = null) {
    if (!accountFormSection || !accountForm) return;

    const submitBtn = accountForm.querySelector(".submit-account-btn");
    const balanceLabel = accountForm.querySelector('label[for="account-balance"]');

    if (editAcc) {
        editingAccountId = editAcc.id;
        if (accountFormHeadingEl) accountFormHeadingEl.textContent = t("editAccountTitle");
        if (submitBtn) submitBtn.textContent = t("updateAccount");
        if (balanceLabel) balanceLabel.textContent = t("currentBalanceLabel");

        if (accountNameInput) accountNameInput.value = editAcc.name || "";
        if (accountTypeSelect) accountTypeSelect.value = editAcc.type || "bank";
        if (accountBalanceInput) accountBalanceInput.value = Number(editAcc.balance) || 0;
        if (accountDescInput) accountDescInput.value = editAcc.description || "";
    } else {
        editingAccountId = null;
        accountForm.reset();
        if (accountFormHeadingEl) accountFormHeadingEl.textContent = t("newAccount");
        if (submitBtn) submitBtn.textContent = t("saveAccount");
        if (balanceLabel) balanceLabel.textContent = t("initialBalance");
    }

    accountFormSection.hidden = false;
    accountFormSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeAccountForm() {
    if (!accountFormSection) return;
    editingAccountId = null;
    accountFormSection.hidden = true;
}

if (showAccountFormBtn) {
    showAccountFormBtn.addEventListener("click", () => openAccountForm(null));
}

if (closeAccountFormBtn) {
    closeAccountFormBtn.addEventListener("click", closeAccountForm);
}

if (accountForm) {
    accountForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = accountNameInput?.value.trim() || "";
        const type = accountTypeSelect?.value || "bank";
        const balance = Math.round(Number(accountBalanceInput?.value) || 0);
        const description = accountDescInput?.value.trim() || "";

        if (!name) return;

        const accounts = loadAccounts();

        if (editingAccountId) {
            const index = accounts.findIndex(acc => acc.id === editingAccountId);
            if (index !== -1) {
                accounts[index] = {
                    ...accounts[index],
                    name,
                    type,
                    balance,
                    description
                };
            }
        } else {
            accounts.push({
                id: `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                name,
                type,
                balance,
                description
            });
        }

        saveAccounts(accounts);
        closeAccountForm();
        renderWalletPage();
    });
}


/* =========================================
   7. DEPOSIT & WITHDRAWAL OPERATIONS
========================================= */

function populateOperationAccountSelect(accounts) {
    if (!operationAccountSelect) return;

    const prevValue = operationAccountSelect.value;
    operationAccountSelect.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = t("selectAccount");
    operationAccountSelect.appendChild(placeholder);

    accounts.forEach(acc => {
        const opt = document.createElement("option");
        opt.value = acc.id;
        opt.textContent = `${acc.name} (${formatMoney(acc.balance)})`;
        operationAccountSelect.appendChild(opt);
    });

    if ([...operationAccountSelect.options].some(o => o.value === prevValue)) {
        operationAccountSelect.value = prevValue;
    }
}

if (moneyOperationForm) {
    moneyOperationForm.addEventListener("submit", event => {
        event.preventDefault();

        const opType = operationTypeSelect?.value || "deposit";
        const accountId = operationAccountSelect?.value || "";
        const amount = Math.round(Number(operationAmountInput?.value) || 0);
        const date = operationDateInput?.value || getTodayISO();
        const description = operationDescInput?.value.trim() || "";

        if (!accountId) {
            alert(t("selectAccountError"));
            return;
        }

        if (amount <= 0) {
            alert(t("invalidAmountError"));
            return;
        }

        const accounts = loadAccounts();
        const targetAccount = accounts.find(acc => acc.id === accountId);
        if (!targetAccount) {
            alert(t("selectAccountError"));
            return;
        }

        const currentBalance = Number(targetAccount.balance) || 0;
        if (opType === "withdrawal" && amount > currentBalance) {
            alert(t("insufficientBalanceError"));
            return;
        }

        targetAccount.balance = opType === "deposit"
            ? currentBalance + amount
            : currentBalance - amount;

        saveAccounts(accounts);

        const history = loadStorageArray(STORAGE_KEYS.history);
        history.unshift({
            id: `op_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            type: opType,
            accountId: targetAccount.id,
            accountName: targetAccount.name,
            amount,
            date,
            description
        });
        saveStorageArray(STORAGE_KEYS.history, history);

        moneyOperationForm.reset();
        if (operationDateInput) operationDateInput.value = getTodayISO();

        renderWalletPage();
    });
}


/* =========================================
   8. RENDER SUMMARY, ACCOUNTS & HISTORY
========================================= */

function renderSummaryCards(accounts, history) {
    const totalBalance = accounts.reduce((sum, acc) => sum + (Number(acc.balance) || 0), 0);

    let totalDeposits = 0;
    let totalWithdrawals = 0;

    history.forEach(item => {
        const amount = Number(item.amount) || 0;
        if (item.type === "deposit") totalDeposits += amount;
        if (item.type === "withdrawal") totalWithdrawals += amount;
    });

    if (totalBalanceEl) totalBalanceEl.textContent = formatMoney(totalBalance);
    if (accountsCountEl) accountsCountEl.textContent = formatNumber(accounts.length);
    if (totalDepositsEl) totalDepositsEl.textContent = formatMoney(totalDeposits);
    if (totalWithdrawalsEl) totalWithdrawalsEl.textContent = formatMoney(totalWithdrawals);
}

function renderAccountsGrid(accounts) {
    if (!accountsListEl) return;
    accountsListEl.replaceChildren();

    const selectedFilter = accountFilterSelect?.value || "all";
    const filtered = selectedFilter === "all"
        ? accounts
        : accounts.filter(acc => acc.type === selectedFilter);

    if (filtered.length === 0) {
        if (accountsEmptyStateEl) accountsEmptyStateEl.hidden = false;
        return;
    }

    if (accountsEmptyStateEl) accountsEmptyStateEl.hidden = true;

    filtered.forEach(acc => {
        const card = document.createElement("article");
        card.className = "account-card";

        const header = document.createElement("div");
        header.className = "account-card-header";

        const title = document.createElement("h3");
        title.textContent = acc.name;

        const badge = document.createElement("span");
        badge.className = "account-type";
        badge.textContent = getAccountTypeLabel(acc.type);

        header.append(title, badge);

        const balance = document.createElement("div");
        balance.className = "account-balance";
        balance.textContent = formatMoney(acc.balance);

        const desc = document.createElement("p");
        desc.className = "account-description";
        desc.textContent = acc.description || t("noDescription");

        const actions = document.createElement("div");
        actions.className = "account-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = t("edit");
        editBtn.style.background = "rgba(16, 185, 129, 0.12)";
        editBtn.style.color = "var(--primary)";
        editBtn.style.border = "1px solid var(--primary)";
        editBtn.addEventListener("click", () => openAccountForm(acc));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-account-btn";
        deleteBtn.textContent = t("delete");
        deleteBtn.addEventListener("click", () => deleteAccount(acc.id));

        actions.append(editBtn, deleteBtn);

        card.append(header, balance, desc, actions);
        accountsListEl.appendChild(card);
    });
}

function deleteAccount(accountId) {
    if (!confirm(t("confirmDeleteAccount"))) return;

    const accounts = loadAccounts().filter(acc => acc.id !== accountId);
    saveAccounts(accounts);

    if (editingAccountId === accountId) {
        closeAccountForm();
    }

    renderWalletPage();
}

function renderHistoryTable(history, accounts) {
    if (!historyListBody) return;
    historyListBody.replaceChildren();

    const sorted = [...history].sort((a, b) =>
        String(b.date || "").localeCompare(String(a.date || ""))
    );

    if (sorted.length === 0) {
        if (historyTableContainer) historyTableContainer.hidden = true;
        if (historyEmptyStateEl) historyEmptyStateEl.hidden = false;
        return;
    }

    if (historyTableContainer) historyTableContainer.hidden = false;
    if (historyEmptyStateEl) historyEmptyStateEl.hidden = true;

    sorted.forEach(item => {
        const row = document.createElement("tr");

        const typeCell = document.createElement("td");
        typeCell.className = item.type === "deposit" ? "deposit" : "withdrawal";
        typeCell.textContent = item.type === "deposit" ? t("deposit") : t("withdrawal");

        const accCell = document.createElement("td");
        const matchedAcc = accounts.find(a => a.id === item.accountId);
        accCell.textContent = matchedAcc ? matchedAcc.name : (item.accountName || "-");

        const amountCell = document.createElement("td");
        amountCell.className = item.type === "deposit" ? "deposit" : "withdrawal";
        const prefix = item.type === "deposit" ? "+" : "-";
        amountCell.textContent = prefix + formatMoney(item.amount);

        const dateCell = document.createElement("td");
        dateCell.textContent = formatDate(item.date);

        const descCell = document.createElement("td");
        descCell.textContent = item.description || "-";

        const actionCell = document.createElement("td");
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-history-btn";
        deleteBtn.textContent = t("delete");
        deleteBtn.addEventListener("click", () => deleteHistoryItem(item.id));
        actionCell.appendChild(deleteBtn);

        row.append(typeCell, accCell, amountCell, dateCell, descCell, actionCell);
        historyListBody.appendChild(row);
    });
}

function deleteHistoryItem(historyId) {
    if (!confirm(t("confirmDeleteHistory"))) return;

    const history = loadStorageArray(STORAGE_KEYS.history);
    const target = history.find(item => item.id === historyId);
    if (!target) return;

    const accounts = loadAccounts();
    const acc = accounts.find(a => a.id === target.accountId);
    if (acc) {
        const amount = Number(target.amount) || 0;
        acc.balance = target.type === "deposit"
            ? (Number(acc.balance) || 0) - amount
            : (Number(acc.balance) || 0) + amount;
        saveAccounts(accounts);
    }

    const updatedHistory = history.filter(item => item.id !== historyId);
    saveStorageArray(STORAGE_KEYS.history, updatedHistory);

    renderWalletPage();
}

if (accountFilterSelect) {
    accountFilterSelect.addEventListener("change", renderWalletPage);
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

function renderNotifications(accounts) {
    if (!notificationList || !notificationBadge) return;

    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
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

    accounts.forEach(acc => {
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

function renderWalletPage() {
    const accounts = loadAccounts();
    const history = loadStorageArray(STORAGE_KEYS.history);

    updateTopbarProfile();
    renderNotifications(accounts);
    renderSummaryCards(accounts, history);
    populateOperationAccountSelect(accounts);
    renderAccountsGrid(accounts);
    renderHistoryTable(history, accounts);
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

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[currentLanguage][key] !== undefined) {
            el.placeholder = t(key);
        }
    });

    if (languageButton) {
        languageButton.textContent = currentLanguage === "fa" ? "EN" : "FA";
    }

    localStorage.setItem("finora-language", currentLanguage);
    localStorage.setItem("finora_language", currentLanguage);

    updateThemeButtonText();
    renderWalletPage();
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
    renderWalletPage();
});


/* =========================================
   12. INITIALIZE WALLET PAGE
========================================= */

function initWallet() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    if (operationDateInput && !operationDateInput.value) {
        operationDateInput.value = getTodayISO();
    }

    applyTheme(savedTheme);
    applyLanguage();
}

initWallet();