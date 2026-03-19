let currentHero = 0;
const heroSlides = document.querySelectorAll('.hero-slide');

function showHeroSlide(index) {
  heroSlides.forEach((slide, i) => {
    slide.classList.remove('active', 'exit');
    if (i === index) {
      slide.classList.add('active');
    } else if (i === (index - 1 + heroSlides.length) % heroSlides.length) {
      slide.classList.add('exit');
    }
  });
}

function nextHeroSlide() {
  currentHero = (currentHero + 1) % heroSlides.length;
  showHeroSlide(currentHero);
}

setInterval(nextHeroSlide, 5000);

// Popup логіка
function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("popup").classList.remove("hidden");
  }, 10000);
});
const menuData = [
    {
      category: 'roll',
      title: 'Запечений рол з вугром',
      desc: 'Рис, вугор, сир, соус унагі, кунжут',
      price: '275 грн',
      img: './catalog/rolls/baked_with_eel.png'
    },
    {
      category: 'roll',
      title: 'Запечений рол з лососем',
      desc: 'Лосось, рис, вершковий сир, соус спайсі',
      price: '260 грн',
      img: './catalog/rolls/baked_with_salmon.png'
    },
    {
      category: 'roll',
      title: 'Каліфорнія класік',
      desc: 'Крабові палички, огірок, авокадо, ікра тобіко',
      price: '245 грн',
      img: './catalog/rolls/california_classic.png'
    }
  ];

  const slider = document.querySelector('.slider');

  menuData.forEach(item => {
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
    });

    slider.appendChild(card);
  });

  function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(item => item.name === product.title);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        name: product.title,
        price: parseFloat(product.price.toString().replace(/[^\d.]/g, '')),
        desc: product.desc,
        img: product.img,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  }
