
// ===================================
// SKyCAST WEATHER APP
// ===================================

// 1. SAMPLE WEATHER DATA

const sampleWeather = {
    current: {
        city: "Kano, Nigeria",
        temperature: 32,
        condition: "sunny",
        wind: 12,
        humidity: 45
    },

    daily: [
        { date: "2026-12-08", condition: "sunny", max: 33, min: 24 },
        { date: "2026-12-09", condition: "cloudy", max: 31, min: 23 },
        { date: "2026-12-10", condition: "rain", max: 28, min: 22 },
        { date: "2026-12-11", condition: "cloudy", max: 30, min: 23 },
        { date: "2026-12-12", condition: "sunny", max: 34, min: 25 },
        { date: "2026-12-13", condition: "rain", max: 29, min: 22 },
        { date: "2026-12-14", condition: "sunny", max: 32, min: 24 }
    ]
};


// 2. WEATHER EMOJI HELPER

/**
 * @param {string} condition
 * @returns {string}
 */
function getWeatherEmoji(condition) {
    const weatherIcons = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️",
        partlyCloudy: "🌤️"
    };

    return weatherIcons[condition] || "🌡️";
}


// 3. TEMPERATURE CONVERSION

let currentUnit = "C";

/**
 * @param {number} celsius
 * @returns {number}
 */
function convertTemperature(celsius) {
    if (currentUnit === "F") {
        return Math.round((celsius * 9 / 5) + 32);
    }

    return Math.round(celsius);
}


// 4. DISPLAY CURRENT WEATHER

function displayCurrentWeather() {
    document.getElementById("current-city").textContent =
        sampleWeather.current.city;

    document.getElementById("current-temperature").textContent =
        convertTemperature(sampleWeather.current.temperature) +
        "°" + currentUnit;

    document.getElementById("current-icon").textContent =
        getWeatherEmoji(sampleWeather.current.condition);

    document.getElementById("current-condition").textContent =
        sampleWeather.current.condition;

    document.getElementById("current-wind").textContent =
        "💨 Wind: " + sampleWeather.current.wind + " km/h";

    document.getElementById("current-humidity").textContent =
        "💧 Humidity: " + sampleWeather.current.humidity + "%";
}


// 5. DISPLAY SEVEN-DAY FORECAST

function displayForecast() {
    const forecastContainer =
        document.getElementById("forecast-container");

    if (!forecastContainer) {
        console.error("Forecast container not found!");
        return;
    }

    forecastContainer.innerHTML = "";

    sampleWeather.daily.forEach(function(day) {
        const forecastCard = document.createElement("div");

        forecastCard.classList.add("forecast-card");

        forecastCard.innerHTML = `
            <h3>${day.date}</h3>
            <p class="weather-icon">
                ${getWeatherEmoji(day.condition)}
            </p>
            <p>
                ${convertTemperature(day.max)}°${currentUnit}
                /
                ${convertTemperature(day.min)}°${currentUnit}
            </p>
        `;

        forecastContainer.appendChild(forecastCard);
    });
}


// 6. UPDATE WEATHER

function updateWeather() {
    displayCurrentWeather();
    displayForecast();
}


// 7. TEMPERATURE BUTTONS

function setupTemperatureToggle() {
    const celsiusBtn = document.getElementById("celsius-btn");
    const fahrenheitBtn = document.getElementById("fahrenheit-btn");

    celsiusBtn.addEventListener("click", function() {
        currentUnit = "C";

        celsiusBtn.classList.add("active");
        fahrenheitBtn.classList.remove("active");

        updateWeather();
    });

    fahrenheitBtn.addEventListener("click", function() {
        currentUnit = "F";

        fahrenheitBtn.classList.add("active");
        celsiusBtn.classList.remove("active");

        updateWeather();
    });
}

// 7.5 CITY SEARCH

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-search");
const searchMessage = document.getElementById("search-message");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        searchMessage.textContent = "Please enter a city name.";
        return;
    }

    searchMessage.textContent =
        "Searching for " + city + "...";
});
// 8. START APP

document.addEventListener("DOMContentLoaded", function() {
    updateWeather();
    setupTemperatureToggle();

    console.log("SkyCast loaded successfully!");
});
