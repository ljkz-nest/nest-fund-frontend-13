
'use client';
import { useEffect, useRef } from 'react';
import {
  Chart,
  LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Filler,
  ArcElement, DoughnutController, Legend, Tooltip
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Filler, ArcElement, DoughnutController, Legend, Tooltip);

export default function ChartCard({ kind, title }: { kind: 'line' | 'doughnut'; title: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    let rafId = 0;
    let timer: any;
    let ro: ResizeObserver | null = null;

    const init = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      // Make sure size is ready
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w < 10 || h < 10) {
        timer = setTimeout(init, 50);
        return;
      }

      // Set explicit canvas size (avoid 0px rendering)
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Cleanup previous instance
      chartRef.current?.destroy();
      chartRef.current = null;

      const common = {
        responsive: false,
        maintainAspectRatio: false,
        plugins: { legend: { display: kind === 'line' ? false : true, position: 'bottom' } },
      } as const;

      if (kind === 'line') {
        chartRef.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'],
            datasets: [{
              label: 'Portfolio Value',
              data: [10100,10300,10550,10800,11200,11500,11850,12200,12450],
              borderColor: 'rgb(13,148,136)',
              backgroundColor: 'rgba(13,148,136,.1)',
              tension: .4,
              fill: true
            }]
          },
          options: {
            ...common,
            scales: { y: { beginAtZero: false, ticks: { callback: (v) => `$${Number(v).toLocaleString()}` } } }
          }
        });
      } else {
        chartRef.current = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Mongolia','Vietnam','Colombia','Philippines','Egypt'],
            datasets: [{
              label: 'Allocation',
              data: [2500,3000,1500,2000,1000],
              backgroundColor: ['#14B8A6','#0D9488','#0F766E','#047857','#10B981']
            }]
          },
          options: {
            ...common,
          }
        });
      }
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        clearTimeout(timer);
        init();
      });
    };

    // init and observe container resize
    schedule();
    if (containerRef.current) {
      ro = new ResizeObserver(schedule);
      ro.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      ro?.disconnect();
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [kind]);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="font-semibold text-lg mb-4">{title}</h3>
      <div ref={containerRef} className="relative h-72">
        <canvas ref={canvasRef} aria-label={title} role="img" />
      </div>
    </div>
  );
}
