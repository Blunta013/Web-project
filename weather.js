// weather.js - exported for tests and attached to window for browser usage
(function (root, factory) {
  // CommonJS/Node
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    // Browser global
    root.getWeather = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {
  async function getWeather() {
    const cityInput = document.getElementById('city');
    const city = cityInput ? cityInput.value.trim() : '';
    if (!city) {
      const tempEl = document.getElementById('temp');
      if (tempEl) tempEl.textContent = 'Please enter a city';
      return;
    }

    const apiKey = '1ba08b166e4b4ba8b54152439251011'; // Replace with your OpenWeather API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 404 || data.cod === '404') {
        const tempEl = document.getElementById('temp');
        if (tempEl) tempEl.textContent = 'City not found';
        const iconEl = document.getElementById('icon'); if (iconEl) iconEl.style.display = 'none';
        const descEl = document.getElementById('desc'); if (descEl) descEl.textContent = '';
        const humidityEl = document.getElementById('humidity'); if (humidityEl) humidityEl.textContent = '--%';
        const windEl = document.getElementById('wind'); if (windEl) windEl.textContent = '-- Km/h';
        return;
      }

      const iconEl = document.getElementById('icon');
      if (iconEl) {
        iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        iconEl.style.display = 'block';
      }

      const tempEl = document.getElementById('temp');
      if (tempEl) tempEl.textContent = `${Math.round(data.main.temp)} °C`;

      const descEl = document.getElementById('desc');
      if (descEl) descEl.textContent = (data.weather && data.weather[0] && data.weather[0].description) ? data.weather[0].description.toUpperCase() : '';

      const humidityEl = document.getElementById('humidity');
      if (humidityEl) humidityEl.textContent = `${data.main.humidity}%`;

      const windEl = document.getElementById('wind');
      if (windEl) windEl.textContent = `${data.wind.speed} Km/h`;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Weather fetch error:', error);
      const tempEl = document.getElementById('temp');
      if (tempEl) tempEl.textContent = 'Error fetching data';
      const iconEl = document.getElementById('icon'); if (iconEl) iconEl.style.display = 'none';
    }
  }

  return getWeather;
});
