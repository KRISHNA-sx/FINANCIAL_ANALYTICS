import React from 'react';

interface ChartProps {
  title: string;
  data: Array<{ name: string; value: number; color: string }>;
  type: 'line' | 'bar' | 'area';
}

const Chart: React.FC<ChartProps> = ({ title, data, type }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <div className="flex items-center space-x-4">
          <select className="text-sm border border-slate-300 rounded-lg px-3 py-1">
            <option>1M</option>
            <option>3M</option>
            <option>1Y</option>
          </select>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded">Line</button>
            <button className="px-3 py-1 text-xs text-slate-600 hover:bg-slate-100 rounded">Bar</button>
            <button className="px-3 py-1 text-xs text-slate-600 hover:bg-slate-100 rounded">Area</button>
          </div>
        </div>
      </div>
      
      <div className="h-64 relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-slate-500 pr-4">
          <span>{(maxValue * 1.2).toLocaleString()}</span>
          <span>{(maxValue * 0.9).toLocaleString()}</span>
          <span>{(maxValue * 0.6).toLocaleString()}</span>
          <span>{(maxValue * 0.3).toLocaleString()}</span>
          <span>0</span>
        </div>
        
        {/* Chart area */}
        <div className="ml-12 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0">
            {[0, 25, 50, 75, 100].map(position => (
              <div 
                key={position}
                className="absolute w-full border-t border-slate-100"
                style={{ top: `${position}%` }}
              />
            ))}
          </div>
          
          {/* Data visualization */}
          <div className="absolute inset-0 flex items-end justify-between px-4">
            {months.map((month, index) => (
              <div key={month} className="flex-1 flex flex-col items-center">
                <div className="w-full flex items-end justify-center space-x-1 mb-2">
                  {data.map((series, seriesIndex) => {
                    const height = ((series.value + Math.random() * maxValue * 0.3) / maxValue) * 100;
                    return (
                      <div
                        key={seriesIndex}
                        className="w-4 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                        style={{
                          height: `${height}%`,
                          backgroundColor: series.color,
                        }}
                      />
                    );
                  })}
                </div>
                <span className="text-xs text-slate-500">{month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        {data.map((series, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded"
              style={{ backgroundColor: series.color }}
            />
            <span className="text-sm text-slate-600">{series.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;