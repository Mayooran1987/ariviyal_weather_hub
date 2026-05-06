'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface ChartData {
  name: string;
  temperature: number;
  rainfall: number;
}

const DataVisualization = () => {
  const temperatureData: ChartData[] = [
    { name: 'Jan', temperature: 26, rainfall: 45 },
    { name: 'Feb', temperature: 28, rainfall: 30 },
    { name: 'Mar', temperature: 31, rainfall: 25 },
    { name: 'Apr', temperature: 33, rainfall: 40 },
    { name: 'May', temperature: 34, rainfall: 80 },
    { name: 'Jun', temperature: 32, rainfall: 120 },
    { name: 'Jul', temperature: 30, rainfall: 150 },
    { name: 'Aug', temperature: 30, rainfall: 140 },
    { name: 'Sep', temperature: 31, rainfall: 110 },
    { name: 'Oct', temperature: 29, rainfall: 180 },
    { name: 'Nov', temperature: 27, rainfall: 200 },
    { name: 'Dec', temperature: 26, rainfall: 90 }
  ];

  return (
    <div className="bg-muted py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl lg:text-3xl font-headline font-bold text-foreground mb-6">
          Climate Trends
        </h2>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-headline font-bold text-foreground mb-4">
              Monthly Average Temperature
            </h3>
            <div className="w-full h-64" aria-label="Monthly Average Temperature Line Chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={temperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#4A5568"
                    style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
                  />
                  <YAxis 
                    stroke="#4A5568"
                    style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
                    label={{ value: '°C', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid #E2E8F0',
                      borderRadius: '8px',
                      fontFamily: 'Source Sans 3, sans-serif'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#2C5F2D" 
                    strokeWidth={3}
                    dot={{ fill: '#2C5F2D', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-headline font-bold text-foreground mb-4">
              Monthly Rainfall Distribution
            </h3>
            <div className="w-full h-64" aria-label="Monthly Rainfall Bar Chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={temperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#4A5568"
                    style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
                  />
                  <YAxis 
                    stroke="#4A5568"
                    style={{ fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}
                    label={{ value: 'mm', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid #E2E8F0',
                      borderRadius: '8px',
                      fontFamily: 'Source Sans 3, sans-serif'
                    }}
                  />
                  <Bar 
                    dataKey="rainfall" 
                    fill="#4A90A4" 
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;