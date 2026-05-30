import { PieChart } from '@mui/x-charts/PieChart';
import type { ChartsLabelCustomMarkProps } from '@mui/x-charts/ChartsLabel';
import type { Ticket } from '../types';
import { useEffect, useState } from 'react';

function HTMLDiamond({ className, color }: ChartsLabelCustomMarkProps) {
  return (
    <div
      className={className}
      style={{ transform: 'scale(0.6, 0.75) rotate(45deg)', background: color }}
    />
  );
}

function SVGStar({ className, color }: ChartsLabelCustomMarkProps) {
  return (
    <svg viewBox="-7.423 -7.423 14.846 14.846">
      <path
        className={className}
        d="M0,-7.528L1.69,-2.326L7.16,-2.326L2.735,0.889L4.425,6.09L0,2.875L-4.425,6.09L-2.735,0.889L-7.16,-2.326L-1.69,-2.326Z"
        fill={color}
      />
    </svg>
  );
}

export default function Chart({ tickets }: { tickets: [Ticket] | undefined }) {
const [chartData, setChartData] = useState<{open:number, inprogress:number, resolved:number }>({open : 0, inprogress : 0, resolved :0});


useEffect(()=>{
    let tempChartData:any = {...chartData};
    tickets?.forEach((ticket:any)=> tempChartData[ticket.status]++);
    setChartData({...tempChartData})
},[tickets])
  return (
    <PieChart
      series={[
        {
          data:  
          [
            { value: chartData.open, label: 'Open',},
            {value: chartData.inprogress,label: 'Inprogress',color:'orange' },
            { value:  chartData.resolved, label: 'Resolved',color:'darkgreen'},
          ]
        },
        
      ]}
      width={400}
      height={400}
    />
  );
}