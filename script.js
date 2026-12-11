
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
// Weather data currently displayed
let activeWeather = sampleWeather;
// Favourite cities
let favouriteCities = [];

const saveCityButton = document.getElementById("save-city-btn");
const favouriteCitiesContainer = document.getElementById("favourite-cities");
// Store the currently displayed city
let currentCityLocation = null;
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
        activeWeather.current.city;

    document.getElementById("current-temperature").textContent =
        convertTemperature(activeWeather.current.temperature) +
        "°" + currentUnit;

    document.getElementById("current-icon").textContent =
        getWeatherEmoji(activeWeather.current.condition);

    document.getElementById("current-condition").textContent =
        activeWeather.current.condition;

    document.getElementById("current-wind").textContent =
        "💨 Wind: " + activeWeather.current.wind + " km/h";

    document.getElementById("current-humidity").textContent =
        "💧 Humidity: " + activeWeather.current.humidity + "%";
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

    activeWeather.daily.forEach(function(day) {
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
localStorage.setItem("skycast-unit", currentUnit);
        celsiusBtn.classList.add("active");
        fahrenheitBtn.classList.remove("active");

        updateWeather();
    });

    fahrenheitBtn.addEventListener("click", function() {
        currentUnit = "F";
localStorage.setItem("skycast-unit", currentUnit);
        fahrenheitBtn.classList.add("active");
        celsiusBtn.classList.remove("active");

        updateWeather();
    });
}//closes setupTemperatureToggle()
// 7.6 FIND CITY COORDINATES

/**
 * @param {string} city
 */
async function getCityCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("City not found");
        }

        return data.results[0];

    } catch (error) {
        console.error("City search error:", error);
        throw error;
    }
}
// 7.5 CITY SEARCH

const searchForm = document.getElementById("search-form");
const searchButton = document.getElementById("search-btn");
const cityInput = document.getElementById("city-search");
const searchMessage = document.getElementById("search-message");


searchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        searchMessage.textContent = "Please enter a city name.";
        return;
    }

    // Disable button while loading
    searchButton.disabled = true;
    searchButton.textContent = "Loading...";

    searchMessage.textContent = "Searching for " + city + "...";

    try {
        const location = await getCityCoordinates(city);

        const weather = await getWeatherData(
            location.latitude,
            location.longitude
        );

        activeWeather = prepareWeatherData(location, weather);

    currentCityLocation = {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude
};
      localStorage.setItem(
    "skycast-last-city",
    JSON.stringify(currentCityLocation)
);
        updateWeather();

        console.log("Real weather data:", weather);

        searchMessage.textContent =
            "Weather updated for " + location.name + ".";

        console.log("City coordinates:", location);

    } catch (error) {
        console.error("Weather search error:", error);

        if (error.message === "City not found") {
            searchMessage.textContent =
                "City not found. Please check the spelling.";
        } else {
            searchMessage.textContent =
                "Unable to load weather. Please check your internet connection.";
        }

    } finally {
        // Re-enable button after request finishes
        searchButton.disabled = false;
        searchButton.textContent = "Search";
    }
});

// 7.7 GET REAL WEATHER DATA

/**
 * @param {number} latitude
 * @param {number} longitude
 */
async function getWeatherData(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather data could not be loaded");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Weather API error:", error);
        throw error;
    }
}
// 7.8 CONVERT WEATHER CODES
/**
 * @param {number} code
 * @returns {string}
 */
function getWeatherCondition(code) {
    if (code === 0) {
        return "sunny";
    }

    if (code === 1 || code === 2) {
        return "partlyCloudy";
    }

    if (code === 3 || code === 45 || code === 48) {
        return "cloudy";
    }

    if (code >= 51 && code <= 99) {
        return "rain";
    }

    return "cloudy";
}

// 7.9 PREPARE WEATHER DATA

/**
 * @param {{name: string, country: string}} location
 * @param {{
 *   current: {
 *     temperature_2m: number,
 *     weather_code: number,
 *     wind_speed_10m: number,
 *     relative_humidity_2m: number
 *   },
 *   daily: {
 *     time: string[],
 *     weather_code: number[],
 *     temperature_2m_max: number[],
 *     temperature_2m_min: number[]
 *   }
 * }} weather
 */

