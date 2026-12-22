"use strict";

/* =========================================
   FINORA - CATEGORIES MANAGEMENT
   Synced with Dashboard, Transactions, Analysis & Settings
   Responsive | RTL/LTR | Dark/Light
========================================= */


/* =========================================
   1. DOM ELEMENTS
========================================= */

// Sidebar Categories Dropdown
const categoriesNavDropdown = document.getElementById("categories-nav-dropdown");
const categoriesNavToggle = document.getElementById("categories-nav-toggle");
const sidebarSubItems = document.querySelectorAll("#categories-nav-submenu .nav-subitem");

// Form Elements
const showCategoryFormBtn = document.getElementById("show-category-form");
const closeCategoryFormBtn = document.getElementById("close-category-form");
const categoryFormSection = document.getElementById("category-form-section");
const categoryFormTitleEl = document.getElementById("category-form-title");
const categoryForm = document.getElementById("category-form");

const categoryTypeSelect = document.getElementById("category-type");
const categoryNameFaInput = document.getElementById("category-name-fa");
const categoryNameEnInput = document.getElementById("category-name-en");
const categoryIconSelect = document.getElementById("category-icon");
const categoryColorSelect = document.getElementById("category-color");
const categoryDescInput = document.getElementById("category-description");

// Summary Cards
const totalCategoriesCountEl = document.getElementById("total-categories-count");
const categoriesBreakdownTextEl = document.getElementById("categories-breakdown-text");
const topExpenseAmountEl = document.getElementById("top-expense-category-amount");
const topExpenseNameEl = document.getElementById("top-expense-category-name");
const topIncomeAmountEl = document.getElementById("top-income-category-amount");
const topIncomeNameEl = document.getElementById("top-income-category-name");
const activeCategoriesCountEl = document.getElementById("active-categories-count");

// Toolbar (Tabs & Search)
const categoryTabs = document.querySelectorAll(".category-tab");
const categorySearchInput = document.getElementById("category-search");

// Category Groups & Lists
const expenseSectionEl = document.getElementById("expense-categories-section");
const expenseGroupCountEl = document.getElementById("expense-group-count");
const expenseListEl = document.getElementById("expense-categories-list");
const expenseEmptyStateEl = document.getElementById("expense-empty-state");

const incomeSectionEl = document.getElementById("income-categories-section");
const incomeGroupCountEl = document.getElementById("income-group-count");
const incomeListEl = document.getElementById("income-categories-list");
const incomeEmptyStateEl = document.getElementById("income-empty-state");

// Topbar Controls
const languageButton = document.getElementById("language-btn");
const themeButton = document.querySelector(".theme-btn");
const topbarUserAvatar = document.getElementById("topbar-user-avatar");
const topbarUserName = document.getElementById("topbar-user-name");

// Notifications Elements
const notificationWrapper = document.getElementById("notification-wrapper");
const notificationBtn = document.getElementById("notification-btn");
const notificationBadge = document.getElementById("notification-badge");
const notificationPanel = document.getElementById("notification-panel");
const notificationList = document.getElementById("notification-list");


/* =========================================
   2. STORAGE KEYS, DEFAULTS & STATE
========================================= */

