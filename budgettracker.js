let data = JSON.parse(localStorage.getItem("budgetData")) || [];
let myChart;

function addData() {
    const text = document.getElementById("text").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (text === "" || amount === "") return;

    data.push({ text, amount, category });
    localStorage.setItem("budgetData", JSON.stringify(data));

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";

    showData();
}

function deleteItem(index) {
    data.splice(index, 1);
    localStorage.setItem("budgetData", JSON.stringify(data));
    showData();
}

function showData() {
    const list = document.getElementById("list");
    const filter = document.getElementById("filter").value;
    list.innerHTML = "";

    let income = 0, expense = 0;

    data.forEach((item, index) => {
        if (filter !== "all" && item.category !== filter) return;

        const li = document.createElement("li");
        li.classList.add(item.category);
        li.innerHTML = `
            ${item.text} - ₹${item.amount}
            <button class="delete" onclick="deleteItem(${index})">X</button>
        `;
        list.appendChild(li);

        if (item.category === "income") income += item.amount;
        else expense += item.amount;
    });

    document.getElementById("totalIncome").innerText = income;
    document.getElementById("totalExpense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    drawChart(income, expense);
}

function drawChart(income, expense) {
    const ctx = document.getElementById("chart").getContext("2d");

    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

showData();
