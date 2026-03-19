const cartItemsContainer = document.getElementById("cart-items");
const summaryContainer = document.getElementById("cart-summary");

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartItemsContainer.innerHTML = "";
  summaryContainer.innerHTML = "";

  if (cart.length === 0) 
{
    const maincont = document.querySelector(".cart-container");
    const emptyMsg = document.createElement("h2");
    emptyMsg.textContent = "Ваш кошик порожній";
    maincont.innerHTML="";
    maincont.appendChild(emptyMsg);
    return;
  }

  const summary = {};
  let totalPrice = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    if (!summary[item.name]) {
      summary[item.name] = { quantity: 0, total: 0 };
    }
    summary[item.name].quantity += item.quantity;
    summary[item.name].total += itemTotal;

    const card = document.createElement("div");
card.className = "cart-card";
card.innerHTML = `
  <img src="${item.img}" alt="${item.name}" />
  <div class="cart-card-content">
    <div class="cart-text">
      <h4>${item.name}</h4>
      <p class="desc">${item.desc}</p>
      <p class="price">${item.price} грн</p>
    </div>
    <div class="cart-controls">
      <button onclick="updateQuantity(${index}, -1)">−</button>
      <span>${item.quantity}</span>
      <button onclick="updateQuantity(${index}, 1)">+</button>
    </div>
    <button class="delete-btn" onclick="removeItem(${index})">🗑️</button>
  </div>
`;

    card.style.height = "180px";
    cartItemsContainer.appendChild(card);
  });

  const list = document.createElement("ul");
  list.className = "summary-list";
  for (let key in summary) {
    const li = document.createElement("li");
    li.textContent = `${key} — ${summary[key].quantity} шт. — ${summary[key].total} грн`;
    list.appendChild(li);
  }

  const total = document.createElement("p");
  total.className = "total-price";
  total.textContent = `Загальна вартість: ${totalPrice} грн`;

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Ваше ім'я";
  nameInput.className = "summary-input";

  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.placeholder = "Номер телефону";
  phoneInput.className = "summary-input";

  const orderButton = document.createElement("button");
  orderButton.className = "order-button";
  orderButton.textContent = "Оформити замовлення";
  orderButton.onclick = () => {
    if (!nameInput.value.trim() || !phoneInput.value.trim()) {
      alert("Будь ласка, заповніть ім'я та номер телефону для оформлення замовлення.");
    } else {
      alert("Замовлення оформлено! Менеджер зателефонує вам найближчим часом.");
      const maincont = document.querySelector(".cart-container");
    const emptyMsg = document.createElement("h2");
    emptyMsg.textContent = "Ваш кошик порожній";
    maincont.innerHTML="";
    maincont.appendChild(emptyMsg);
    }

  };

  summaryContainer.appendChild(list);
  summaryContainer.appendChild(total);
  summaryContainer.appendChild(nameInput);
  summaryContainer.appendChild(phoneInput);
  summaryContainer.appendChild(orderButton);
}

function updateQuantity(index, delta) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();