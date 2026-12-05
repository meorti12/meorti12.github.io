document.addEventListener("DOMContentLoaded", function() {

    // Get the user's location when the page loads
    navigator.geolocation.getCurrentPosition(
        getWeather,
        showError
    );

});


// Get weather using the user's coordinates
async function getWeather(position) {

    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    document.getElementById("status").textContent =
        "Getting your weather forecast...";

    try {

        // Create the API URL
        let apiURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&temperature_unit=fahrenheit&timezone=auto&forecast_days=7`;

        // Make the API call
        let response = await fetch(apiURL);

        // Convert the response into a JavaScript object
        let weather = await response.json();

        console.log(weather);

        // Display the forecast
        displayWeather(weather);

        document.getElementById("location").textContent =
            "Your location: Latitude " + latitude.toFixed(2) +
            ", Longitude " + longitude.toFixed(2);

        document.getElementById("status").textContent =
            "Your weekly forecast is ready! 🍓";

    } catch (error) {

        document.getElementById("status").textContent =
            "Sorry! We couldn't load the weather.";

        console.log("Weather error:", error);

    }

}


// Display the weather information
function displayWeather(weather) {

    let forecast = document.getElementById("forecast");

    let dates = weather.daily.time;
    let highs = weather.daily.temperature_2m_max;
    let lows = weather.daily.temperature_2m_min;
    let sunrises = weather.daily.sunrise;
    let sunsets = weather.daily.sunset;

    // Display sunrise and sunset for today
    document.getElementById("sunrise").textContent =
        formatTime(sunrises[0]);

    document.getElementById("sunset").textContent =
        formatTime(sunsets[0]);

    // Create a card for each day
    for (let i = 0; i < dates.length; i++) {

        let date = new Date(dates[i] + "T12:00:00");

        let dayName = date.toLocaleDateString("en-US", {
            weekday: "long"
        });

        let card = document.createElement("div");

        card.classList.add("weather-card");

        card.innerHTML = `
            <h3>${dayName}</h3>

            <div class="weather-icon">☀️</div>

            <p class="high">High: ${Math.round(highs[i])}°F</p>

            <p class="low">Low: ${Math.round(lows[i])}°F</p>

            <p>🌅 ${formatTime(sunrises[i])}</p>

            <p>🌇 ${formatTime(sunsets[i])}</p>
        `;

        forecast.appendChild(card);

    }

}


// Format the sunrise and sunset times
function formatTime(time) {

    let date = new Date(time);

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });

}


// Show an error if location access fails
function showError(error) {

    let status = document.getElementById("status");

    if (error.code === 1) {
        status.textContent =
            "Location permission was denied. Please allow location access.";
    } else {
        status.textContent =
            "We couldn't find your location. Please try again.";
    }

    console.log(error.message);

}