const API_BASE_URL = 'http://localhost:8080/weather/forecast';

const elements = {
    searchBtn: document.getElementById('searchBtn'),
    cityInput: document.getElementById('cityInput'),
    daysInput: document.getElementById('daysInput'),
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    weatherContent: document.getElementById('weatherContent'),
    cityName: document.getElementById('cityName'),
    regionCountry: document.getElementById('regionCountry'),
    currentTemp: document.getElementById('currentTemp'),
    condition: document.getElementById('condition'),
    weatherIcon: document.getElementById('weatherIcon'),
    forecastCards: document.getElementById('forecastCards')
};

function showLoading() {
    elements.loading.classList.remove('hidden');
    elements.error.classList.add('hidden');
    elements.weatherContent.classList.add('hidden');
}

function hideLoading() {
    elements.loading.classList.add('hidden');
}

function showError(message) {
    elements.error.textContent = message;
    elements.error.classList.remove('hidden');
    elements.weatherContent.classList.add('hidden');
}

function showWeather() {
    elements.error.classList.add('hidden');
    elements.weatherContent.classList.remove('hidden');
}

async function fetchWeatherData(city, days) {
    try {
        showLoading();
        
        const url = `${API_BASE_URL}?city=${encodeURIComponent(city)}&days=${days}`;
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch weather data: ${response.status}`);
        }
        
        const data = await response.json();
        hideLoading();
        displayWeatherData(data);
        
    } catch (error) {
        hideLoading();
        showError(`Error: ${error.message}. Please check if the API is running and try again.`);
        console.error('Weather fetch error:', error);
    }
}

function displayWeatherData(data) {
    const { weatherResponse, daysTemp } = data;
    
    // Display current weather
    elements.cityName.textContent = weatherResponse.city;
    elements.regionCountry.textContent = `${weatherResponse.region}, ${weatherResponse.country}`;
    elements.currentTemp.textContent = Math.round(weatherResponse.temperature);
    elements.condition.textContent = weatherResponse.condition;
    
    // Display weather icon
    elements.weatherIcon.innerHTML = getWeatherIcon(weatherResponse.condition);
    
    // Display forecast cards
    displayForecast(daysTemp);
    
    showWeather();
}

function displayForecast(daysTemp) {
    elements.forecastCards.innerHTML = '';
    
    daysTemp.forEach(day => {
        const card = createForecastCard(day);
        elements.forecastCards.appendChild(card);
    });
}

function createForecastCard(dayData) {
    const card = document.createElement('div');
    card.className = 'forecast-card';
    
    const date = new Date(dayData.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
    });
    
    card.innerHTML = `
        <div class="forecast-date">${formattedDate}</div>
        <div class="temp-range">
            <div class="temp-item max">
                <div class="temp-label">Max</div>
                <div class="temp-value">${Math.round(dayData.maxTemp)}°</div>
            </div>
            <div class="temp-item avg">
                <div class="temp-label">Avg</div>
                <div class="temp-value">${Math.round(dayData.avgTemp)}°</div>
            </div>
            <div class="temp-item min">
                <div class="temp-label">Min</div>
                <div class="temp-value">${Math.round(dayData.minTemp)}°</div>
            </div>
        </div>
    `;
    
    return card;
}

// Event listeners
elements.searchBtn.addEventListener('click', () => {
    const city = elements.cityInput.value.trim();
    const days = parseInt(elements.daysInput.value);
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    if (!days || days < 1 || days > 7) {
        showError('Please enter a valid number of days (1-7)');
        return;
    }
    
    fetchWeatherData(city, days);
});

elements.cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.searchBtn.click();
    }
});

elements.daysInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.searchBtn.click();
    }
});

// Don't load initial data - wait for user input