"use strict";

/* =========================================
   FINORA - SETTINGS MANAGEMENT
   Synced with Dashboard, Transactions, Wallet, Categories, Analysis & Reports
   Responsive | Mobile Drawer | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

// Forms & Inputs
const profileForm = document.getElementById("profile-settings-form");
const userNameInput = document.getElementById("setting-user-name");
const userEmailInput = document.getElementById("setting-user-email");
const userAvatarInput = document.getElementById("setting-user-avatar");

const preferencesForm = document.getElementById("preferences-settings-form");
const currencyDisplaySelect = document.getElementById("setting-currency-display");
const defaultTxTypeSelect = document.getElementById("setting-default-tx-type");
const monthlyLimitInput = document.getElementById("setting-monthly-limit");
const enableAlertsCheckbox = document.getElementById("setting-enable-alerts");

// Data Management
const exportBackupBtn = document.getElementById("export-backup-btn");
const importBackupInput = document.getElementById("import-backup-input");
const clearAllDataBtn = document.getElementById("clear-all-data-btn");
const toastEl = document.getElementById("settings-toast");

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
   3. STORAGE KEYS & DEFAULTS
========================================= */

const STORAGE_KEYS = {
    transactions: "finora_transactions",
    accounts: "finora_wallet_accounts",
    history: "finora_wallet_history",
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

let toastTimer = null;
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

        settingsDescription: "شخصی‌سازی پروفایل، نمایش مبالغ، هشدارها و مدیریت داده‌های برنامه",
        profileSettingsTitle: "پروفایل کاربری",
        profileSettingsDesc: "اطلاعات نمایشی شما در نوار بالای برنامه",
        userNameLabel: "نام نمایشی",
        userNamePlaceholder: "مثلاً محمد حسین",
        userEmailLabel: "ایمیل (اختیاری)",
        userAvatarLabel: "حرف یا نماد آواتار",
        saveChanges: "ذخیره تغییرات",

        preferencesTitle: "تنظیمات مالی و نمایش",
        preferencesDesc: "نحوه نمایش مبالغ، سقف هزینه ماهانه و پیش‌فرض‌های ثبت تراکنش",
        currencyDisplayLabel: "نحوه نمایش ارز",
        currencyDual: "ریال و تومان (هر دو)",
        currencyRial: "فقط ریال",
        currencyToman: "فقط تومان",
        defaultTxTypeLabel: "نوع پیش‌فرض تراکنش",
        expense: "هزینه",
        income: "درآمد",
        transfer: "انتقال بین حساب‌ها",
        monthlyLimitLabel: "سقف هزینه ماهانه (ریال)",
        enableAlertsLabel: "فعال بودن هشدارهای سقف هزینه و تراز منفی",
        savePreferences: "ذخیره تنظیمات",

        dataManagementTitle: "مدیریت داده‌ها و پشتیبان‌گیری",
        dataManagementDesc: "از اطلاعات خود فایل پشتیبان JSON بگیرید یا داده‌های ذخیره‌شده را مدیریت کنید.",
        backupTitle: "دریافت نسخه پشتیبان",
        backupDesc: "ذخیره تمام تراکنش‌ها، حساب‌ها، دسته‌بندی‌ها و تنظیمات در یک فایل JSON",
        exportBackup: "دانلود بکاپ",
        restoreTitle: "بازیابی نسخه پشتیبان",
        restoreDesc: "بارگذاری فایل بکاپ JSON برای بازگردانی اطلاعات",
        importBackup: "انتخاب فایل",
        clearAllTitle: "پاکسازی تمام داده‌ها",
        clearAllDesc: "حذف دائمی تمام تراکنش‌ها، تاریخچه و حساب‌های ذخیره‌شده در این مرورگر",
        clearAllData: "پاک کردن همه داده‌ها",

        profileSaved: "اطلاعات پروفایل با موفقیت ذخیره شد.",
        preferencesSaved: "تنظیمات مالی و نمایش با موفقیت ذخیره شد.",
        backupExported: "فایل پشتیبان با موفقیت دانلود شد.",
        backupRestored: "نسخه پشتیبان با موفقیت بازیابی شد.",
        backupInvalidError: "فایل انتخاب‌شده معتبر نیست. لطفاً یک فایل بکاپ JSON فینورا انتخاب کنید.",
        confirmClearAll: "آیا مطمئن هستید که می‌خواهید تمام تراکنش‌ها، حساب‌ها و تاریخچه را برای همیشه پاک کنید؟ این عمل قابل بازگشت نیست.",
        allDataCleared: "تمام داده‌های برنامه پاکسازی شد.",

        rial: "ریال",
        toman: "تومان",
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

        settingsDescription: "Customize your profile, currency display, alerts, and data backups",
        profileSettingsTitle: "User Profile",
        profileSettingsDesc: "Display information shown in the top navigation bar",
        userNameLabel: "Display Name",
        userNamePlaceholder: "e.g. Alex",
        userEmailLabel: "Email (Optional)",
        userAvatarLabel: "Avatar Initial / Symbol",
        saveChanges: "Save Changes",

        preferencesTitle: "Financial & Display Preferences",
        preferencesDesc: "Currency format, monthly spending limit, and default transaction type",
        currencyDisplayLabel: "Currency Display",
        currencyDual: "IRR & Toman (Both)",
        currencyRial: "IRR Only",
        currencyToman: "Toman Only",
        defaultTxTypeLabel: "Default Transaction Type",
        expense: "Expense",
        income: "Income",
        transfer: "Account Transfer",
        monthlyLimitLabel: "Monthly Expense Limit (IRR)",
        enableAlertsLabel: "Enable spending limit & deficit alerts",
        savePreferences: "Save Preferences",

        dataManagementTitle: "Data Management & Backup",
        dataManagementDesc: "Export a JSON backup of your data or manage stored browser records.",
        backupTitle: "Export Backup",
        backupDesc: "Save all transactions, accounts, categories, and settings as a JSON file",
        exportBackup: "Download Backup",
        restoreTitle: "Restore Backup",
        restoreDesc: "Upload a Finora JSON backup file to restore your data",
        importBackup: "Choose File",
        clearAllTitle: "Clear All Data",
        clearAllDesc: "Permanently delete all transactions, history, and accounts saved in this browser",
        clearAllData: "Clear All Data",

        profileSaved: "Profile details saved successfully.",
        preferencesSaved: "Financial and display preferences saved.",
        backupExported: "Backup file downloaded successfully.",
        backupRestored: "Backup restored successfully.",
        backupInvalidError: "Invalid backup file. Please select a valid Finora JSON backup.",
        confirmClearAll: "Are you sure you want to permanently delete all transactions, accounts, and history? This cannot be undone.",
        allDataCleared: "All application data has been cleared.",

        rial: "IRR",
        toman: "Toman",
        noNotifications: "No new notifications."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   5. STORAGE & UI HELPERS
========================================= */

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

function saveSettings(settings) {
    try {
        localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch (error) {
        console.error("Error saving settings:", error);
    }
}

function loadStorageArray(key) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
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

function showToast(message, isError = false) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.toggle("error", isError);
    toastEl.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.hidden = true;
    }, 3500);
}

