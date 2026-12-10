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

getWeather();
