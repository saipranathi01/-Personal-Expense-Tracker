
const form = document.querySelector("form");

// Add Expense
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    const expense = {
        title: inputs[0].value,
        amount: Number(inputs[1].value),
        category: inputs[2].value,
        date: inputs[3].value,
        description: inputs[4].value
    };

    const response = await fetch("/api/expenses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expense)
    });

    if (response.ok) {
        alert("Expense added successfully!");
        form.reset();

        getAllExpenses();
        getTotalExpenses();
    } else {
        alert("Failed to add expense!");
    }
});


// Display All Expenses
async function getAllExpenses() {

    const response = await fetch("/api/expenses");

    const expenses = await response.json();

    const expenseList = document.getElementById("expenseList");

    expenseList.innerHTML = "";

    expenses.forEach(function(expense) {

        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${expense.title}</h3>
            <p>Amount: ₹${expense.amount}</p>
            <p>Category: ${expense.category}</p>
            <p>Date: ${expense.date}</p>
            <p>Description: ${expense.description || ""}</p>

            <button onclick="deleteExpense(${expense.id})">
                Delete
            </button>

            <hr>
        `;

        expenseList.appendChild(div);
    });
}


// Delete Expense
async function deleteExpense(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
        return;
    }

    const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Expense deleted successfully!");

        getAllExpenses();
        getTotalExpenses();
    } else {
        alert("Failed to delete expense!");
    }
}


// Calculate Total Expenses
async function getTotalExpenses() {

    const response = await fetch("/api/expenses/total");

    const total = await response.json();

    document.getElementById("totalAmount").textContent = total;
}


// Load data when webpage opens
getAllExpenses();
getTotalExpenses();
