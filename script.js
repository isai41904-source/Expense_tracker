const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const error = document.getElementById("error");

// load from  storig data
let data = JSON.parse(localStorage.getItem("transactions")) || [];

// save data 
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(data));
}

// add
function addTransaction() {
    if (text.value.trim() === "" || amount.value === "") {
        error.innerText = "Enter details";
        return;
    }

    error.innerText = "";

    const item = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    data.push(item);
    saveData();   // save

    show(item);
    update();

    text.value = "";
    amount.value = "";
}

// show  
function show(item) {
    const li = document.createElement("li");

    li.classList.add(item.amount > 0 ? "plus" : "minus");

    li.innerHTML = `
        ${item.text}
        <span>Rs.${item.amount}</span>
        <button class="delete-btn" onclick="remove(${item.id})">Delete</button>
    `;

    list.appendChild(li);
}

// update 
function update() {
    const amounts = data.map(i => i.amount);

    const total = amounts.reduce((a, b) => a + b, 0);
    const inc = amounts.filter(i => i > 0).reduce((a, b) => a + b, 0);
    const exp = amounts.filter(i => i < 0).reduce((a, b) => a + b, 0);

    balance.innerText = "Rs." + total;
    income.innerText = "Rs." + inc;
    expense.innerText = "Rs." + Math.abs(exp);
}

// delete 
function remove(id) {
    data = data.filter(i => i.id !== id);

    saveData();   // save then delete
    reload();
    update();
}

// reload
function reload() {
    list.innerHTML = "";
    data.forEach(show);
}

// initial load 
reload();
update();