const STORAGE_KEYS = {
    categories: "finora_categories",
    transactions: "finora_transactions",
    accounts: "finora_wallet_accounts",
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

const DEFAULT_CATEGORIES = [
    // Income Categories
    {
        id: "salary",
        type: "income",
        nameFa: "حقوق و دستمزد",
        nameEn: "Salary",
        icon: "↗",
        color: "#10B981",
        description: "حقوق ماهانه، پاداش و مزایای شغلی",
        isDefault: true
    },
    {
        id: "business",
        type: "income",
        nameFa: "درآمد کسب‌وکار",
        nameEn: "Business Income",
        icon: "◈",
        color: "#14B8A6",
        description: "درآمد حاصل از فروش کالا یا خدمات تجاری",
        isDefault: true
    },
    {
        id: "freelance",
        type: "income",
        nameFa: "پروژه و فریلنسری",
        nameEn: "Freelance Projects",
        icon: "✎",
        color: "#3B82F6",
        description: "درآمد پروژه‌های آزاد، مشاوره و طراحی",
        isDefault: true
    },
    {
        id: "investment",
        type: "income",
        nameFa: "سرمایه‌گذاری",
        nameEn: "Investment",
        icon: "★",
        color: "#A855F7",
        description: "سود سپرده بانکی، سهام، طلا و دارایی‌ها",
        isDefault: true
    },
    {
        id: "other-income",
        type: "income",
        nameFa: "سایر درآمدها",
        nameEn: "Other Income",
        icon: "◈",
        color: "#10B981",
        description: "هدیه، بازپرداخت و سایر منابع درآمدی",
        isDefault: true
    },

    // Expense Categories
    {
        id: "food",
        type: "expense",
        nameFa: "خوراک و مواد غذایی",
        nameEn: "Food & Groceries",
        icon: "▦",
        color: "#F59E0B",
        description: "خرید روزمره، سوپرمارکت، رستوران و کافه",
        isDefault: true
    },
    {
        id: "housing",
        type: "expense",
        nameFa: "مسکن و خانه",
        nameEn: "Housing",
        icon: "▣",
        color: "#3B82F6",
        description: "اجاره خانه، شارژ ساختمان و لوازم منزل",
        isDefault: true
    },
    {
        id: "transport",
        type: "expense",
        nameFa: "حمل‌ونقل",
        nameEn: "Transportation",
        icon: "⇄",
        color: "#14B8A6",
        description: "تاکسی، مترو، اتوبوس و سفرهای شهری",
        isDefault: true
    },
    {
        id: "vehicle",
        type: "expense",
        nameFa: "خودرو و موتورسیکلت",
        nameEn: "Vehicle & Motorcycle",
        icon: "⚙",
        color: "#A855F7",
        description: "سوخت، تعمیرات، بیمه و سرویس دوره‌ای",
        isDefault: true
    },
    {
        id: "shopping",
        type: "expense",
        nameFa: "خرید و پوشاک",
        nameEn: "Shopping & Clothing",
        icon: "▦",
        color: "#F87171",
        description: "لباس، کفش، لوازم شخصی و خریدهای غیرخوراکی",
        isDefault: true
    },
    {
        id: "health",
        type: "expense",
        nameFa: "سلامت و درمان",
        nameEn: "Health",
        icon: "✚",
        color: "#F87171",
        description: "ویزیت پزشک، دارو، آزمایشگاه و دندانپزشکی",
        isDefault: true
    },
    {
        id: "education",
        type: "expense",
        nameFa: "آموزش",
        nameEn: "Education",
        icon: "✎",
        color: "#3B82F6",
        description: "کتاب، دوره‌های آموزشی، شهریه و نرم‌افزار",
        isDefault: true
    },
    {
        id: "entertainment",
        type: "expense",
        nameFa: "تفریح و سرگرمی",
        nameEn: "Entertainment",
        icon: "★",
        color: "#A855F7",
        description: "سینما، سفر، ورزش و سرگرمی‌های فردی",
        isDefault: true
    },
    {
        id: "bills",
        type: "expense",
        nameFa: "قبوض و ارتباطات",
        nameEn: "Bills & Communication",
        icon: "▤",
        color: "#F59E0B",
        description: "برق، آب، گاز، اینترنت و شارژ تلفن همراه",
        isDefault: true
    },
    {
        id: "other-expense",
        type: "expense",
        nameFa: "سایر هزینه‌ها",
        nameEn: "Other Expenses",
        icon: "◈",
        color: "#F87171",
        description: "هزینه‌های متفرقه و پیش‌بینی‌نشده",
        isDefault: true
    }
];

let activeTab = getInitialTabFromUrl();
let editingCategoryId = null;
let currentLanguage =
    localStorage.getItem("finora-language") ||
    localStorage.getItem("finora_language") ||
    "fa";


/* =========================================
   3. TRANSLATIONS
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

        categoriesDescription: "سازمان‌دهی و مدیریت دسته‌های درآمد و هزینه",
        manageCategories: "مدیریت دسته‌بندی‌ها",
        manageCategoriesDescription: "دسته‌های دلخواه خود را برای تفکیک دقیق درآمدها و هزینه‌ها ایجاد و مدیریت کنید.",
        addCategory: "افزودن دسته‌بندی جدید",

        totalCategoriesCount: "تعداد کل دسته‌ها",
        categoriesBreakdownDefault: "شامل دسته‌های درآمد و هزینه",
        topExpenseCategory: "پرمصرف‌ترین دسته هزینه",
        topIncomeCategory: "بیشترین منبع درآمد",
        activeCategoriesCount: "دسته‌های دارای تراکنش",
        activeCategoriesDesc: "دسته‌های فعال در ثبت تراکنش‌ها",

        newCategory: "افزودن دسته‌بندی جدید",
        editCategoryTitle: "ویرایش دسته‌بندی",
        newCategoryDescription: "عنوان، نوع و مشخصات ظاهری دسته‌بندی را وارد کنید.",
        categoryType: "نوع دسته‌بندی",
        expense: "هزینه",
        income: "درآمد",
        categoryNameFa: "نام فارسی دسته",
        categoryNameFaPlaceholder: "مثلاً کافه و رستوران",
        categoryNameEn: "نام انگلیسی دسته",
        categoryNameEnPlaceholder: "e.g. Cafe & Restaurant",
        categoryIcon: "آیکون دسته‌بندی",
        categoryColor: "رنگ شاخص",
        colorEmerald: "سبز زمردی",
        colorBlue: "آبی",
        colorAmber: "نارنجی / کهربایی",
        colorRed: "قرمز مرجانی",
        colorPurple: "بنفش",
        colorTeal: "فیروزه‌ای",
        description: "توضیحات",
        categoryDescPlaceholder: "توضیحات کوتاه درباره موارد این دسته‌بندی...",
        saveCategory: "ذخیره دسته‌بندی",
        updateCategory: "ذخیره تغییرات",
        clearForm: "پاک کردن فرم",

        allCategories: "همه دسته‌بندی‌ها",
        expenseCategories: "دسته‌های هزینه",
        incomeCategories: "دسته‌های درآمد",
        searchCategoryPlaceholder: "جست‌وجو در نام دسته‌بندی...",

        expenseCategoriesDesc: "فهرست دسته‌بندی‌های ثبت‌شده برای مخارج و پرداخت‌ها",
        incomeCategoriesDesc: "فهرست دسته‌بندی‌های ثبت‌شده برای منابع درآمدی",
        noExpenseCategories: "دسته‌بندی هزینه‌ای یافت نشد.",
        noIncomeCategories: "دسته‌بندی درآمدی یافت نشد.",
        addCategoryHint: "می‌توانید دسته‌بندی جدیدی اضافه کنید.",

        defaultBadge: "پیش‌فرض",
        customBadge: "سفارشی",
        categoryUnit: "دسته",
        txUnit: "تراکنش",
        noDescription: "بدون توضیحات",
        edit: "ویرایش",
        delete: "حذف",
        rial: "ریال",
        toman: "تومان",
        cannotDeleteDefault: "دسته‌بندی‌های پیش‌فرض سیستم قابل حذف نیستند، اما می‌توانید آن‌ها را ویرایش کنید.",
        confirmDeleteCategory: "آیا از حذف این دسته‌بندی سفارشی مطمئن هستید؟",
        confirmDeleteUsedCategory: "این دسته‌بندی در چندین تراکنش استفاده شده است. آیا از حذف آن مطمئن هستید؟",
        duplicateCategoryError: "دسته‌بندی دیگری با همین نام و نوع از قبل وجود دارد.",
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

        categoriesDescription: "Organize and manage your income and expense categories",
        manageCategories: "Manage Categories",
        manageCategoriesDescription: "Create and customize categories to accurately classify your income and expenses.",
        addCategory: "Add New Category",

        totalCategoriesCount: "Total Categories",
        categoriesBreakdownDefault: "Includes income and expense categories",
        topExpenseCategory: "Top Expense Category",
        topIncomeCategory: "Top Income Source",
        activeCategoriesCount: "Active Categories",
        activeCategoriesDesc: "Categories with recorded transactions",

        newCategory: "Add New Category",
        editCategoryTitle: "Edit Category",
        newCategoryDescription: "Enter the title, type, and visual style for the category.",
        categoryType: "Category Type",
        expense: "Expense",
        income: "Income",
        categoryNameFa: "Persian Title",
        categoryNameFaPlaceholder: "e.g. کافه و رستوران",
        categoryNameEn: "English Title",
        categoryNameEnPlaceholder: "e.g. Cafe & Restaurant",
        categoryIcon: "Category Icon",
        categoryColor: "Accent Color",
        colorEmerald: "Emerald Green",
        colorBlue: "Blue",
        colorAmber: "Amber / Orange",
        colorRed: "Coral Red",
        colorPurple: "Purple",
        colorTeal: "Teal",
        description: "Description",
        categoryDescPlaceholder: "Short description for items in this category...",
        saveCategory: "Save Category",
        updateCategory: "Update Category",
        clearForm: "Clear Form",

        allCategories: "All Categories",
        expenseCategories: "Expense Categories",
        incomeCategories: "Income Categories",
        searchCategoryPlaceholder: "Search category name...",

        expenseCategoriesDesc: "List of categories registered for expenses and payments",
        incomeCategoriesDesc: "List of categories registered for income sources",
        noExpenseCategories: "No expense categories found.",
        noIncomeCategories: "No income categories found.",
        addCategoryHint: "You can add a new category using the button above.",

        defaultBadge: "Default",
        customBadge: "Custom",
        categoryUnit: "categories",
        txUnit: "transactions",
        noDescription: "No description",
        edit: "Edit",
        delete: "Delete",
        rial: "IRR",
        toman: "Toman",
        cannotDeleteDefault: "Default system categories cannot be deleted, though you can edit them.",
        confirmDeleteCategory: "Are you sure you want to delete this custom category?",
        confirmDeleteUsedCategory: "This category is used in existing transactions. Are you sure you want to delete it?",
        duplicateCategoryError: "Another category with the same name and type already exists.",
        noNotifications: "No new notifications."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || key;
}


/* =========================================
   4. STORAGE & FORMAT HELPERS
========================================= */

function loadCategories() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.categories);
        if (raw === null) {
            saveCategories(DEFAULT_CATEGORIES);
            return [...DEFAULT_CATEGORIES];
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) {
            saveCategories(DEFAULT_CATEGORIES);
            return [...DEFAULT_CATEGORIES];
        }
        return parsed;
    } catch (error) {
        console.error("Error loading categories:", error);
        return [...DEFAULT_CATEGORIES];
    }
}

