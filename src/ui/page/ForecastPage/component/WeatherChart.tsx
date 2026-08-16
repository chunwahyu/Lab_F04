
import {CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import type {ChartData} from "../../../../data/openWeather/weatherChart.type.ts";

interface Props {
  chartDataList: ChartData[]
}

export default function WeatherChart({chartDataList}: Props) {
  return (
      <div style={{height: 400}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
              width={500}
              height={300}
              data={chartDataList}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dateTime" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temperature" stroke="#8884d8" activeDot={{r: 8}} />
            <Line type="monotone" dataKey="humidity" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>
  )
}