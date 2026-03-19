const reviewList = document.getElementById('reviewList');
    const form = document.getElementById('reviewForm');

    const defaultReviews = [
      { name: "Олена", message: "Найсмачніші роли в місті! Замовляю вже втретє." },
      { name: "Ігор", message: "Швидка доставка і ввічливий кур’єр. Дуже задоволений." },
      { name: "Марина", message: "Дуже смачний васабі! Не очікувала такого аромату." },
      { name: "Дмитро", message: "Сети — це просто знахідка! Вистачає на всю компанію." },
      { name: "Катерина", message: "Атмосфера в суші-барі супер, все чисто і затишно." },
      { name: "Василь", message: "Шеф-майстер справжній профі! Майстер-клас був крутий." },
      { name: "Аліна", message: "Роли гарячі навіть після доставки. Молодці!" },
      { name: "Тарас", message: "Імбир свіжий і хрумкий. Це дрібниця, але приємно." },
      { name: "Юлія", message: "Дякую за безкоштовні палички та соєвий соус!" },
      { name: "Олег", message: "Зручно замовляти через сайт. Все інтуїтивно і просто." },
      { name: "Світлана", message: "Люблю ваші темпура-роли, справжній смак Японії!" },
      { name: "Максим", message: "Приємно здивував асортимент — є навіть веганські опції." }
    ];

    function getReviews() {
      const fromStorage = JSON.parse(localStorage.getItem('reviews'));
      if (!fromStorage) {
        localStorage.setItem('reviews', JSON.stringify(defaultReviews));
        return defaultReviews;
      }
      return fromStorage;
    }

    function saveReviews(reviews) {
      localStorage.setItem('reviews', JSON.stringify(reviews));
    }

    function renderReviews() {
      const reviews = getReviews();
      reviewList.innerHTML = '';
      [...reviews].reverse().forEach(({ name, message }) => {
        const review = document.createElement('div');
        review.classList.add('review');
        review.innerHTML = `<h4>${name}</h4><p>${message}</p>`;
        reviewList.appendChild(review);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const message = document.getElementById('review').value.trim();

      if (name && message) {
        const newReview = { name, message };
        const reviews = getReviews();
        reviews.push(newReview);
        saveReviews(reviews);
        renderReviews();
        form.reset();
      }
    });

    // Render on load
    renderReviews();