function saveCategories(categories) {
    try {
        localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
    } catch (error) {
        console.error("Error saving categories:", error);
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

function getInitialTabFromUrl() {
    try {
        const params = new URLSearchParams(window.location.search);
        const tab = params.get("tab");
        if (tab === "expense" || tab === "income" || tab === "all") {
            return tab;
        }
    } catch {
        // Fallback to all
    }
    return "all";
}

function hexToRgba(hex, alpha) {
    const clean = String(hex || "#10B981").replace("#", "");
    if (clean.length !== 6) return `rgba(16, 185, 129, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}


/* =========================================
   5. SIDEBAR DROPDOWN & TAB NAVIGATION
========================================= */

if (categoriesNavToggle && categoriesNavDropdown) {
    categoriesNavToggle.addEventListener("click", () => {
        const isOpen = categoriesNavDropdown.classList.toggle("open");
        categoriesNavToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

function setActiveTab(tabName, updateUrl = true) {
    activeTab = tabName === "expense" || tabName === "income" ? tabName : "all";

    categoryTabs.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === activeTab);
    });

    sidebarSubItems.forEach(link => {
        link.classList.toggle("active", link.dataset.categoryTab === activeTab);
    });

    if (updateUrl) {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("tab", activeTab);
            window.history.replaceState({}, "", url);
        } catch {
            // Ignore history errors
        }
    }

    renderCategoriesPage();
}

categoryTabs.forEach(btn => {
    btn.addEventListener("click", () => {
        setActiveTab(btn.dataset.tab || "all", true);
    });
});

sidebarSubItems.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        setActiveTab(link.dataset.categoryTab || "all", true);
    });
});

if (categorySearchInput) {
    categorySearchInput.addEventListener("input", renderCategoriesPage);
}


/* =========================================
   6. ADD / EDIT CATEGORY FORM
========================================= */

function openCategoryForm(editCat = null) {
    if (!categoryFormSection || !categoryForm) return;

    const submitBtn = categoryForm.querySelector(".submit-category-btn");

    if (editCat) {
        editingCategoryId = editCat.id;
        if (categoryFormTitleEl) categoryFormTitleEl.textContent = t("editCategoryTitle");
        if (submitBtn) submitBtn.textContent = t("updateCategory");

        if (categoryTypeSelect) {
            categoryTypeSelect.value = editCat.type || "expense";
            categoryTypeSelect.disabled = Boolean(editCat.isDefault);
        }
        if (categoryNameFaInput) categoryNameFaInput.value = editCat.nameFa || "";
        if (categoryNameEnInput) categoryNameEnInput.value = editCat.nameEn || "";
        if (categoryIconSelect) categoryIconSelect.value = editCat.icon || "◈";
        if (categoryColorSelect) categoryColorSelect.value = editCat.color || "#10B981";
        if (categoryDescInput) categoryDescInput.value = editCat.description || "";
    } else {
        editingCategoryId = null;
        categoryForm.reset();
        if (categoryFormTitleEl) categoryFormTitleEl.textContent = t("newCategory");
        if (submitBtn) submitBtn.textContent = t("saveCategory");
        if (categoryTypeSelect) {
            categoryTypeSelect.disabled = false;
            categoryTypeSelect.value = activeTab === "income" ? "income" : "expense";
        }
    }

    categoryFormSection.hidden = false;
    categoryFormSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeCategoryForm() {
    if (!categoryFormSection) return;
    editingCategoryId = null;
    if (categoryTypeSelect) categoryTypeSelect.disabled = false;
    categoryFormSection.hidden = true;
}

if (showCategoryFormBtn) {
    showCategoryFormBtn.addEventListener("click", () => openCategoryForm(null));
}

if (closeCategoryFormBtn) {
    closeCategoryFormBtn.addEventListener("click", closeCategoryForm);
}

if (categoryForm) {
    categoryForm.addEventListener("submit", event => {
        event.preventDefault();

        const type = categoryTypeSelect?.value || "expense";
        const nameFa = categoryNameFaInput?.value.trim() || "";
        const nameEn = categoryNameEnInput?.value.trim() || "";
        const icon = categoryIconSelect?.value || "◈";
        const color = categoryColorSelect?.value || "#10B981";
        const description = categoryDescInput?.value.trim() || "";

        if (!nameFa || !nameEn) return;

        const categories = loadCategories();

        const isDuplicate = categories.some(
            cat =>
                cat.id !== editingCategoryId &&
                cat.type === type &&
                (cat.nameFa.toLowerCase() === nameFa.toLowerCase() ||
                    cat.nameEn.toLowerCase() === nameEn.toLowerCase())
        );

        if (isDuplicate) {
            alert(t("duplicateCategoryError"));
            return;
        }

        if (editingCategoryId) {
            const index = categories.findIndex(cat => cat.id === editingCategoryId);
            if (index !== -1) {
                categories[index] = {
                    ...categories[index],
                    type: categories[index].isDefault ? categories[index].type : type,
                    nameFa,
                    nameEn,
                    icon,
                    color,
                    description
                };
            }
        } else {
            categories.push({
                id: `cat_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                type,
                nameFa,
                nameEn,
                icon,
                color,
                description,
                isDefault: false
            });
        }

        saveCategories(categories);
        closeCategoryForm();
        renderCategoriesPage();
    });
}


