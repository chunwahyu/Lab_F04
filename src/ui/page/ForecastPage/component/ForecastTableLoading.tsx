import {Table} from "react-bootstrap";
import ForecastTableRowLoading from "./ForecastTableRowLoading.tsx";

export default function ForecastTableLoading() {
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
          Array.from({length: 30}).map(() => (
            <ForecastTableRowLoading/>
          ))
        }
        </tbody>
      </Table>
  )
}