function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}


/* =========================================
   6. POPULATE & SAVE SETTINGS
========================================= */

function populateSettingsForms() {
    const settings = loadSettings();

    if (userNameInput) userNameInput.value = settings.userName || "";
    if (userEmailInput) userEmailInput.value = settings.userEmail || "";
    if (userAvatarInput) userAvatarInput.value = settings.userAvatar || "U";

    if (currencyDisplaySelect) currencyDisplaySelect.value = settings.currencyDisplay || "dual";
    if (defaultTxTypeSelect) defaultTxTypeSelect.value = settings.defaultTxType || "expense";
    if (monthlyLimitInput) monthlyLimitInput.value = Number(settings.monthlyExpenseLimit) || "";
    if (enableAlertsCheckbox) enableAlertsCheckbox.checked = settings.enableAlerts !== false;
}

if (profileForm) {
    profileForm.addEventListener("submit", event => {
        event.preventDefault();
        const current = loadSettings();
        const name = userNameInput?.value.trim() || "";
        const email = userEmailInput?.value.trim() || "";
        const avatar = (userAvatarInput?.value.trim() || name.charAt(0) || "U").slice(0, 2);

        saveSettings({
            ...current,
            userName: name,
            userEmail: email,
            userAvatar: avatar
        });

        updateTopbarProfile();
        showToast(t("profileSaved"));
    });
}

