import axios from "axios";
import type {ForecastDto} from "../data/openWeather/forecastDto.type.ts";

const cityId = "7533612";
const apiKey = "7191fd535c1dfaf57761f00600a7c54e";

export async function getForecast() {
  const response = await axios.get<ForecastDto>(`https://api.openweathermap.org/data/2.5/forecast?id=${cityId}&appid=${apiKey}&units=metric`)
  return response.data;
}