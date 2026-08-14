import {Container} from "react-bootstrap";
import ForecastPageHeader from "./component/ForecastPageHeader.tsx";
import "./style.css"
import ForecastTable from "./component/ForecastTable.tsx";
import {useEffect, useState} from "react";
import type {ForecastDto} from "../../../data/openWeather/forecastDto.type.ts";

import ForecastTableLoading from "./component/ForecastTableLoading.tsx";
import {getForecast} from "../../../api/OpenWeatherApi.ts";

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
    const responseData = await getForecast();
    setForecastDto(responseData);
    setLastUpdateTime(new Date());
    setIsLoading(false);
  }

  useEffect(() => {
    fetchForecastDto();
  }, []);

  return (
      <Container>
        <ForecastPageHeader
          forecastDto={forecastDto}
          isError={isError}
          isLoading={isLoading}
          lastUpdateTime={lastUpdateTime}
          handleReload={handleReload}
        />

        {
          forecastDto && !isLoading
            ? (
                  <ForecastTable
                      forecastingDto={forecastDto}
                      isLoading={isLoading}
                      isError={isError}
                  />
              ) : (
                  <ForecastTableLoading/>
              )
        }
      </Container>
  )
}