if (preferencesForm) {
    preferencesForm.addEventListener("submit", event => {
        event.preventDefault();
        const current = loadSettings();

        saveSettings({
            ...current,
            currencyDisplay: currencyDisplaySelect?.value || "dual",
            defaultTxType: defaultTxTypeSelect?.value || "expense",
            monthlyExpenseLimit: Math.max(0, Math.round(Number(monthlyLimitInput?.value) || 0)),
            enableAlerts: Boolean(enableAlertsCheckbox?.checked)
        });

        renderNotifications();
        showToast(t("preferencesSaved"));
    });
}


/* =========================================
   7. BACKUP, RESTORE & CLEAR DATA
========================================= */

if (exportBackupBtn) {
    exportBackupBtn.addEventListener("click", () => {
        const backupData = {
            app: "Finora",
            version: 1,
            exportedAt: new Date().toISOString(),
            data: {
                transactions: loadStorageArray(STORAGE_KEYS.transactions),
                accounts: loadStorageArray(STORAGE_KEYS.accounts),
                history: loadStorageArray(STORAGE_KEYS.history),
                categories: loadStorageArray(STORAGE_KEYS.categories),
                settings: loadSettings()
            }
        };

        const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `finora-backup-${getTodayISO()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        showToast(t("backupExported"));
    });
}

if (importBackupInput) {
    importBackupInput.addEventListener("change", event => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result || ""));
                const payload = parsed?.data;

                if (!payload || typeof payload !== "object") {
                    throw new Error("Invalid format");
                }

                if (Array.isArray(payload.transactions)) {
                    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(payload.transactions));
                }
                if (Array.isArray(payload.accounts)) {
                    localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(payload.accounts));
                }
                if (Array.isArray(payload.history)) {
                    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(payload.history));
                }
                if (Array.isArray(payload.categories)) {
                    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(payload.categories));
                }
                if (payload.settings && typeof payload.settings === "object") {
                    saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
                }

                populateSettingsForms();
                updateTopbarProfile();
                renderNotifications();
                showToast(t("backupRestored"));
            } catch {
                showToast(t("backupInvalidError"), true);
            } finally {
                importBackupInput.value = "";
            }
        };
        reader.readAsText(file);
    });
}

if (clearAllDataBtn) {
    clearAllDataBtn.addEventListener("click", () => {
        if (!confirm(t("confirmClearAll"))) return;

        localStorage.removeItem(STORAGE_KEYS.transactions);
        localStorage.removeItem(STORAGE_KEYS.accounts);
        localStorage.removeItem(STORAGE_KEYS.history);
        localStorage.removeItem(STORAGE_KEYS.categories);
        localStorage.removeItem(STORAGE_KEYS.settings);

        populateSettingsForms();
        updateTopbarProfile();
        renderNotifications();
        showToast(t("allDataCleared"));
    });
}


/* =========================================
   8. TOPBAR PROFILE & NOTIFICATIONS
========================================= */

function updateTopbarProfile() {
    const settings = loadSettings();
    const displayName = settings.userName.trim() || t("user");
    const avatarChar = (settings.userAvatar.trim() || displayName.charAt(0) || "U").slice(0, 2);

    if (topbarUserName) topbarUserName.textContent = displayName;
    if (topbarUserAvatar) topbarUserAvatar.textContent = avatarChar;
}

function renderNotifications() {
    if (!notificationList || !notificationBadge) return;

    const allTransactions = loadStorageArray(STORAGE_KEYS.transactions);
    const walletAccounts = loadStorageArray(STORAGE_KEYS.accounts);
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
   9. LANGUAGE & THEME MANAGEMENT (Synced)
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
    updateTopbarProfile();
    renderNotifications();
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
    populateSettingsForms();
    updateTopbarProfile();
    renderNotifications();
});


/* =========================================
   10. INITIALIZE SETTINGS PAGE
========================================= */

function initSettings() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    applyTheme(savedTheme);
    populateSettingsForms();
    applyLanguage();
}

initSettings();