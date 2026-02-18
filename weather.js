// Elementlarni tanlash
let form = document.querySelector('.weather_form');
let city_name = document.querySelector('.city_name');
let input_city = document.querySelector('.input_city');

// Form submit event
form.addEventListener('submit', (e) => {
    e.preventDefault(); // form yuborilishini to'xtatadi

    const city = input_city.value.trim();
    if (!city) {
        city_name.textContent = "Iltimos, shahar nomini kiriting";
        return;
    }

    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '6384baa3c1msh76281e444abb1edp13719fjsnc83e7b46be0b',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    };

    // Fetch orqali API chaqirish
    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            if (data && data.current && data.location) {
                city_name.textContent = `${data.location.name}, ${data.location.country}: ${data.current.temp_c} °C`;
            } else {
                city_name.textContent = "Ma'lumot topilmadi";
            }
        })
        .catch(error => {
            console.error(error);
            city_name.textContent = "Xatolik yuz berdi";
        });
});


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("Service Worker ro'yxatdan o'tdi"))
      .catch(err => console.log("Service Worker xato:", err));
  });
}
