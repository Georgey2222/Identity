const menuData = [
  { category: 'roll', title: 'Запечений з вугром', desc: 'Рис, вугор, сир, соус унагі, кунжут', price: '275 грн', img: '../catalog/rolls/baked_with_eel.png' },
  { category: 'roll', title: 'Запечений з лососем', desc: 'Лосось, рис, вершковий сир, соус спайсі', price: '260 грн', img: '../catalog/rolls/baked_with_salmon.png' },
  { category: 'roll', title: 'Каліфорнія класік', desc: 'Крабові палички, огірок, авокадо, ікра тобіко', price: '245 грн', img: '../catalog/rolls/california_classic.png' },
  { category: 'roll', title: 'Цезар рол', desc: 'Курка, салат, пармезан, помідор, соус цезар', price: '230 грн', img: '../catalog/rolls/cezar.png' },
  { category: 'roll', title: 'Філадельфія', desc: 'Лосось, сир Філадельфія, огірок', price: '265 грн', img: '../catalog/rolls/filadelfia.png' },
  { category: 'roll', title: 'Філадельфія з тунцем', desc: 'Тунець, крем-сир, огірок', price: '270 грн', img: '../catalog/rolls/filadelfia_tunfish.png' },
  { category: 'roll', title: 'Гарячий рол з куркою', desc: 'Курка темпура, сир, соус, кунжут', price: '240 грн', img: '../catalog/rolls/hot_with_chiken.png' },
  { category: 'roll', title: 'Макі з авокадо', desc: 'Авокадо, рис, норі', price: '210 грн', img: '../catalog/rolls/maki_with_avocado.png' },
  { category: 'roll', title: 'Макі з огірком', desc: 'Огірок, рис, норі', price: '200 грн', img: '../catalog/rolls/maki_with_cucunber.png' },
  { category: 'roll', title: 'Макі з лососем', desc: 'Лосось, рис, норі', price: '225 грн', img: '../catalog/rolls/maki_with_salmon.png' },
  { category: 'roll', title: 'Макі з тунцем', desc: 'Тунець, рис, норі', price: '230 грн', img: '../catalog/rolls/maki_with_tunfish.png' },
  { category: 'roll', title: 'Веселка рол', desc: 'Каліфорнія + лосось, тунець, авокадо зверху', price: '290 грн', img: '../catalog/rolls/rainbow-roll-500x300.png' },
  { category: 'roll', title: 'Червоний дракон', desc: 'Темпура-креветка, лосось, авокадо, соус унагі', price: '285 грн', img: '../catalog/rolls/red_dragon.png' },
  { category: 'roll', title: 'Рол з манго', desc: 'Манго, авокадо, крем-сир, норі', price: '235 грн', img: '../catalog/rolls/roll_with_mango.png' },
  { category: 'roll', title: 'Рол з ікрою масаго', desc: 'Краб, авокадо, огірок, масаго', price: '250 грн', img: '../catalog/rolls/roll_with_masago_ikra.png' },
  { category: 'roll', title: 'Сакура', desc: 'Сир, омлет, огірок, ікра, соус шрірача', price: '255 грн', img: '../catalog/rolls/sakura.png' },
  { category: 'roll', title: 'Сакура з восьминогом', desc: 'Восьминіг, омлет, рис, авокадо, ікра', price: '275 грн', img: '../catalog/rolls/sakura_with_octpus.png' },
  { category: 'roll', title: 'Спайсі тунець', desc: 'Тунець, соус спайсі, рис, норі', price: '245 грн', img: '../catalog/rolls/Spice_with_tunfish.png' },
  { category: 'roll', title: 'Сяке рол', desc: 'Лосось, рис, норі', price: '225 грн', img: '../catalog/rolls/syake_rol.png' },
  { category: 'roll', title: 'Темпура рол', desc: 'Сир, креветка, обсмажений у клярі', price: '255 грн', img: '../catalog/rolls/tempura.png' },
  { category: 'roll', title: 'Тигровий дракон', desc: 'Креветка темпура, авокадо, соус унагі, кунжут', price: '295 грн', img: '../catalog/rolls/tiger_dragon.webp' },
  { category: 'roll', title: 'Унагі рол', desc: 'Вугор, огірок, крем-сир, унагі соус', price: '285 грн', img: '../catalog/rolls/unagi.png' }
];


    const container = document.getElementById('menu-items');

    function renderItems(category = 'all') {
      container.innerHTML = '';
      const filtered = category === 'all' ? menuData : menuData.filter(item => item.category === category);

 for (const item of filtered) {
  const card = document.createElement('div');
card.className = 'menu-section-card';
card.innerHTML = `
  <img src="${item.img}" alt="${item.title}">
  <div class="card-content">
    <div class="card-text">
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </div>
    <p class="price">${item.price}</p>
    <a href="#" class="cta-button">Замовити</a>
  </div>
`;

  card.querySelector('.cta-button').addEventListener('click', (e) => {
    e.preventDefault();
    addToCart(item);
  })

  container.appendChild(card);
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Пошук товару в кошику
  const existing = cart.find(item => item.name === product.title);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: product.title,
      price: parseFloat(product.price.toString().replace(/[^\d.]/g, '')),
      desc:product.desc,
      img: product.img,
      quantity: 1,
      description: product.desc
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}
    }

    renderItems();

    document.querySelectorAll('.menu-section-filters button').forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        renderItems(category);
      });
    });