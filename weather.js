const url = "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";

const getWeather = async () => {
  try {
    const res = await fetch(url);
    
    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const data = await res.json();
    const { temperature_2m, relative_humidity_2m } = data.current;

    console.log(`Manila Weather -> Temp: ${temperature_2m}°C, Humidity: ${relative_humidity_2m}%`);
  } catch (err) {
    console.log("Could not fetch weather. Please check your internet connection.");
  }
};

getWeather();