function prepareWeatherData(location, weather) {
    return {
        current: {
            city: location.name + ", " + location.country,
            temperature: weather.current.temperature_2m,
            condition: getWeatherCondition(
                weather.current.weather_code
            ),
            wind: weather.current.wind_speed_10m,
            humidity: weather.current.relative_humidity_2m
        },

        daily: weather.daily.time.map(function(date, index) {
            return {
                date: date,
                condition: getWeatherCondition(
                    weather.daily.weather_code[index]
                ),
                max: weather.daily.temperature_2m_max[index],
                min: weather.daily.temperature_2m_min[index]
            };
        })
    };
}



function saveFavouriteCity() {
    if (!currentCityLocation) {
        searchMessage.textContent = "Search for a city first.";
        return;
    }

    const cityExists = favouriteCities.some(function(city) {
        return (
            city.name.toLowerCase() === currentCityLocation.name.toLowerCase() &&
            city.country.toLowerCase() === currentCityLocation.country.toLowerCase()
        );
    });

    if (cityExists) {
        searchMessage.textContent = "This city is already saved.";
        return;
    }

    favouriteCities.push({
        name: currentCityLocation.name,
        country: currentCityLocation.country,
        latitude: currentCityLocation.latitude,
        longitude: currentCityLocation.longitude
    });
localStorage.setItem(
    "skycast-favourites",
    JSON.stringify(favouriteCities)
);
    renderFavouriteCities();

    searchMessage.textContent =
        currentCityLocation.name + " added to favourites!";
}



function renderFavouriteCities() {
    favouriteCitiesContainer.innerHTML = "";

    favouriteCities.forEach(function(city, index) {
        const cityContainer = document.createElement("div");
        cityContainer.className = "favourite-city-chip";

        const cityButton = document.createElement("button");
        cityButton.textContent = city.name + ", " + city.country;

        cityButton.addEventListener("click", function() {
            loadFavouriteCity(city);
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "×";
        removeButton.setAttribute(
            "aria-label",
            "Remove " + city.name
        );

        removeButton.addEventListener("click", function() {
            removeFavouriteCity(index);
        });

        cityContainer.appendChild(cityButton);
        cityContainer.appendChild(removeButton);

        favouriteCitiesContainer.appendChild(cityContainer);
    });
}
/**
 * @param {{name: string, country: string, latitude: number, longitude: number}} city
 */
async function loadFavouriteCity(city) {
    try {
        searchMessage.textContent = "Loading " + city.name + "...";

        const weather = await getWeatherData(
            city.latitude,
            city.longitude
        );

        activeWeather = prepareWeatherData(city, weather);
        currentCityLocation = city;

        updateWeather();

        searchMessage.textContent =
            "Weather updated for " + city.name + "!";

    } catch (error) {
        searchMessage.textContent =
            "Unable to load saved city. Please try again.";
    }
}
/**
 * @param {number} index
 */
function removeFavouriteCity(index) {
    favouriteCities.splice(index, 1);

    localStorage.setItem(
        "skycast-favourites",
        JSON.stringify(favouriteCities)
    );

    renderFavouriteCities();
}
saveCityButton.addEventListener("click", saveFavouriteCity);
// 8. START APP

document.addEventListener("DOMContentLoaded", function() {

    const savedCities = localStorage.getItem("skycast-favourites");

    if (savedCities) {
        favouriteCities = JSON.parse(savedCities);
    }

    renderFavouriteCities();

    const lastCity = localStorage.getItem("skycast-last-city");

    if (lastCity) {
        const city = JSON.parse(lastCity);
        loadFavouriteCity(city);
    } else {
        updateWeather();
    }

    setupTemperatureToggle();
const savedUnit = localStorage.getItem("skycast-unit");

if (savedUnit === "C" || savedUnit === "F") {
    currentUnit = savedUnit;
}
    console.log("SkyCast loaded successfully!");
});