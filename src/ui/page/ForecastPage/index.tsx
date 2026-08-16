import {Container} from "react-bootstrap";
import ForecastPageHeader from "./component/ForecastPageHeader.tsx";
import "./style.css"
import ForecastTable from "./component/ForecastTable.tsx";
import {useEffect, useState} from "react";
import type {ForecastDto} from "../../../data/openWeather/forecastDto.type.ts";

import ForecastTableLoading from "./component/ForecastTableLoading.tsx";
import {getForecast} from "../../../api/OpenWeatherApi.ts";
import WeatherChart from "./component/WeatherChart.tsx";
import type {ChartData} from "../../../data/openWeather/weatherChart.type.ts";
import {format} from "date-fns";

export default function ForecastPage() {
  const [forecastDto, setForecastDto] = useState<ForecastDto | undefined>(undefined);
  const [lastUpdateTime, setLastUpdateTime] = useState<Date | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const handleReload = () => {
    setIsLoading(true);
    fetchForecastDto();
  }

  const fetchForecastDto = async () => {
    try {
      const responseData = await getForecast();
      setForecastDto(responseData);
      setLastUpdateTime(new Date());
      setIsLoading(false);
    } catch {
      setIsError(true);
    }
  }

  useEffect(() => {
    fetchForecastDto();
  }, []);

  if(isError) {
    return (
        <div className="vh-100 d-flex justify-content-center align-items-center">
          <img src="https://cdn-icons-png.flaticon.com/512/10809/10809585.png" />
        </div>
    )
  }

  return (
      <Container>
        <ForecastPageHeader
          forecastDto={forecastDto}
          isLoading={isLoading}
          lastUpdateTime={lastUpdateTime}
          handleReload={handleReload}
        />

        {
          forecastDto && !isLoading
            ? (
                <>
                  <WeatherChart
                      chartDataList={forecastDto.list.map((listItem): ChartData => ({
                          dateTime: format(new Date(listItem.dt*1000), "dd/MM/yyyy HH:mm:ss"),
                          temperature: listItem.main.temp,
                          humidity: listItem.main.humidity
                      }))}
                  />
                  <ForecastTable
                      forecastingDto={forecastDto}
                      isLoading={isLoading}
                      isError={isError}
                  />
                </>
              ) : (
                  <ForecastTableLoading/>
              )
        }
      </Container>
  )
}