/* =========================================
   7. STATS CALCULATION & RENDERING
========================================= */

function computeCategoryStats(categories, transactions) {
    const statsMap = new Map();

    categories.forEach(cat => {
        statsMap.set(cat.id, { count: 0, totalAmount: 0 });
    });

    transactions.forEach(tx => {
        if (tx.type !== "income" && tx.type !== "expense") return;
        const catKey = String(tx.category || "").trim();
        if (!catKey) return;

        let matched = categories.find(c => c.id === catKey);
        if (!matched) {
            const lower = catKey.toLowerCase();
            matched = categories.find(
                c =>
                    c.nameFa.toLowerCase() === lower ||
                    c.nameEn.toLowerCase() === lower
            );
        }

        if (matched && statsMap.has(matched.id)) {
            const entry = statsMap.get(matched.id);
            entry.count += 1;
            entry.totalAmount += Number(tx.amount) || 0;
        }
    });

    return statsMap;
}

function renderSummaryCards(categories, statsMap) {
    const expenseCats = categories.filter(c => c.type === "expense");
    const incomeCats = categories.filter(c => c.type === "income");

    if (totalCategoriesCountEl) {
        totalCategoriesCountEl.textContent = formatNumber(categories.length);
    }

    if (categoriesBreakdownTextEl) {
        categoriesBreakdownTextEl.textContent =
            currentLanguage === "fa"
                ? `${formatNumber(expenseCats.length)} دسته هزینه و ${formatNumber(incomeCats.length)} دسته درآمد`
                : `${formatNumber(expenseCats.length)} expense & ${formatNumber(incomeCats.length)} income categories`;
    }

    let topExpense = null;
    expenseCats.forEach(cat => {
        const stat = statsMap.get(cat.id) || { totalAmount: 0 };
        if (stat.totalAmount > 0 && (!topExpense || stat.totalAmount > topExpense.amount)) {
            topExpense = {
                name: currentLanguage === "fa" ? cat.nameFa : cat.nameEn,
                amount: stat.totalAmount
            };
        }
    });

    if (topExpenseAmountEl) {
        topExpenseAmountEl.textContent = formatMoney(topExpense ? topExpense.amount : 0);
    }
    if (topExpenseNameEl) {
        topExpenseNameEl.textContent = topExpense ? topExpense.name : "---";
    }

    let topIncome = null;
    incomeCats.forEach(cat => {
        const stat = statsMap.get(cat.id) || { totalAmount: 0 };
        if (stat.totalAmount > 0 && (!topIncome || stat.totalAmount > topIncome.amount)) {
            topIncome = {
                name: currentLanguage === "fa" ? cat.nameFa : cat.nameEn,
                amount: stat.totalAmount
            };
        }
    });

    if (topIncomeAmountEl) {
        topIncomeAmountEl.textContent = formatMoney(topIncome ? topIncome.amount : 0);
    }
    if (topIncomeNameEl) {
        topIncomeNameEl.textContent = topIncome ? topIncome.name : "---";
    }

    let activeCount = 0;
    statsMap.forEach(stat => {
        if (stat.count > 0) activeCount += 1;
    });

    if (activeCategoriesCountEl) {
        activeCategoriesCountEl.textContent = formatNumber(activeCount);
    }
}

