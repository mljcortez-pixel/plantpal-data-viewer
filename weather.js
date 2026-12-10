const getWeather = async () => {
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=14.6&longitude=121.0&current=temperature_2m,relative_humidity_2m"
    );

    if (!response.ok) {
      throw new Error("Unable to get weather data.");
    }

    const data = await response.json();

    console.log("Current Weather in Manila:");
    console.log(`Temperature: ${data.current.temperature_2m}°C`);
    console.log(`Humidity: ${data.current.relative_humidity_2m}%`);
  } catch (error) {
    console.log("Weather data is currently unavailable.");
    console.log(`Error: ${error.message}`);
  }
};

// Challenge: Compare weather in two cities using Promise.all
const cities = [
  { name: "Manila", lat: 14.6, lon: 121.0 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 }
];

async function fetchCityWeather(city) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${city.lat}&longitude=${city.lon}` +
    `&current=temperature_2m,relative_humidity_2m`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error for ${city.name}: ${response.status}`);
  }

  const data = await response.json();

  return {
    name: city.name,
    temp: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m
  };
}

async function compareCities() {
  try {
    const [manila, tokyo] = await Promise.all(
      cities.map(fetchCityWeather)
    );

    console.log("\nWeather Comparison:");
    console.log(`${manila.name}: ${manila.temp}°C, ${manila.humidity}% humidity`);
    console.log(`${tokyo.name}: ${tokyo.temp}°C, ${tokyo.humidity}% humidity`);

    const difference = Math.abs(manila.temp - tokyo.temp).toFixed(1);

    if (manila.temp > tokyo.temp) {
      console.log(`Manila is warmer than Tokyo by ${difference}°C.`);
    } else if (tokyo.temp > manila.temp) {
      console.log(`Tokyo is warmer than Manila by ${difference}°C.`);
    } else {
      console.log("Manila and Tokyo have the same temperature.");
    }
  } catch (error) {
    console.error(
      "Could not compare weather data. Please check your internet connection."
    );
  }
}

getWeather();
compareCities();
