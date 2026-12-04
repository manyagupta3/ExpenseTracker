const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("in-amount");
const expenseAmountEl = document.getElementById("ex-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

updateTransactionList();
updateSummary();

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(e) {
  e.preventDefault();
  const description = descriptionEl.value.trim();
  const amount = Number(amountEl.value);

  if (!description || !Number.isFinite(amount) || amount === 0) return;

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();

  transactionFormEl.reset();
}

function updateTransactionList() {
  transactionListEl.innerHTML = "";
  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionListEl.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");

  const description = document.createElement("span");
  description.textContent = transaction.description;

  const details = document.createElement("span");
  details.textContent = `${transaction.amount} `;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-bin";
  deleteButton.type = "button";
  deleteButton.textContent = "x";
  deleteButton.setAttribute("aria-label", `Delete ${transaction.description}`);
  deleteButton.addEventListener("click", () =>
    removeTransaction(transaction.id),
  );
  details.appendChild(deleteButton);

  li.append(description, details);

  return li;
}

function removeTransaction(id) {
  transactions = transactions.filter((transactions) => transactions.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateTransactionList();
}

function updateSummary() {
  const income = transactions.filter((transactions) => transactions.amount > 0);
  const totalIncome = income.reduce(
    (acc, transactions) => acc + transactions.amount,
    0,
  );

  const expenses = transactions.filter(
    (transactions) => transactions.amount < 0,
  );
  const totalExpenses = expenses.reduce(
    (acc, transactions) => acc + transactions.amount,
    0,
  );

  const balance = transactions.reduce(
    (acc, transactions) => acc + transactions.amount,
    0,
  );

  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(totalIncome);
  expenseAmountEl.textContent = formatCurrency(Math.abs(totalExpenses));
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
}
