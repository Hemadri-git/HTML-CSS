const api = {
    key: "fcc8de7015bbb202209bbf0261babf4c",
    base: "https://api.openweathermap.org/data/2.5/"
}

const searchbox = document.querySelector('.search-box');
searchbox.addEventListener('keypress', setQuery);

// 1. Try to get user's exact location on startup
window.addEventListener('load', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        // Fallback if browser doesn't support Geolocation
        getResults("Hyderabad");
    }
});

// 2. Success callback for Geolocation
function showPosition(position) {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;
    
    // Fetch weather using coordinates instead of city name
    fetch(`${api.base}weather?lat=${lat}&lon=${lon}&units=metric&APPID=${api.key}`)
        .then(weather => weather.json())
        .then(data => {
            displayResults(data);
            getAQI(lat, lon);
        });
}

// 3. Error callback (if user denies location or GPS fails)
function showError(error) {
    console.log("Location access denied or unavailable. Loading Hyderabad.");
    getResults("Hyderabad");
}

function setQuery(evt) {
    if (evt.keyCode == 13) {
        getResults(searchbox.value);
    }
}

function getResults(query) {
    fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
        .then(weather => {
            if (!weather.ok) throw new Error('City not found');
            return weather.json();
        })
        .then(data => {
            displayResults(data);
            getAQI(data.coord.lat, data.coord.lon);
        })
        .catch(err => alert(err.message));
}

function getAQI(lat, lon) {
    fetch(`${api.base}air_pollution?lat=${lat}&lon=${lon}&appid=${api.key}`)
        .then(res => res.json())
        .then(data => {
            const aqiValue = data.list[0].main.aqi;
            const aqiLevels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];
            document.querySelector('.aqi').innerText = `AQI: ${aqiValue} (${aqiLevels[aqiValue - 1]})`;
        });
}

function displayResults(weather) {
    let city = document.querySelector('.location .city');
    city.innerText = `${weather.name}, ${weather.sys.country}`;

    let date = document.querySelector('.location .date');
    date.innerText = getISTTime();

    let temp = document.querySelector('.current .temp');
    temp.innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;

    let weather_el = document.querySelector('.current .weather');
    weather_el.innerText = weather.weather[0].main;

    let hilow = document.querySelector('.hi-low');
    hilow.innerText = `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;
}

function getISTTime() {
    let options = { 
        timeZone: 'Asia/Kolkata', 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    return new Intl.DateTimeFormat('en-IN', options).format(new Date());
}