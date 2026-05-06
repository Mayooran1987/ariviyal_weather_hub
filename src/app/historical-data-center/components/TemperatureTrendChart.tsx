'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TemperatureTrendChartProps {
  dateRange: { start: string; end: string };
  className?: string;
}

interface ChartDataPoint {
  date: string;
  avgTemp: number;
  maxTemp: number;
  minTemp: number;
}

const TemperatureTrendChart = ({ dateRange, className = '' }: TemperatureTrendChartProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockData: ChartDataPoint[] = [
    { date: '01 Jan', avgTemp: 24.5, maxTemp: 32.1, minTemp: 18.2 },
    { date: '08 Jan', avgTemp: 25.2, maxTemp: 33.4, minTemp: 19.1 },
    { date: '15 Jan', avgTemp: 26.8, maxTemp: 34.2, minTemp: 20.5 },
    { date: '22 Jan', avgTemp: 27.5, maxTemp: 35.8, minTemp: 21.3 },
    { date: '29 Jan', avgTemp: 28.1, maxTemp: 36.5, minTemp: 22.1 },
    { date: '05 Feb', avgTemp: 29.3, maxTemp: 37.2, minTemp: 23.4 },
    { date: '12 Feb', avgTemp: 30.1, maxTemp: 38.5, minTemp: 24.2 },
    { date: '19 Feb', avgTemp: 31.2, maxTemp: 39.8, minTemp: 25.1 },
    { date: '26 Feb', avgTemp: 32.5, maxTemp: 41.2, minTemp: 26.3 },
    { date: '05 Mar', avgTemp: 33.1, maxTemp: 42.1, minTemp: 27.2 },
    { date: '12 Mar', avgTemp: 32.8, maxTemp: 41.5, minTemp: 26.8 },
    { date: '19 Mar', avgTemp: 31.5, maxTemp: 39.8, minTemp: 25.5 },
  ];

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-headline font-semibold text-foreground mb-4">Temperature Trends</h3>
        <div className="w-full h-80 bg-muted rounded-md animate-pulse" />
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-headline font-semibold text-foreground">Temperature Trends</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#E53E3E] rounded-full" />
            <span className="text-muted-foreground">Max</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#2C5F2D] rounded-full" />
            <span className="text-muted-foreground">Avg</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#4A90A4] rounded-full" />
            <span className="text-muted-foreground">Min</span>
          </div>
        </div>
      </div>
      <div className="w-full h-80" aria-label="Temperature Trends Line Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="date"
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
            />
            <YAxis
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
              label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
                fontFamily: 'Source Sans 3, sans-serif',
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
            />
            <Line
              type="monotone"
              dataKey="maxTemp"
              stroke="#E53E3E"
              strokeWidth={2}
              dot={{ fill: '#E53E3E', r: 4 }}
              name="Max Temp"
            />
            <Line
              type="monotone"
              dataKey="avgTemp"
              stroke="#2C5F2D"
              strokeWidth={2}
              dot={{ fill: '#2C5F2D', r: 4 }}
              name="Avg Temp"
            />
            <Line
              type="monotone"
              dataKey="minTemp"
              stroke="#4A90A4"
              strokeWidth={2}
              dot={{ fill: '#4A90A4', r: 4 }}
              name="Min Temp"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemperatureTrendChart;