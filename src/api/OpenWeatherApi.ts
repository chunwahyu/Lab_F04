import axios from "axios";
import type {ForecastDto} from "../data/openWeather/forecastDto.type.ts";

const apiKey = "7191fd535c1dfaf57761f00600a7c54e";

function getCurrentLocation(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("browser unsupported geolocation function"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        }
    );
  });
}

export async function getForecast() {
  try {
    const { lat, lon } = await getCurrentLocation();

    const response = await axios.get<ForecastDto>(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    return response.data;
  } catch (error) {
    console.error("Fail to get weather info:", error);
    throw error;
  }
}
