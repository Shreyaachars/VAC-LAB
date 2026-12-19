const apiKey = "3f2e7a58bf724cdf81143b93da83370c";

let currentTemp = 0;
let isCelsius = true;

// Loader
function showLoader(show) {
  document.getElementById("loader").style.display = show ? "block" : "none";
}

// Weather Fetch
function getWeather(city = "", lat = null, lon = null) {
  const error = document.getElementById("error");
  const weatherInfo = document.getElementById("weatherInfo");

  error.innerText = "";
  weatherInfo.style.display = "none";

  let url = "";

  if (city) {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  } 
  else if (lat !== null && lon !== null) {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  } 
  else {
    error.innerText = "Enter city or enable location ❌";
    return;
  }

  showLoader(true);

  fetch(url)
    .then(res => res.json())
    .then(data => {
      showLoader(false);

      if (data.cod !== 200) {
        error.innerText = data.message;
        return;
      }

      currentTemp = data.main.temp;

      document.getElementById("location").innerText =
        `${data.name}, ${data.sys.country}`;

      document.getElementById("temperature").innerText =
        `🌡 ${currentTemp} °C`;

      document.getElementById("humidity").innerText =
        `💧 ${data.main.humidity}%`;

      document.getElementById("wind").innerText =
        `💨 ${data.wind.speed} m/s`;

      document.getElementById("condition").innerText =
        `☁ ${data.weather[0].description}`;

      // ✅ FIXED ICON
      document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

      // Forecast
      getForecast(data.coord.lat, data.coord.lon);

      // Map
      document.getElementById("map").src =
        `https://maps.google.com/maps?q=${data.coord.lat},${data.coord.lon}&z=12&output=embed`;

      weatherInfo.style.display = "block";

      // Rain effect
      if (data.weather[0].main.toLowerCase().includes("rain")) {
        startRain();
      }
    })
    .catch(() => {
      showLoader(false);
      error.innerText = "Error fetching data ❌";
    });
}

// Forecast
function getForecast(lat, lon) {
  fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      const forecastDiv = document.getElementById("forecast");
      forecastDiv.innerHTML = "";

      for (let i = 0; i < data.list.length; i += 8) {
        const item = data.list[i];

        forecastDiv.innerHTML += `
          <div class="forecast-card">
            <p>${new Date(item.dt_txt).toLocaleDateString()}</p>
            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
            <p>${item.main.temp}°C</p>
          </div>
        `;
      }
    });
}

// Input
function getWeatherFromInput() {
  const city = document.getElementById("cityInput").value.trim();
  if (city) getWeather(city + ",IN");
}

// ✅ FIXED LOCATION
function getLocationWeather() {
  const error = document.getElementById("error");
  error.innerText = "";

  if (!navigator.geolocation) {
    error.innerText = "Geolocation not supported ❌";
    return;
  }

  showLoader(true);

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      getWeather("", pos.coords.latitude, pos.coords.longitude);
    },
    (err) => {
      showLoader(false);
      error.innerText = "Location denied ❌";
    }
  );
}

// Toggle temp
function toggleUnit() {
  const tempEl = document.getElementById("temperature");

  if (isCelsius) {
    const f = (currentTemp * 9/5) + 32;
    tempEl.innerText = `🌡 ${f.toFixed(1)} °F`;
  } else {
    tempEl.innerText = `🌡 ${currentTemp} °C`;
  }

  isCelsius = !isCelsius;
}

// Dark mode
function toggleMode() {
  document.body.classList.toggle("light");
}

// Clock
setInterval(() => {
  document.getElementById("time").innerText =
    new Date().toLocaleTimeString();
}, 1000);

// Voice
function startVoice() {
  const rec = new webkitSpeechRecognition();
  rec.onresult = (e) => {
    const text = e.results[0][0].transcript;
    document.getElementById("cityInput").value = text;
    getWeather(text);
  };
  rec.start();
}

// Rain
function startRain() {
  const canvas = document.getElementById("rain");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let drops = Array(100).fill().map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    l: Math.random() * 20
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "lightblue";

    drops.forEach(d => {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x, d.y + d.l);
      ctx.stroke();

      d.y += 5;
      if (d.y > canvas.height) d.y = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// Auto load
window.onload = () => {
  getLocationWeather();
};