const cities = [
  { name: "Manila", lat: 14.6, lon: 121.0 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 }
];

async function fetchCityWeather(city) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${city.lat}&longitude=${city.lon}` +
    `&current=temperature_2m,relative_humidity_2m`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error for ${city.name}! Status: ${res.status}`);
  }

  const data = await res.json();
  return {
    name: city.name,
    temp: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m
  };
}

async function compareCities() {
  try {
    // Fetch both cities concurrently
    const [manila, tokyo] = await Promise.all(cities.map(fetchCityWeather));

    console.log(`${manila.name}: ${manila.temp}°C, ${manila.humidity}% humidity`);
    console.log(`${tokyo.name}: ${tokyo.temp}°C, ${tokyo.humidity}% humidity`);
    console.log("---");

    const diff = Math.abs(manila.temp - tokyo.temp).toFixed(1);
    if (manila.temp > tokyo.temp) {
      console.log(`${manila.name} is warmer than ${tokyo.name} by ${diff}°C.`);
    } else if (tokyo.temp > manila.temp) {
      console.log(`${tokyo.name} is warmer than ${manila.name} by ${diff}°C.`);
    } else {
      console.log(`${manila.name} and ${tokyo.name} are the exact same temperature.`);
    }
  } catch (error) {
    console.error("Could not fetch weather data. Please check your internet connection.");
  }
}

compareCities();