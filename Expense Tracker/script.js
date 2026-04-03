let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!desc || !amount) {
        alert("Fill all fields");
        return;
    }

    expenses.push({ desc, amount, category });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    display();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    display();
}

function display() {
    const list = document.getElementById("list");
    const totalEl = document.getElementById("total");
    const filter = document.getElementById("filter").value;

    list.innerHTML = "";
    let total = 0;

    expenses.forEach((e, i) => {
        if (filter !== "All" && e.category !== filter) return;

        total += e.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${e.desc} (${e.category}) - ₹${e.amount}
            <button class="delete-btn" onclick="deleteExpense(${i})">X</button>
        `;

        list.appendChild(li);
    });

    totalEl.innerText = total;
}

display();