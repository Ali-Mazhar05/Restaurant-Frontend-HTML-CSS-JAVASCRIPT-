const menuDiv = document.getElementById('menu');
const orderSection = document.getElementById('order');
const totalSpan = document.getElementById('total');
let order = {};
let total = 0;
const paymentForm = document.getElementById('payment-form');
const orderComplete = document.getElementById('order-complete');
const checkoutBtn = document.getElementById('checkout-btn');

const orderItemsDiv = document.getElementById('order-items');
const thankyou = document.getElementById('thankyou');
const paymentModal = document.getElementById('payment-modal');

function renderMenu() {
  menuArray.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('item');
    itemDiv.innerHTML = `<div>
      <span>${item.emoji} ${item.name}</span>
      <span>$${item.price}</span>
      <button class="add" data-id="${item.id}">+</button>
      </div>
    `;
    menuDiv.appendChild(itemDiv);
  });

  document.querySelectorAll('.add').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      addItem(id);
    });
  });
}

// Add item to order
function addItem(id) {
  const menuItem = menuArray.find(m => m.id == id);
  if (!order[menuItem.name]) {
    order[menuItem.name] = { quantity: 0, price: menuItem.price };
  }
  order[menuItem.name].quantity++;
  updateOrder();
}

// Update order UI
function updateOrder() {
  orderSection.classList.remove('hidden');
  orderItemsDiv.innerHTML = "";
  total = 0;

  for (let item in order) {
    const itemDiv = document.createElement('div');
    itemDiv.innerHTML = `
      <span>${item} x ${order[item].quantity}    </span>
      <span>$${order[item].price * order[item].quantity}</span>
      <button onclick="removeItem('${item}')">-</button>
    `;
    orderItemsDiv.appendChild(itemDiv);

    total += order[item].price * order[item].quantity;
  }

  totalSpan.textContent = total;
}

// Remove item
function removeItem(item) {
  if (order[item]) {
    order[item].quantity--;
    if (order[item].quantity === 0) {
      delete order[item];
    }
    updateOrder();
  }
}

// Checkout button
checkoutBtn.addEventListener('click', () => {
  paymentModal.classList.remove('hidden');
});

// Payment form submit
paymentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  paymentModal.classList.add('hidden');
  orderSection.classList.add('hidden');
  menuDiv.classList.add('hidden'); // hide menu after complete

  thankyou.textContent = `Thanks, ${name}! Your order is on its way!`;
  orderComplete.classList.remove('hidden');
});

// Render menu initially
renderMenu();
