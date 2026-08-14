import {Spinner, Table} from "react-bootstrap";
import ForecastTableRow from "./ForecastTableRow.tsx";
import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";

interface Props {
  forecastingDto: ForecastDto | undefined;
  isLoading: boolean;
  isError: boolean;
}

export default function ForecastTable({
                                        forecastingDto,
                                        isLoading,
                                        isError
                                      }: Props) {
  return (
      <Table striped bordered hover variant="dark" className="align-middle">
        <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Temperature (Min/Max)</th>
          <th>Humidity (%)</th>
          <th>Weather</th>
        </tr>
        </thead>
        <tbody>
        {
          forecastingDto && !isLoading && !isError
          ? forecastingDto.list.map((listItem) => (
              <ForecastTableRow
                key={listItem.dt}
                listItem={listItem}
              />
          ))
          : <Spinner/>
        }
        </tbody>
      </Table>
  )
}