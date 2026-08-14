import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";
import {format} from "date-fns";

interface Props {
  forecastDto: ForecastDto | undefined;
  isLoading: boolean;
  lastUpdateTime: Date | undefined;
  isError: boolean;
  handleReload: () => void;
}

export default function ForecastPageTitle({
                                            forecastDto,
                                            isLoading,
                                            lastUpdateTime,
                                            isError,
                                            handleReload
                                          }: Props) {
  return (
      <div className="d-flex justify-content-between">
        <h1 className="text-white">5 Day / 3 Hour Forecast</h1>
        <div className="d-flex align-items-center">
          <div className="text-white text-end me-3">
            Last Update Time:<br/>
            {
              forecastDto && !isLoading && !isError && lastUpdateTime
                ? format(lastUpdateTime, "dd/MM/yyyy HH:mm:ss")
                : "loading..."
            }
          </div>
          {
            !isLoading
              ? <div id="btn-reload" onClick={handleReload}></div>
                : <div id="btn-reload" style={{cursor: "progress}"}}></div>
          }

        </div>
      </div>
  )
}