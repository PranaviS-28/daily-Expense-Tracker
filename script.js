let total = 0;

document.getElementById("addBtn").addEventListener("click", addExpense);

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = parseFloat(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense details");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="expense-info">
            ${name} (${category}) - ₹${amount}
        </span>
        <button class="delete-btn">Delete</button>
    `;

    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function () {
        deleteExpense(li, amount);
    });

    expenseList.appendChild(li);

    total += amount;
    updateTotal();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function deleteExpense(item, amount) {
    item.remove();
    total -= amount;
    updateTotal();
}

function updateTotal() {
    document.getElementById("totalAmount").textContent = total.toFixed(2);
}
