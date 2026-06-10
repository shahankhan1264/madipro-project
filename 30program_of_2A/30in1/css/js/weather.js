// OpenWeatherMap API configuration
const API_KEY = 'your_api_key_here'; // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) {
    alert('Please enter a city name');
    return;
  }
  
  showLoading();
  
  // Real API call to OpenWeatherMap
  const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      hideLoading();
      displayWeather({
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        icon: getWeatherIcon(data.weather[0].main),
        feelsLike: Math.round(data.main.feels_like),
        pressure: data.main.pressure
      });
    })
    .catch(error => {
      hideLoading();
      console.error('Error fetching weather data:', error);
      
      // Fallback to demo data if API fails
      const mockData = {
        city: city,
        country: 'Demo',
        temperature: Math.floor(Math.random() * 30) + 10,
        description: ['clear sky', 'few clouds', 'light rain', 'partly cloudy', 'snow'][Math.floor(Math.random() * 5)],
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        icon: getWeatherIcon(['Clear', 'Clouds', 'Rain', 'Clouds', 'Snow'][Math.floor(Math.random() * 5)]),
        feelsLike: Math.floor(Math.random() * 30) + 10,
        pressure: Math.floor(Math.random() * 50) + 1000
      };
      
      displayWeather(mockData);
      showApiKeyMessage();
    });
}

function showApiKeyMessage() {
  const resultDiv = document.getElementById('weatherResult');
  const apiMessage = document.createElement('div');
  apiMessage.className = 'alert alert-info mt-3';
  apiMessage.innerHTML = `
    <strong>Demo Mode:</strong> To use real weather data, get a free API key from 
    <a href="https://openweathermap.org/api" target="_blank">OpenWeatherMap</a> 
    and replace 'your_api_key_here' in the weather.js file.
  `;
  resultDiv.appendChild(apiMessage);
}

function showLoading() {
  document.getElementById('weatherResult').innerHTML = `
    <div class="loading-spinner"></div>
    <p class="text-center">Loading weather data...</p>
  `;
  document.getElementById('weatherResult').style.display = 'block';
}

function hideLoading() {
  const spinner = document.querySelector('.loading-spinner');
  if (spinner) {
    spinner.remove();
  }
}

function displayWeather(data) {
  document.getElementById('weatherResult').innerHTML = `
    <div class="weather-card text-center">
      <h4>${data.city}, ${data.country}</h4>
      <div class="weather-icon">${data.icon}</div>
      <div class="temperature">${data.temperature}°C</div>
      <p class="lead text-capitalize">${data.description}</p>
      <p class="text-muted">Feels like ${data.feelsLike}°C</p>
      
      <div class="weather-details">
        <div class="row">
          <div class="col-4">
            <strong>Humidity</strong><br>
            ${data.humidity}%
          </div>
          <div class="col-4">
            <strong>Wind Speed</strong><br>
            ${data.windSpeed} km/h
          </div>
          <div class="col-4">
            <strong>Pressure</strong><br>
            ${data.pressure} hPa
          </div>
        </div>
      </div>
    </div>
  `;
}

function getWeatherIcon(condition) {
  const icons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Fog': '🌫️',
    'Haze': '🌫️',
    'Dust': '🌫️',
    'Sand': '🌫️',
    'Ash': '🌫️',
    'Squall': '🌪️',
    'Tornado': '🌪️'
  };
  return icons[condition] || '🌤️';
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    showLoading();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        
        // Get weather by coordinates
        const url = `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        
        fetch(url)
          .then(response => {
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
          })
          .then(data => {
            hideLoading();
            document.getElementById('cityInput').value = data.name;
            displayWeather({
              city: data.name,
              country: data.sys.country,
              temperature: Math.round(data.main.temp),
              description: data.weather[0].description,
              humidity: data.main.humidity,
              windSpeed: Math.round(data.wind.speed * 3.6),
              icon: getWeatherIcon(data.weather[0].main),
              feelsLike: Math.round(data.main.feels_like),
              pressure: data.main.pressure
            });
          })
          .catch(error => {
            hideLoading();
            console.error('Error fetching weather data:', error);
            
            // Fallback to mock data
            const cities = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];
            const randomCity = cities[Math.floor(Math.random() * cities.length)];
            
            document.getElementById('cityInput').value = randomCity;
            getWeather();
          });
      },
      (error) => {
        hideLoading();
        alert('Unable to get your location. Please enter a city manually.');
      }
    );
  } else {
    alert('Geolocation is not supported by this browser.');
  }
}

// Add enter key support
document.addEventListener('DOMContentLoaded', function() {
  const cityInput = document.getElementById('cityInput');
  if (cityInput) {
    cityInput.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        getWeather();
      }
    });
  }
});