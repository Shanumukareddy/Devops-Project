import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';

interface PerformanceGaugeProps {
  value: number;
  maxValue?: number;
  size?: number;
  label?: string;
}

export const PerformanceGauge = ({ value, maxValue = 100, size = 220, label = 'Overall Score' }: PerformanceGaugeProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [mouseAngle, setMouseAngle] = useState(0);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = size;
    const height = size;
    const radius = Math.min(width, height) / 2 - 20;
    const g = svg.append('g').attr('transform', `translate(${width / 2},${height / 2})`);

    // Background arc
    const bgArc = d3.arc<any>()
      .innerRadius(radius - 18)
      .outerRadius(radius)
      .startAngle(-Math.PI * 0.75)
      .endAngle(Math.PI * 0.75)
      .cornerRadius(10);

    g.append('path')
      .attr('d', bgArc({}) || '')
      .attr('fill', 'hsla(230, 20%, 20%, 0.5)');

    // Value arc
    const scale = d3.scaleLinear().domain([0, maxValue]).range([-Math.PI * 0.75, Math.PI * 0.75]);
    const valueArc = d3.arc<any>()
      .innerRadius(radius - 18)
      .outerRadius(radius)
      .startAngle(-Math.PI * 0.75)
      .cornerRadius(10);

    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', 'gaugeGradient')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '100%').attr('y2', '100%');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#5B6CFF');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#4DEEC8');

    const valuePath = g.append('path')
      .attr('fill', 'url(#gaugeGradient)')
      .attr('filter', 'drop-shadow(0 0 8px rgba(91,108,255,0.4))');

    valuePath
      .transition()
      .duration(2000)
      .ease(d3.easeCubicInOut)
      .attrTween('d', () => {
        const interp = d3.interpolate(-Math.PI * 0.75, scale(value));
        return (t: number) => valueArc({ endAngle: interp(t) }) || '';
      });

    // Center text
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.1em')
      .attr('fill', '#fff')
      .attr('font-size', '2.2em')
      .attr('font-weight', '800')
      .attr('font-family', 'Poppins, sans-serif')
      .text('0')
      .transition()
      .duration(2000)
      .tween('text', function() {
        const i = d3.interpolateNumber(0, value);
        return function(t) { d3.select(this).text(Math.round(i(t))); };
      });

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.8em')
      .attr('fill', 'hsla(230, 15%, 55%, 1)')
      .attr('font-size', '0.75em')
      .attr('font-family', 'Inter, sans-serif')
      .text(label);

    // Tick marks
    const ticks = d3.range(0, maxValue + 1, maxValue / 10);
    ticks.forEach((tick) => {
      const angle = scale(tick);
      const x1 = Math.cos(angle - Math.PI / 2) * (radius + 4);
      const y1 = Math.sin(angle - Math.PI / 2) * (radius + 4);
      const x2 = Math.cos(angle - Math.PI / 2) * (radius + 8);
      const y2 = Math.sin(angle - Math.PI / 2) * (radius + 8);
      g.append('line')
        .attr('x1', x1).attr('y1', y1)
        .attr('x2', x2).attr('y2', y2)
        .attr('stroke', 'hsla(230, 15%, 40%, 0.5)')
        .attr('stroke-width', 1.5);
    });
  }, [value, maxValue, size, label]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setMouseAngle(Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI));
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      className="relative inline-flex items-center justify-center"
    >
      {/* Outer glow ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: size + 40,
          height: size + 40,
          background: `conic-gradient(from ${mouseAngle}deg, hsla(233,100%,68%,0.1), hsla(160,80%,55%,0.05), hsla(233,100%,68%,0.1))`,
          filter: 'blur(12px)',
        }}
      />
      <svg ref={svgRef} width={size} height={size} className="relative z-10" />
    </motion.div>
  );
};
