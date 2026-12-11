🌤️ SkyCast – Weather Dashboard

SkyCast is a responsive and interactive weather dashboard built with HTML5, CSS3, and Vanilla JavaScript. It allows users to search for cities worldwide, view real-time weather conditions, and explore a seven-day weather forecast.

🚀 Live Demo

"View SkyCast Live" (https://alkibawyjnr-code.github.io/Weather-App-/)

✨ Features

- 🌍 Search for cities worldwide.
- 🌡️ Fetch real-time weather information.
- ☀️ Display current temperature and weather conditions.
- 🌤️ Dynamic weather icons based on weather codes.
- 💨 Display wind speed and humidity.
- 📅 Seven-day weather forecast.
- 🔄 Celsius and Fahrenheit temperature conversion.
- ⭐ Save favourite cities.
- 💾 Store favourite cities using LocalStorage.
- 🔁 Automatically restore the last searched city when reopening the app.
- 🌡️ Remember the user's preferred temperature unit.
- ❌ Remove saved favourite cities.
- ⏳ Loading indicator during weather requests.
- 🚫 Disabled search button while requests are processing.
- ⚠️ Error handling for invalid cities and network failures.
- 📱 Responsive dashboard design.
- ⌨️ Keyboard focus accessibility.

🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
- Browser LocalStorage

📂 Project Structure

Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md

⚙️ How It Works

1. Users enter a city name in the search field.
2. The Open-Meteo Geocoding API retrieves the city's geographical coordinates.
3. The Open-Meteo Weather Forecast API fetches current weather data and a seven-day forecast.
4. JavaScript processes and dynamically displays the weather information.
5. Users can switch between Celsius and Fahrenheit.
6. Users can save favourite cities and load their weather information whenever needed.
7. LocalStorage remembers favourite cities, the last searched city, and the preferred temperature unit.
8. The dashboard restores the user's previous city and temperature preference when reopened.
9. Loading states and error messages provide feedback during API requests.

🧪 Testing

The application has been tested for:

- Successful searches using real city names.
- Invalid city searches.
- Network failure handling.
- Live weather data rendering.
- Seven-day forecast display.
- Celsius/Fahrenheit conversion.
- Search button loading and disabled states.
- Saving and removing favourite cities.
- Favourite cities persistence after refreshing.
- Automatic restoration of the last searched city.
- Temperature preference persistence.
- Mobile responsiveness.
- Browser compatibility, including Chrome.

👨‍💻 Developer

Sani Ishaq Abdulkarim

Frontend Development | JavaScript | API Integration

📜 License

This project is open-source and available for learning and educational purposes.