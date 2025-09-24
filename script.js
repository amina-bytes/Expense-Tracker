let paycheck = 0;
let spent = 0;
let expenses = {}; // {category: amount}
let monthlySpending = Array(12).fill(0); // Jan–Dec

// Elements
const paycheckInput = document.getElementById("paycheck");
const setPaycheckBtn = document.getElementById("setPaycheckBtn");
const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpenseBtn");

const spentAmount = document.getElementById("spentAmount");
const remainingAmount = document.getElementById("remainingAmount");
const savingsAmount = document.getElementById("savingsAmount");
const expenseList = document.getElementById("expenseList");

// Charts
const ctxPie = document.getElementById("expensePie").getContext("2d");
const ctxLine = document.getElementById("monthlyLine").getContext("2d");

let pieChart = new Chart(ctxPie, {
  type: "pie",
  data: {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa", "#f472b6"]
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { labels: { color: "white" } } }
  }
});

let lineChart = new Chart(ctxLine, {
  type: "line",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [{
      label: "Monthly Spending",
      data: monthlySpending,
      borderColor: "#f87171",
      backgroundColor: "#f87171",
      fill: false,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    scales: {
      x: { ticks: { color: "white" } },
      y: { ticks: { color: "white" } }
    }
  }
});

// Update Financial Overview
function updateOverview() {
  let remaining = paycheck - spent;
  let savings = remaining > 0 ? remaining : 0;

  spentAmount.innerText = `₹${spent.toFixed(2)}`;
  remainingAmount.innerText = `₹${remaining.toFixed(2)}`;
  savingsAmount.innerText = `₹${savings.toFixed(2)}`;
}

// Update Pie Chart
function updatePieChart() {
  pieChart.data.labels = Object.keys(expenses);
  pieChart.data.datasets[0].data = Object.values(expenses);
  pieChart.update();
}

// Update Line Chart
function updateLineChart(amount) {
  let month = new Date().getMonth();
  monthlySpending[month] += amount;
  lineChart.data.datasets[0].data = monthlySpending;
  lineChart.update();
}

// Set Paycheck
setPaycheckBtn.addEventListener("click", () => {
  const value = parseFloat(paycheckInput.value);
  if (!isNaN(value) && value > 0) {
    paycheck = value;
    updateOverview();
    paycheckInput.value = "";
  } else {
    alert("Please enter a valid paycheck amount.");
  }
});

// Add Expense
addExpenseBtn.addEventListener("click", () => {
  const name = expenseNameInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);

  if (name && !isNaN(amount) && amount > 0) {
    spent += amount;
    expenses[name] = (expenses[name] || 0) + amount;

    // Add to expense list
    const li = document.createElement("li");
    li.textContent = `${name} - ₹${amount.toFixed(2)}`;
    expenseList.appendChild(li);

    updateOverview();
    updatePieChart();
    updateLineChart(amount);

    // Clear inputs
    expenseNameInput.value = "";
    expenseAmountInput.value = "";
  } else {
    alert("Please enter a valid expense name and amount.");
  }
});

// Dark Mode Toggle
const darkToggle = document.getElementById("darkModeToggle");
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("bg-gray-100");
  document.body.classList.toggle("text-gray-900");
  document.body.classList.toggle("bg-gray-900");
  document.body.classList.toggle("text-white");
});