import type {List, Weather} from "../../../../data/openWeather/forecastDto.type.ts";
import {format} from "date-fns";

interface Props {
  listItem: List
}

export default function ForecastTableRow({listItem}: Props) {
  return (
      <tr>
        <td>{format(new Date(listItem.dt * 1000), "dd/MM/yyyy")}</td>
        <td>{format(new Date(listItem.dt * 1000), "HH:mm:ss")}</td>
        <td>{listItem.main.temp_min}/{listItem.main.temp_max}</td>
        <td>{listItem.main.humidity}</td>
        <td>
          {
            listItem.weather.map((weather: Weather) => (
                <div key={weather.icon} style={{backgroundColor: "transparent"}}>
                  <img src={`https://openweathermap.org/payload/api/media/file/${weather.icon}.png`}
                    style={{
                      backgroundColor: "transparent"
                    }}
                  />
                </div>
            ))
          }
        </td>
      </tr>
  )
}