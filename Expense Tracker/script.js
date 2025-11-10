const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

// a dummy transaction array
// const dummyTransactions = [
//   { id: 1, item: "Flower", amount: -20 },
//   { id: 2, item: "Salary", amount: 500 },
//   { id: 3, item: "Book", amount: -10 },
//   { id: 4, item: "Camera", amount: 140 },
//   { id: 5, item: "chocolate", amount: -20 },
// ];
// let transactions = dummyTransactions;

const localStorageTransactions = JSON.parse(
  localStorage.getItem("transactions")
);

let transactions =
  localStorage.getItem("transactions") !== null ? localStorageTransactions : [];

// Add transaction
function addTransaction(e) {
  e.preventDefault(); // stops form refresh
  if (text.value.trim() === "" || amount.value.trim() === "") {
    alert("Please add a text and amount");
  } else {
    const transaction = {
      id: generateId(),
      item: text.value,
      amount: +amount.value,
    };
    console.log(transaction);
    transactions.push(transaction);
    addTransactionDom(transaction);
    updateValues();
    uploadLocalStorage();

    text.value = "";
    amount.value = "";
  }
}

// Generate a random id
function generateId() {
  return Math.floor(Math.random() * 100000000);
}
// add transaction to dom list
function addTransactionDom(transaction) {
  //get sign
  const sign = transaction.amount < 0 ? "-" : "+";

  // create a li element like the one we commented out
  const item = document.createElement("li");

  // add class base on value plus/minus
  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  /*Cash <span>-£400</span><button class="delete-btn">x</button> 
  //redo the above now
  math.abs() removes the signs
  */
  item.innerHTML = `
    ${transaction.item}<span>${sign}${Math.abs(
    transaction.amount
  )}</span><button class="delete-btn" onclick='removeTransaction(${
    transaction.id
  })'>x</button>
  `;

  //append to the dom
  list.appendChild(item);
}

// update the balance, income and expense

function updateValues() {
  // this get the amount in each transaction
  const amounts = transactions.map((transaction) => transaction.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2); // 2 decimal places

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);
  balance.innerHTML = `£${total}`;
  money_minus.innerText = `£${expense}`;
  money_plus.innerText = `£${income}`;
}

// remove transaction by Id
function removeTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);
  uploadLocalStorage();
  init();
}

// update local storage transaction
function uploadLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// start app

function init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDom);
  updateValues();
}

init();

form.addEventListener("submit", addTransaction);
