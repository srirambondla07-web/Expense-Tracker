let expenses = [];
let totalSpent = 0;
let selectedIndex = null;

const totalEl = document.getElementById("total");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expense-list");
const deleteBtn = document.querySelector(".delete-btn");

function addExpense() {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (name === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid expense name and amount.");
    return;
  }

  expenses.push({ name, amount, category });
  totalSpent += amount;

  nameInput.value = "";
  amountInput.value = "";
  selectedIndex = null;

  renderExpenses();
}

function renderExpenses() {
  expenseList.innerHTML = "";
  totalEl.textContent = totalSpent.toFixed(2).replace(/\.00$/, "");

  expenses.forEach((expense, index) => {
    const li = document.createElement("li");
    li.textContent = `${expense.name} (${expense.category}) - ₹${expense.amount}`;

    if (index === selectedIndex) {
      li.classList.add("selected");
    }

    
    li.addEventListener("click", () => {
      selectedIndex = selectedIndex === index ? null : index;
      renderExpenses();
    });

    expenseList.appendChild(li);
  });
}


deleteBtn.addEventListener("click", () => {
  if (expenses.length === 0) {
    alert("No expenses to delete!");
    return;
  }

  
  const indexToRemove = selectedIndex !== null ? selectedIndex : expenses.length - 1;
  const removed = expenses.splice(indexToRemove, 1)[0];

  totalSpent -= removed.amount;
  if (totalSpent < 0) totalSpent = 0;
  selectedIndex = null;

  renderExpenses();
});