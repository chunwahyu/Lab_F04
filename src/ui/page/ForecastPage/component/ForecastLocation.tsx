import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";
import {Spinner} from "react-bootstrap";

interface Props {
  forecastDto: ForecastDto | undefined;
  isLoading: boolean;
}

export default function ForecastLocation({forecastDto, isLoading}: Props) {
  return(
            forecastDto && !isLoading
              ? <h2 className="fw-light fst-italic text-white-50 mb-3">{forecastDto.city.name}</h2>
              : <Spinner variant="light"/>
  )
}