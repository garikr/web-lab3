
// nовари магазину
const products = [
    { name: "Ноутбук", price: 28500 },
    { name: "Смартфон", price: 15200 },
    { name: "Монітор", price: 7800 },
    { name: "Навушники", price: 1200 },
    { name: "Клавіатура", price: 900 },
    { name: "Мишка", price: 450 },
    { name: "Флешка 64 ГБ", price: 320 }
];

const tableBody = document.getElementById("orders-body");
let orderNumber = 0;

// випадкове ціле число від min до max включно
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// генерація замовлення
function generateOrder() {
    const product = products[randomInt(0, products.length - 1)];
    const quantity = randomInt(1, 5);
    orderNumber++;
    return {
        number: orderNumber,
        name: product.name,
        quantity: quantity,
        price: product.price,
        sum: quantity * product.price
    };
}

// додаємо замовлення новим рядком 
function addOrderRow(order) {
    const row = document.createElement("tr");
    const values = [order.number, order.name, order.quantity, order.price, order.sum];

    for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    }

    tableBody.appendChild(row);
}

const intervalInput = document.getElementById("interval");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const statusText = document.getElementById("status");

let timerId = null;

function startGeneration() {
    const seconds = Number(intervalInput.value);

    if (!Number.isInteger(seconds) || seconds < 1 || seconds > 10) {
        statusText.textContent = "Помилка, вкажіть ціле число";
        return;
    }

    addOrderRow(generateOrder());
    timerId = setInterval(function () {
        addOrderRow(generateOrder());
    }, seconds * 1000);

    startButton.disabled = true;
    stopButton.disabled = false;
    intervalInput.disabled = true;
    statusText.textContent = "Генерацію запущено: новий рядок кожні " + seconds + " с.";
}

function stopGeneration() {
    clearInterval(timerId);
    timerId = null;

    startButton.disabled = false;
    stopButton.disabled = true;
    intervalInput.disabled = false;
    statusText.textContent = "Генерацію зупинено. Усього замовлень: " + orderNumber + ".";
}


startButton.addEventListener("click", startGeneration);
stopButton.addEventListener("click", stopGeneration);
