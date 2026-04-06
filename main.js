// Array to store shopping list items
// Shopping List App
// This app allows users to add, mark, edit and delete items
// Built with HTML, CSS and JavaScript
let shoppingList = [];

// Get DOM elements
const itemInput = document.getElementById('itemInput');
const itemPrice = document.getElementById('itemPrice');
const addBtn = document.getElementById('addBtn');
const shoppingListContainer = document.getElementById('shoppingList');
const totalCostDisplay = document.getElementById('totalCost');
const clearBtn = document.getElementById('clearBtn');

// Load from local storage when page loads
function loadFromLocalStorage() {
    const saved = localStorage.getItem('shoppingList');
    if (saved) {
        shoppingList = JSON.parse(saved);
        renderList();
    }
}

// Save to local storage
function saveToLocalStorage() {
    localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
}

// Render the list
function renderList() {
    shoppingListContainer.innerHTML = '';
    let total = 0;

    shoppingList.forEach((item, index) => {
        // Create list item
        const li = document.createElement('li');
        if (item.purchased) {
            li.classList.add('purchased');
            total += item.price;
        }

        li.innerHTML = `
            <span>${item.name} - KES ${item.price}</span>
            <div>
                <button onclick="togglePurchased(${index})">✔</button>
                <button onclick="editItem(${index})">✏️</button>
                <button onclick="deleteItem(${index})">🗑️</button>
            </div>
        `;

        shoppingListContainer.appendChild(li);
    });

    totalCostDisplay.textContent = total;
}

// Add item
function addItem() {
    const name = itemInput.value.trim();
    const price = parseFloat(itemPrice.value);

    if (name === '' || isNaN(price)) {
        alert('Please enter item name and price!');
        return;
    }

    shoppingList.push({
        name: name,
        price: price,
        purchased: false
    });

    itemInput.value = '';
    itemPrice.value = '';

    saveToLocalStorage();
    renderList();
}

// Toggle purchased
function togglePurchased(index) {
    shoppingList[index].purchased = !shoppingList[index].purchased;
    saveToLocalStorage();
    renderList();
}

// Edit item
function editItem(index) {
    const newName = prompt('Edit item name:', shoppingList[index].name);
    const newPrice = prompt('Edit item price:', shoppingList[index].price);

    if (newName && newPrice) {
        shoppingList[index].name = newName;
        shoppingList[index].price = parseFloat(newPrice);
        saveToLocalStorage();
        renderList();
    }
}

// Delete item
function deleteItem(index) {
    shoppingList.splice(index, 1);
    saveToLocalStorage();
    renderList();
}

// Clear list
function clearList() {
    shoppingList = [];
    saveToLocalStorage();
    renderList();
}

// Event listeners
addBtn.addEventListener('click', addItem);
clearBtn.addEventListener('click', clearList);

// Load on page start
loadFromLocalStorage();