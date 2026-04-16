let salary = 0;
let expenses = [];
let expenseChart = null;

const salaryInput = document.getElementById("salaryInput");
const saveSalaryBtn = document.getElementById("saveSalaryBtn");

const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpenseBtn");

const totalSalaryDisplay = document.getElementById("totalSalary");
const totalExpensesDisplay = document.getElementById("totalExpenses");
const remainingBalanceDisplay = document.getElementById("remainingBalance");

const expenseList = document.getElementById("expenseList");
const expenseChartCanvas = document.getElementById("expenseChart");

window.addEventListener("DOMContentLoaded", loadData);

saveSalaryBtn.addEventListener("click", saveSalary);
addExpenseBtn.addEventListener("click", addExpense);

function saveSalary() {
  const enteredSalary = Number(salaryInput.value);

  if (
    salaryInput.value.trim() === "" ||
    isNaN(enteredSalary) ||
    enteredSalary <= 0
  ) {
    alert("Please enter a valid salary.");
    return;
  }

  // Reset previous salary to 0 first
  salary = 0;
  totalSalaryDisplay.textContent = "₹0.00";
  remainingBalanceDisplay.textContent = "₹0.00";

  // Now store new salary
  salary = enteredSalary;
  salaryInput.value = "";

  saveToLocalStorage();
  updateUI();
}

function addExpense() {
  const expenseName = expenseNameInput.value.trim();
  const expenseAmount = Number(expenseAmountInput.value);

  if (expenseName === "") {
    alert("Expense name cannot be empty.");
    return;
  }

  if (
    expenseAmountInput.value.trim() === "" ||
    isNaN(expenseAmount) ||
    expenseAmount <= 0
  ) {
    alert("Please enter a valid expense amount.");
    return;
  }

  const expense = {
    id: Date.now(),
    name: expenseName,
    amount: expenseAmount,
  };

  expenses.push(expense);

  expenseNameInput.value = "";
  expenseAmountInput.value = "";

  saveToLocalStorage();
  updateUI();
}

function updateUI() {
  const totalExpenses = calculateTotalExpenses();
  const remainingBalance = salary - totalExpenses;

  totalSalaryDisplay.textContent = `₹${salary.toFixed(2)}`;
  totalExpensesDisplay.textContent = `₹${totalExpenses.toFixed(2)}`;
  remainingBalanceDisplay.textContent = `₹${remainingBalance.toFixed(2)}`;

  renderExpenses();
  updateChart(totalExpenses, remainingBalance);
}

function calculateTotalExpenses() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  return total;
}

function renderExpenses() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    const li = document.createElement("li");
    li.classList.add("empty-message");
    li.textContent = "No expenses added yet.";
    expenseList.appendChild(li);
    return;
  }

  for (let i = 0; i < expenses.length; i++) {
    const li = document.createElement("li");
    li.classList.add("expense-row");

    const expenseInfo = document.createElement("span");
    expenseInfo.classList.add("expense-info");
    expenseInfo.textContent = `${expenses[i].name} - ₹${expenses[
      i
    ].amount.toFixed(2)}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerHTML = "🗑️";

    deleteBtn.addEventListener("click", function () {
      deleteExpense(expenses[i].id);
    });

    li.appendChild(expenseInfo);
    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  }
}

function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });

  saveToLocalStorage();
  updateUI();
}

function saveToLocalStorage() {
  localStorage.setItem("salary", JSON.stringify(salary));
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadData() {
  const savedSalary = localStorage.getItem("salary");
  const savedExpenses = localStorage.getItem("expenses");

  if (savedSalary !== null) {
    salary = JSON.parse(savedSalary);
  }

  if (savedExpenses !== null) {
    expenses = JSON.parse(savedExpenses);
  }

  updateUI();
}

function updateChart(totalExpenses, remainingBalance) {
  if (expenseChart) {
    expenseChart.destroy();
  }

  const safeRemainingBalance = remainingBalance < 0 ? 0 : remainingBalance;

  expenseChart = new Chart(expenseChartCanvas, {
    type: "pie",
    data: {
      labels: ["Total Expenses", "Remaining Balance"],
      datasets: [
        {
          data: [totalExpenses, safeRemainingBalance],
          backgroundColor: ["#f97316", "#14b8a6"],
          borderColor: ["#ffffff", "#ffffff"],
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });
}