function createCategoryCard(cat, stat) {
    const card = document.createElement("article");
    card.className = "category-card";

    // Top Row: Identity + Default/Custom Badge
    const topRow = document.createElement("div");
    topRow.className = "category-card-top";

    const identity = document.createElement("div");
    identity.className = "category-identity";

    const iconBox = document.createElement("div");
    iconBox.className = "category-icon-box";
    iconBox.style.background = hexToRgba(cat.color, 0.16);
    iconBox.style.color = cat.color || "var(--primary)";
    iconBox.textContent = cat.icon || "◈";

    const titles = document.createElement("div");
    titles.className = "category-titles";

    const mainTitle = document.createElement("h4");
    mainTitle.textContent = currentLanguage === "fa" ? cat.nameFa : cat.nameEn;

    const subTitle = document.createElement("span");
    subTitle.textContent = currentLanguage === "fa" ? cat.nameEn : cat.nameFa;

    titles.append(mainTitle, subTitle);
    identity.append(iconBox, titles);

    const badge = document.createElement("span");
    badge.className = `category-badge ${cat.isDefault ? "default" : "custom"}`;
    badge.textContent = cat.isDefault ? t("defaultBadge") : t("customBadge");

    topRow.append(identity, badge);

    // Description
    const desc = document.createElement("p");
    desc.className = "category-desc";
    desc.textContent = cat.description || t("noDescription");

    // Usage Stats
    const statsBox = document.createElement("div");
    statsBox.className = "category-stats";

    const countSpan = document.createElement("span");
    countSpan.textContent = `${formatNumber(stat.count)} ${t("txUnit")}`;

    const totalStrong = document.createElement("strong");
    totalStrong.style.color = cat.type === "income" ? "var(--income)" : "var(--expense)";
    totalStrong.textContent = formatMoney(stat.totalAmount);

    statsBox.append(countSpan, totalStrong);

    // Actions
    const actionsRow = document.createElement("div");
    actionsRow.className = "category-card-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "cat-action-btn edit";
    editBtn.textContent = t("edit");
    editBtn.addEventListener("click", () => openCategoryForm(cat));

    actionsRow.appendChild(editBtn);

    if (!cat.isDefault) {
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "cat-action-btn delete";
        deleteBtn.textContent = t("delete");
        deleteBtn.addEventListener("click", () => deleteCategory(cat, stat.count));
        actionsRow.appendChild(deleteBtn);
    }

    card.append(topRow, desc, statsBox, actionsRow);
    return card;
}

function deleteCategory(cat, txCount) {
    if (cat.isDefault) {
        alert(t("cannotDeleteDefault"));
        return;
    }

    const confirmMsg = txCount > 0
        ? t("confirmDeleteUsedCategory")
        : t("confirmDeleteCategory");

    if (!confirm(confirmMsg)) return;

    const updated = loadCategories().filter(c => c.id !== cat.id);
    saveCategories(updated);

    if (editingCategoryId === cat.id) {
        closeCategoryForm();
    }

    renderCategoriesPage();
}

function renderCategoryGroup(items, listEl, emptyEl, countEl, statsMap) {
    if (!listEl) return;
    listEl.replaceChildren();

    if (countEl) {
        countEl.textContent = `${formatNumber(items.length)} ${t("categoryUnit")}`;
    }

    if (items.length === 0) {
        if (emptyEl) emptyEl.hidden = false;
        return;
    }

    if (emptyEl) emptyEl.hidden = true;

    items.forEach(cat => {
        const stat = statsMap.get(cat.id) || { count: 0, totalAmount: 0 };
        listEl.appendChild(createCategoryCard(cat, stat));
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

function renderNotifications(allTransactions) {
    if (!notificationList || !notificationBadge) return;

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
   9. MAIN RENDER PIPELINE
========================================= */

function renderCategoriesPage() {
    const categories = loadCategories();
    const transactions = loadStorageArray(STORAGE_KEYS.transactions);
    const statsMap = computeCategoryStats(categories, transactions);

    updateTopbarProfile();
    renderNotifications(transactions);
    renderSummaryCards(categories, statsMap);

    const query = (categorySearchInput?.value || "").trim().toLowerCase();
    const matchesSearch = cat => {
        if (!query) return true;
        return (
            String(cat.nameFa || "").toLowerCase().includes(query) ||
            String(cat.nameEn || "").toLowerCase().includes(query) ||
            String(cat.description || "").toLowerCase().includes(query)
        );
    };

    const expenseCategories = categories.filter(c => c.type === "expense" && matchesSearch(c));
    const incomeCategories = categories.filter(c => c.type === "income" && matchesSearch(c));

    if (expenseSectionEl) {
        expenseSectionEl.hidden = activeTab === "income";
    }
    if (incomeSectionEl) {
        incomeSectionEl.hidden = activeTab === "expense";
    }

    renderCategoryGroup(
        expenseCategories,
        expenseListEl,
        expenseEmptyStateEl,
        expenseGroupCountEl,
        statsMap
    );

    renderCategoryGroup(
        incomeCategories,
        incomeListEl,
        incomeEmptyStateEl,
        incomeGroupCountEl,
        statsMap
    );
}


/* =========================================
   10. LANGUAGE & THEME MANAGEMENT (Synced)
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
    renderCategoriesPage();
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
    renderCategoriesPage();
});


/* =========================================
   11. INITIALIZE CATEGORIES PAGE
========================================= */

function initCategories() {
    const savedTheme =
        localStorage.getItem("finora-theme") ||
        localStorage.getItem("finora_theme") ||
        "dark";

    applyTheme(savedTheme);
    setActiveTab(activeTab, false);
    applyLanguage();
}

initCategories();