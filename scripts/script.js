let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [
    "Food",
    "Transport",
    "Bills",
    "Shopping",
    "Health",
    "Salary",
    "Other"
];
let chart;

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const createCategoryBtn = document.getElementById("createCategoryBtn");
const downloadReportBtn = document.getElementById("downloadReportBtn");
const expenseList = document.getElementById("expenseList");
const balanceEl = document.getElementById("balance");
const incomeTotalEl = document.getElementById("incomeTotal");
const expenseTotalEl = document.getElementById("expenseTotal");
const addBtn = document.getElementById("addBtn");
const chartWrapper = document.getElementById("chartWrapper");
const { jsPDF } = window.jspdf;

addBtn.addEventListener("click", addExpense);
createCategoryBtn.addEventListener("click", createCategory);
downloadReportBtn.addEventListener("click", downloadMonthlyReport);

function normalizeCategory(value) {
    return value.trim().replace(/\s+/g, " ");
}

function getCategoryOptions() {
    return categories.slice().sort((a, b) => a.localeCompare(b));
}

function renderCategoryOptions(selectedValue = categoryInput.value) {
    const optionMarkup = getCategoryOptions()
        .map(category => `<option value="${category}">${category}</option>`)
        .join("");

    categoryInput.innerHTML = `
        <option value="">Category</option>
        ${optionMarkup}
    `;

    if ([...categoryInput.options].some(option => option.value === selectedValue)) {
        categoryInput.value = selectedValue;
    }
}

function renderCategories() {
    categoryList.innerHTML = "";

    getCategoryOptions().forEach(category => {
        const pill = document.createElement("span");
        pill.className = "category-pill";
        pill.textContent = category;
        categoryList.appendChild(pill);
    });
}

function saveCategories() {
    localStorage.setItem("categories", JSON.stringify(categories));
    renderCategoryOptions();
}

function createCategory() {
    const categoryName = prompt("Enter a new category name");

    if (categoryName === null) {
        return;
    }

    const cleanedCategory = normalizeCategory(categoryName);

    if (cleanedCategory === "") {
        alert("Please enter a category name");
        return;
    }

    const exists = categories.some(existing => existing.toLowerCase() === cleanedCategory.toLowerCase());

    if (!exists) {
        categories.push(cleanedCategory);
        saveCategories();
    }

    categoryInput.value = cleanedCategory;
}

function addExpense() {
    const title = titleInput.value.trim();
    const amount = amountInput.value;
    let category = categoryInput.value;

    if (title === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    if (category === "") {
        alert("Please choose a category");
        return;
    }

    expenses.push({
        id: Date.now(),
        title,
        amount: Number(amount),
        type: typeInput.value,
        category,
        timestamp: Date.now(),
        time: new Date().toLocaleString()
    });

    titleInput.value = "";
    amountInput.value = "";
    categoryInput.value = "";

    saveAndRender();
}

function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    saveAndRender();
}

function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `<td class="empty-state" colspan="6">No transactions yet. Add your first entry.</td>`;
        expenseList.appendChild(row);
        return;
    }

    expenses.forEach(e => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${e.title}</td>
            <td>₹${formatAmount(e.amount)}</td>
            <td>${e.category || "Other"}</td>
            <td class="${e.type}">${e.type}</td>
            <td>${e.time}</td>
            <td class="action-cell">
                <span class="delete-icon" onclick="deleteExpense(${e.id})" title="Delete">
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M6 6l1 14h10l1-14" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                    </svg>
                </span>
             </td>

        `;
        expenseList.appendChild(row);
    });
}

function calculateBalance() {
    let incomeTotal = 0;
    let expenseTotal = 0;

    expenses.forEach(e => {
        if (e.type === "income") {
            incomeTotal += e.amount;
        } else {
            expenseTotal += e.amount;
        }
    });

    const balance = incomeTotal - expenseTotal;

    balanceEl.textContent = formatAmount(balance);
    incomeTotalEl.textContent = formatAmount(incomeTotal);
    expenseTotalEl.textContent = formatAmount(expenseTotal);
}

function formatAmount(value) {
    return Number(value).toLocaleString("en-IN");
}

function getExpenseDate(expense) {
    const rawDate = expense.timestamp || expense.id || expense.time;
    const parsedDate = new Date(rawDate);
    return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

function getCurrentMonthExpenses() {
    const now = new Date();
    return expenses.filter(expense => {
        const expenseDate = getExpenseDate(expense);
        return expenseDate && expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear();
    });
}

function downloadMonthlyReport() {
    const monthlyExpenses = getCurrentMonthExpenses();
    const now = new Date();
    const monthLabel = now.toLocaleString("en-US", { month: "long", year: "numeric" });
    const monthlyIncome = monthlyExpenses
        .filter(expense => expense.type === "income")
        .reduce((sum, expense) => sum + expense.amount, 0);
    const monthlyExpense = monthlyExpenses
        .filter(expense => expense.type === "expense")
        .reduce((sum, expense) => sum + expense.amount, 0);
    const monthlyBalance = monthlyIncome - monthlyExpense;

    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("MoneyGP Monthly Expense Report", 14, 18);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Period: ${monthLabel}`, 14, 28);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 35);
    doc.text(`Income: ₹${formatAmount(monthlyIncome)}`, 14, 45);
    doc.text(`Expense: ₹${formatAmount(monthlyExpense)}`, 14, 52);
    doc.text(`Balance: ₹${formatAmount(monthlyBalance)}`, 14, 59);

    const bodyRows = monthlyExpenses.length > 0
        ? monthlyExpenses.map(expense => [
            expense.title,
            `₹${formatAmount(expense.amount)}`,
            expense.category || "Other",
            expense.type,
            expense.time
        ])
        : [["No transactions found for this month", "", "", "", ""]];

    doc.autoTable({
        startY: 68,
        head: [["Title", "Amount", "Category", "Type", "Time"]],
        body: bodyRows,
        theme: "plain",
        styles: {
            font: "helvetica",
            fontSize: 9,
            textColor: 35,
            lineColor: 210,
            lineWidth: 0.1,
            cellPadding: 3
        },
        headStyles: {
            fillColor: [32, 35, 42],
            textColor: 255,
            fontStyle: "bold"
        },
        alternateRowStyles: {
            fillColor: [246, 246, 246]
        }
    });

    doc.save(`moneygp-monthly-report-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}.pdf`);
}

function renderChart() {
    const incomeTotal = expenses
        .filter(e => e.type === "income")
        .reduce((s, e) => s + e.amount, 0);

    const expenseTotal = expenses
        .filter(e => e.type === "expense")
        .reduce((s, e) => s + e.amount, 0);

    if (incomeTotal === 0 && expenseTotal === 0) {
        chartWrapper.style.display = "none";
        return;
    }

    chartWrapper.style.display = "block";

    const ctx = document.getElementById("expenseChart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [incomeTotal, expenseTotal],
                backgroundColor: ["#8aa089", "#bf7373"]
            }]
        },
        options: {
            responsive: true,
            cutout: "65%",  
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        boxWidth: 12,
                        color: "#c6cbd2"
                    }
                }
            }
        }

    });
}

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
    calculateBalance();
    renderChart();
}

renderCategoryOptions();
renderExpenses();
calculateBalance();
renderChart();
