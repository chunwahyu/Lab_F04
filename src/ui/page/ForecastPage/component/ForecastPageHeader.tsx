import ForecastPageTitle from "./ForecastPageTitle.tsx";
import ForecastLocation from "./ForecastLocation.tsx";
import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";

interface Props {
  forecastDto: ForecastDto | undefined;
  isLoading: boolean;
  lastUpdateTime: Date | undefined;
  isError: boolean;
  handleReload: () => void;
}

export default function ForecastPageHeader({
                                              forecastDto,
                                              isLoading,
                                              lastUpdateTime,
                                              isError,
                                              handleReload
                                           }: Props) {
  return (
        <div className="mt-3">
          <ForecastPageTitle
              forecastDto={forecastDto}
              isLoading={isLoading}
              lastUpdateTime={lastUpdateTime}
              isError={isError}
              handleReload={handleReload}
          />
          <ForecastLocation
            forecastDto={forecastDto}
            isLoading={isLoading}
          />
        </div>
  )
}