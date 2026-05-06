'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface RainfallPatternChartProps {
  className?: string;
}

interface RainfallData {
  month: string;
  rainfall: number;
  average: number;
}

const RainfallPatternChart = ({ className = '' }: RainfallPatternChartProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockData: RainfallData[] = [
    { month: 'Jan', rainfall: 12.5, average: 15.2 },
    { month: 'Feb', rainfall: 8.3, average: 10.5 },
    { month: 'Mar', rainfall: 18.7, average: 20.1 },
    { month: 'Apr', rainfall: 45.2, average: 42.8 },
    { month: 'May', rainfall: 78.5, average: 65.3 },
    { month: 'Jun', rainfall: 125.8, average: 110.5 },
    { month: 'Jul', rainfall: 185.3, average: 175.2 },
    { month: 'Aug', rainfall: 165.7, average: 158.9 },
    { month: 'Sep', rainfall: 142.1, average: 135.6 },
    { month: 'Oct', rainfall: 95.4, average: 88.7 },
    { month: 'Nov', rainfall: 35.2, average: 40.3 },
    { month: 'Dec', rainfall: 18.9, average: 22.1 },
  ];

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-headline font-semibold text-foreground mb-4">Rainfall Patterns</h3>
        <div className="w-full h-80 bg-muted rounded-md animate-pulse" />
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-headline font-semibold text-foreground">Rainfall Patterns</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#4A90A4] rounded-full" />
            <span className="text-muted-foreground">Current Year</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#2C5F2D] rounded-full" />
            <span className="text-muted-foreground">10-Year Average</span>
          </div>
        </div>
      </div>
      <div className="w-full h-80" aria-label="Rainfall Patterns Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
            />
            <YAxis
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
              label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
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
            <Bar dataKey="rainfall" fill="#4A90A4" name="Current Year" radius={[4, 4, 0, 0]} />
            <Bar dataKey="average" fill="#2C5F2D" name="10-Year Average" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RainfallPatternChart;